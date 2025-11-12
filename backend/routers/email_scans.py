from fastapi import APIRouter, HTTPException, Depends, BackgroundTasks
from database import get_database
from routers.auth import get_current_user
from services.gmail_monitor import gmail_monitor
from datetime import datetime

router = APIRouter()

@router.post("/scan/trigger")
async def trigger_email_scan(
    background_tasks: BackgroundTasks,
    current_user: dict = Depends(get_current_user)
):
    """Manually trigger an email scan for the current user"""
    try:
        # Add scan task to background
        background_tasks.add_task(gmail_monitor.scan_user_emails, current_user["id"])
        
        return {
            "message": "Email scan triggered successfully",
            "user_id": current_user["id"],
            "timestamp": datetime.utcnow().isoformat()
        }
    
    except Exception as e:
        print(f"Error triggering email scan: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/scan/results")
async def get_scan_results(
    current_user: dict = Depends(get_current_user),
    limit: int = 20
):
    """Get email scan results for the current user"""
    try:
        db = await get_database()
        
        scans = await db.email_scans.find(
            {"user_id": current_user["id"]}
        ).sort("scanned_at", -1).limit(limit).to_list(length=limit)
        
        for scan in scans:
            scan.pop('_id', None)
        
        return {
            "scans": scans,
            "count": len(scans),
            "timestamp": datetime.utcnow().isoformat()
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/scan/threats")
async def get_threat_emails(
    current_user: dict = Depends(get_current_user),
    limit: int = 20
):
    """Get emails identified as threats"""
    try:
        db = await get_database()
        
        # Get scans where threats were detected
        scans = await db.email_scans.find(
            {
                "user_id": current_user["id"],
                "analysis.is_threat": True
            }
        ).sort("scanned_at", -1).limit(limit).to_list(length=limit)
        
        for scan in scans:
            scan.pop('_id', None)
        
        return {
            "threats": scans,
            "count": len(scans),
            "timestamp": datetime.utcnow().isoformat()
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/scan/stats")
async def get_scan_stats(current_user: dict = Depends(get_current_user)):
    """Get email scanning statistics"""
    try:
        db = await get_database()
        
        # Total scans
        total_scans = await db.email_scans.count_documents({"user_id": current_user["id"]})
        
        # Threats detected
        threats_detected = await db.email_scans.count_documents({
            "user_id": current_user["id"],
            "analysis.is_threat": True
        })
        
        # Last scan info
        last_scan = await db.gmail_scans.find_one({"user_id": current_user["id"]})
        
        # Threat levels breakdown
        pipeline = [
            {"$match": {
                "user_id": current_user["id"],
                "analysis.is_threat": True
            }},
            {"$group": {
                "_id": "$analysis.threat_level",
                "count": {"$sum": 1}
            }}
        ]
        
        threat_levels = await db.email_scans.aggregate(pipeline).to_list(length=10)
        
        return {
            "total_scans": total_scans,
            "threats_detected": threats_detected,
            "safe_emails": total_scans - threats_detected,
            "last_scan_time": last_scan.get("last_scan_time") if last_scan else None,
            "threat_levels": {item["_id"]: item["count"] for item in threat_levels},
            "timestamp": datetime.utcnow().isoformat()
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/scan/{email_id}")
async def get_email_scan_details(
    email_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Get detailed scan results for a specific email"""
    try:
        db = await get_database()
        
        scan = await db.email_scans.find_one({
            "email_id": email_id,
            "user_id": current_user["id"]
        })
        
        if not scan:
            raise HTTPException(status_code=404, detail="Email scan not found")
        
        scan.pop('_id', None)
        return scan
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
