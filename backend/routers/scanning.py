from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, validator, Field
from datetime import datetime
from database import get_database
from exceptions import DatabaseException, ValidationException, ExternalServiceException
import httpx
import re
import uuid
import os
import traceback

router = APIRouter()

class URLScanRequest(BaseModel):
    url: str = Field(..., min_length=3, max_length=2048)
    
    @validator('url')
    def validate_url(cls, v):
        v = v.strip()
        if not v:
            raise ValueError('URL cannot be empty')
        # Basic URL validation - allow IPs and complex URLs
        # Just check it's not completely invalid
        if len(v) < 3:
            raise ValueError('URL is too short')
        return v

class URLScanResponse(BaseModel):
    scan_id: str
    url: str
    is_safe: bool
    risk_score: int
    threats_found: list
    analysis: dict
    timestamp: str

@router.post("/scan/url", response_model=URLScanResponse)
async def scan_url(request: URLScanRequest):
    """Scan URL for phishing and security threats with comprehensive error handling"""
    try:
        db = await get_database()
        scan_id = str(uuid.uuid4())
        
        # Basic URL validation and normalization
        url = request.url.strip()
        if not url.startswith(('http://', 'https://')):
            url = 'https://' + url
        
        # Perform security checks
        threats_found = []
        risk_score = 0
        
        try:
            # Check 1: Suspicious keywords
            suspicious_keywords = ['login', 'verify', 'account', 'secure', 'bank', 'paypal', 'update', 'confirm', 'password', 'signin']
            url_lower = url.lower()
            matched_keywords = [kw for kw in suspicious_keywords if kw in url_lower]
            
            if matched_keywords:
                threats_found.append({
                    "type": "suspicious_keywords",
                    "severity": "medium",
                    "details": f"Found keywords: {', '.join(matched_keywords)}"
                })
                risk_score += 20
            
            # Check 2: IP address in URL
            if re.search(r'\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b', url):
                threats_found.append({
                    "type": "ip_address_url",
                    "severity": "high",
                    "details": "URL contains IP address instead of domain name"
                })
                risk_score += 30
            
            # Check 3: Suspicious TLD
            suspicious_tlds = ['.tk', '.ml', '.ga', '.cf', '.gq', '.xyz', '.top', '.work']
            if any(url_lower.endswith(tld) for tld in suspicious_tlds):
                threats_found.append({
                    "type": "suspicious_tld",
                    "severity": "medium",
                    "details": "URL uses a suspicious top-level domain"
                })
                risk_score += 25
            
            # Check 4: Excessive subdomains
            try:
                domain_part = url.split('/')[2]
                domain_parts = domain_part.split('.')
                if len(domain_parts) > 4:
                    threats_found.append({
                        "type": "excessive_subdomains",
                        "severity": "medium",
                        "details": f"URL has {len(domain_parts)} subdomain levels"
                    })
                    risk_score += 15
            except IndexError:
                pass
            
            # Check 5: URL length
            if len(url) > 75:
                threats_found.append({
                    "type": "long_url",
                    "severity": "low",
                    "details": f"URL length is {len(url)} characters"
                })
                risk_score += 10
            
            # Check 6: Multiple @ symbols (phishing indicator)
            if url.count('@') > 0:
                threats_found.append({
                    "type": "suspicious_characters",
                    "severity": "high",
                    "details": "URL contains @ symbol (common phishing technique)"
                })
                risk_score += 35
            
            # Check 7: Google Safe Browsing API (if available)
            google_api_key = os.getenv("GOOGLE_SAFE_BROWSING_API_KEY")
            if google_api_key and google_api_key != "your_api_key_here":
                try:
                    async with httpx.AsyncClient() as client:
                        response = await client.post(
                            f"https://safebrowsing.googleapis.com/v4/threatMatches:find?key={google_api_key}",
                            json={
                                "client": {"clientId": "cybergenie", "clientVersion": "1.0"},
                                "threatInfo": {
                                    "threatTypes": ["MALWARE", "SOCIAL_ENGINEERING", "UNWANTED_SOFTWARE", "POTENTIALLY_HARMFUL_APPLICATION"],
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
                                threats_found.append({
                                    "type": "google_safe_browsing",
                                    "severity": "critical",
                                    "details": "URL flagged by Google Safe Browsing"
                                })
                                risk_score += 40
                        else:
                            print(f"Google Safe Browsing API returned status {response.status_code}")
                
                except httpx.TimeoutException:
                    print("Google Safe Browsing API timeout")
                except Exception as e:
                    print(f"Google Safe Browsing API error: {e}")
        
        except Exception as e:
            print(f"Error during URL analysis: {e}")
            traceback.print_exc()
        
        # Determine if URL is safe
        risk_score = min(risk_score, 100)
        is_safe = risk_score < 30
        
        # Extract domain for analysis
        try:
            domain = url.split('/')[2] if len(url.split('/')) > 2 else url
        except:
            domain = url
        
        # Analysis details
        analysis = {
            "domain": domain,
            "protocol": "https" if url.startswith('https://') else "http",
            "has_ssl": url.startswith('https://'),
            "url_length": len(url),
            "threats_detected": len(threats_found),
            "risk_level": "low" if risk_score < 30 else "medium" if risk_score < 60 else "high" if risk_score < 80 else "critical"
        }
        
        # Store scan result
        scan_result = {
            "scan_id": scan_id,
            "url": url,
            "is_safe": is_safe,
            "risk_score": risk_score,
            "threats_found": threats_found,
            "analysis": analysis,
            "timestamp": datetime.utcnow().isoformat()
        }
        
        # Save to database
        try:
            await db.url_scans.insert_one(scan_result)
        except Exception as e:
            print(f"Error saving scan result: {e}")
            # Don't fail the request if we can't save
        
        return scan_result
    
    except ValidationException:
        raise
    except Exception as e:
        print(f"Error in scan_url: {e}")
        traceback.print_exc()
        raise HTTPException(
            status_code=500,
            detail=f"Failed to scan URL: {str(e)}"
        )

@router.get("/scan/history")
async def get_scan_history(limit: int = 20):
    """Get URL scan history with error handling"""
    try:
        if limit < 1 or limit > 100:
            raise ValidationException("Limit must be between 1 and 100")
        
        db = await get_database()
        
        try:
            scans = await db.url_scans.find().sort("timestamp", -1).limit(limit).to_list(length=limit)
        except Exception as e:
            print(f"Error fetching scan history: {e}")
            raise DatabaseException("Failed to fetch scan history", detail=str(e))
        
        # Remove MongoDB _id field
        for scan in scans:
            scan.pop('_id', None)
        
        return {
            "scans": scans,
            "count": len(scans),
            "timestamp": datetime.utcnow().isoformat()
        }
    
    except (ValidationException, DatabaseException):
        raise
    except Exception as e:
        print(f"Error in get_scan_history: {e}")
        traceback.print_exc()
        raise HTTPException(
            status_code=500,
            detail=f"Failed to fetch scan history: {str(e)}"
        )

@router.get("/scan/{scan_id}")
async def get_scan_result(scan_id: str):
    """Get specific scan result with error handling"""
    try:
        # Validate scan_id format
        try:
            uuid.UUID(scan_id)
        except ValueError:
            raise ValidationException("Invalid scan ID format")
        
        db = await get_database()
        
        try:
            scan = await db.url_scans.find_one({"scan_id": scan_id})
        except Exception as e:
            print(f"Error fetching scan result: {e}")
            raise DatabaseException("Failed to fetch scan result", detail=str(e))
        
        if not scan:
            raise HTTPException(status_code=404, detail="Scan not found")
        
        scan.pop('_id', None)
        return scan
    
    except (ValidationException, DatabaseException):
        raise
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error in get_scan_result: {e}")
        traceback.print_exc()
        raise HTTPException(
            status_code=500,
            detail=f"Failed to fetch scan result: {str(e)}"
        )
