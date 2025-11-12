from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, HttpUrl
from datetime import datetime
from database import get_database
import httpx
import re
import uuid
import os

router = APIRouter()

class URLScanRequest(BaseModel):
    url: str

class URLScanResponse(BaseModel):
    scan_id: str
    url: str
    is_safe: bool
    risk_score: int  # 0-100
    threats_found: list
    analysis: dict
    timestamp: str

@router.post("/scan/url", response_model=URLScanResponse)
async def scan_url(request: URLScanRequest):
    """Scan URL for phishing and security threats"""
    try:
        db = await get_database()
        scan_id = str(uuid.uuid4())
        
        # Basic URL validation
        url = request.url
        if not url.startswith(('http://', 'https://')):
            url = 'https://' + url
        
        # Perform security checks
        threats_found = []
        risk_score = 0
        
        # Check 1: Suspicious keywords
        suspicious_keywords = ['login', 'verify', 'account', 'secure', 'bank', 'paypal', 'update', 'confirm']
        if any(keyword in url.lower() for keyword in suspicious_keywords):
            threats_found.append({"type": "suspicious_keywords", "severity": "medium"})
            risk_score += 20
        
        # Check 2: IP address in URL
        if re.search(r'\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}', url):
            threats_found.append({"type": "ip_address_url", "severity": "high"})
            risk_score += 30
        
        # Check 3: Suspicious TLD
        suspicious_tlds = ['.tk', '.ml', '.ga', '.cf', '.gq', '.xyz']
        if any(url.endswith(tld) for tld in suspicious_tlds):
            threats_found.append({"type": "suspicious_tld", "severity": "medium"})
            risk_score += 25
        
        # Check 4: Excessive subdomains
        domain_parts = url.split('/')[2].split('.')
        if len(domain_parts) > 4:
            threats_found.append({"type": "excessive_subdomains", "severity": "medium"})
            risk_score += 15
        
        # Check 5: URL length
        if len(url) > 75:
            threats_found.append({"type": "long_url", "severity": "low"})
            risk_score += 10
        
        # Check 6: Google Safe Browsing API (if available)
        google_api_key = os.getenv("GOOGLE_SAFE_BROWSING_API_KEY")
        if google_api_key:
            try:
                async with httpx.AsyncClient() as client:
                    response = await client.post(
                        f"https://safebrowsing.googleapis.com/v4/threatMatches:find?key={google_api_key}",
                        json={
                            "client": {"clientId": "cybergenie", "clientVersion": "1.0"},
                            "threatInfo": {
                                "threatTypes": ["MALWARE", "SOCIAL_ENGINEERING", "UNWANTED_SOFTWARE"],
                                "platformTypes": ["ANY_PLATFORM"],
                                "threatEntryTypes": ["URL"],
                                "threatEntries": [{"url": url}]
                            }
                        },
                        timeout=5.0
                    )
                    if response.status_code == 200:
                        data = response.json()
                        if data.get("matches"):
                            threats_found.append({"type": "google_safe_browsing", "severity": "critical"})
                            risk_score += 40
            except Exception as e:
                print(f"Google Safe Browsing API error: {e}")
        
        # Determine if URL is safe
        is_safe = risk_score < 30
        
        # Analysis details
        analysis = {
            "domain": url.split('/')[2] if '/' in url else url,
            "protocol": "https" if url.startswith('https://') else "http",
            "has_ssl": url.startswith('https://'),
            "url_length": len(url),
            "subdomain_count": len(domain_parts) - 2,
            "threats_detected": len(threats_found)
        }
        
        # Store scan result
        scan_result = {
            "scan_id": scan_id,
            "url": url,
            "is_safe": is_safe,
            "risk_score": min(risk_score, 100),
            "threats_found": threats_found,
            "analysis": analysis,
            "timestamp": datetime.utcnow().isoformat()
        }
        
        await db.url_scans.insert_one(scan_result)
        
        return scan_result
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/scan/history")
async def get_scan_history(limit: int = 20):
    """Get URL scan history"""
    try:
        db = await get_database()
        
        scans = await db.url_scans.find().sort("timestamp", -1).limit(limit).to_list(length=limit)
        
        # Remove MongoDB _id field
        for scan in scans:
            scan.pop('_id', None)
        
        return {
            "scans": scans,
            "count": len(scans),
            "timestamp": datetime.utcnow().isoformat()
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/scan/{scan_id}")
async def get_scan_result(scan_id: str):
    """Get specific scan result"""
    try:
        db = await get_database()
        
        scan = await db.url_scans.find_one({"scan_id": scan_id})
        
        if not scan:
            raise HTTPException(status_code=404, detail="Scan not found")
        
        scan.pop('_id', None)
        return scan
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
