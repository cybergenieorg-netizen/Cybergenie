from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel, HttpUrl, Field
from typing import Optional, List
from datetime import datetime
from database import get_database
from routers.auth import get_current_user
from services.email_analyzer import EmailAnalyzer
import uuid
import httpx
import os

router = APIRouter()
analyzer = EmailAnalyzer()

class PhishingReport(BaseModel):
    url: Optional[str] = None
    email_subject: Optional[str] = None
    email_from: Optional[str] = None
    email_body: Optional[str] = None
    description: str = Field(..., min_length=10, max_length=1000)
    report_type: str = Field(..., pattern="^(url|email|both)$")

class BulkPhishingReport(BaseModel):
    urls: List[str] = Field(..., min_items=1, max_items=10)
    description: Optional[str] = None

@router.post("/report")
async def report_phishing(
    report: PhishingReport,
    current_user: dict = Depends(get_current_user)
):
    """Report a phishing attempt"""
    try:
        db = await get_database()
        
        report_id = str(uuid.uuid4())
        
        # Analyze the reported content
        analysis_result = None
        
        if report.report_type in ["url", "both"] and report.url:
            # Quick URL analysis
            urls = [report.url]
            vt_result = await analyzer.check_virustotal(report.url)
            gsb_result = await analyzer.check_google_safe_browsing(urls)
            
            analysis_result = {
                "virustotal": vt_result,
                "google_safe_browsing": gsb_result
            }
        
        if report.report_type in ["email", "both"]:
            # Email analysis
            email_data = {
                "subject": report.email_subject or "",
                "from": report.email_from or "",
                "body": report.email_body or "",
                "snippet": ""
            }
            
            email_analysis = await analyzer.analyze_email(email_data)
            if analysis_result:
                analysis_result["email_analysis"] = email_analysis
            else:
                analysis_result = {"email_analysis": email_analysis}
        
        # Store report
        phishing_report = {
            "id": report_id,
            "user_id": current_user["id"],
            "report_type": report.report_type,
            "url": report.url,
            "email_subject": report.email_subject,
            "email_from": report.email_from,
            "email_body": report.email_body,
            "description": report.description,
            "analysis": analysis_result,
            "status": "pending",
            "created_at": datetime.utcnow().isoformat(),
            "reported_to_authorities": False
        }
        
        await db.phishing_reports.insert_one(phishing_report)
        
        # Auto-report to Google Safe Browsing if high confidence
        if analysis_result:
            threat_level = "high"
            if report.url and analysis_result.get("virustotal", {}).get("is_threat"):
                threat_level = "critical"
                # Could implement actual reporting here
                await auto_report_to_google_safe_browsing(report.url)
        
        phishing_report.pop('_id', None)
        
        return {
            "message": "Phishing report submitted successfully",
            "report_id": report_id,
            "report": phishing_report
        }
    
    except Exception as e:
        print(f"Error submitting phishing report: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/reports")
async def get_user_reports(
    current_user: dict = Depends(get_current_user),
    limit: int = 20
):
    """Get user's phishing reports"""
    try:
        db = await get_database()
        
        reports = await db.phishing_reports.find(
            {"user_id": current_user["id"]}
        ).sort("created_at", -1).limit(limit).to_list(length=limit)
        
        for report in reports:
            report.pop('_id', None)
        
        return {
            "reports": reports,
            "count": len(reports),
            "timestamp": datetime.utcnow().isoformat()
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/reports/all")
async def get_all_reports(limit: int = 50):
    """Get all phishing reports (for admin/monitoring)"""
    try:
        db = await get_database()
        
        reports = await db.phishing_reports.find().sort("created_at", -1).limit(limit).to_list(length=limit)
        
        for report in reports:
            report.pop('_id', None)
        
        return {
            "reports": reports,
            "count": len(reports),
            "timestamp": datetime.utcnow().isoformat()
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/reports/{report_id}")
async def get_report_details(
    report_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Get detailed report information"""
    try:
        db = await get_database()
        
        report = await db.phishing_reports.find_one({
            "id": report_id,
            "user_id": current_user["id"]
        })
        
        if not report:
            raise HTTPException(status_code=404, detail="Report not found")
        
        report.pop('_id', None)
        return report
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.delete("/reports/{report_id}")
async def delete_report(
    report_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Delete a phishing report"""
    try:
        db = await get_database()
        
        result = await db.phishing_reports.delete_one({
            "id": report_id,
            "user_id": current_user["id"]
        })
        
        if result.deleted_count == 0:
            raise HTTPException(status_code=404, detail="Report not found")
        
        return {"message": "Report deleted successfully"}
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/stats")
async def get_report_stats(current_user: dict = Depends(get_current_user)):
    """Get phishing report statistics"""
    try:
        db = await get_database()
        
        # Total reports by user
        total_reports = await db.phishing_reports.count_documents({"user_id": current_user["id"]})
        
        # Reports by type
        pipeline = [
            {"$match": {"user_id": current_user["id"]}},
            {"$group": {
                "_id": "$report_type",
                "count": {"$sum": 1}
            }}
        ]
        
        type_breakdown = await db.phishing_reports.aggregate(pipeline).to_list(length=10)
        
        return {
            "total_reports": total_reports,
            "by_type": {item["_id"]: item["count"] for item in type_breakdown},
            "timestamp": datetime.utcnow().isoformat()
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

async def auto_report_to_google_safe_browsing(url: str):
    """Automatically report confirmed phishing URL to Google Safe Browsing"""
    try:
        # Note: This is a simplified version. Real implementation would need
        # proper authentication and submission to Google's reporting system
        print(f"Auto-reporting to Google Safe Browsing: {url}")
        
        # For now, we'll just log it. In production, you would:
        # 1. Use Google's Safe Browsing Update API
        # 2. Submit through their reporting portal
        # 3. Or use their automated submission system
        
        return {"reported": True, "url": url}
    
    except Exception as e:
        print(f"Error auto-reporting to Google: {e}")
        return {"reported": False, "error": str(e)}
