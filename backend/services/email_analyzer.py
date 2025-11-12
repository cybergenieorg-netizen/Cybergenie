import re
import httpx
import os
from typing import List, Dict, Any
from datetime import datetime
from openai import AsyncOpenAI
import base64

client = AsyncOpenAI(api_key=os.getenv("OPENAI_API_KEY"))

class EmailAnalyzer:
    """Analyze emails for phishing threats using multi-layered approach"""
    
    def __init__(self):
        self.virustotal_api_key = os.getenv("VIRUSTOTAL_API_KEY")
        self.google_safe_browsing_key = os.getenv("GOOGLE_SAFE_BROWSING_API_KEY")
    
    def extract_urls(self, text: str) -> List[str]:
        """Extract URLs from email text"""
        # Regex pattern for URLs
        url_pattern = r'http[s]?://(?:[a-zA-Z]|[0-9]|[$-_@.&+]|[!*\\(\\),]|(?:%[0-9a-fA-F][0-9a-fA-F]))+'
        urls = re.findall(url_pattern, text)
        return list(set(urls))  # Remove duplicates
    
    async def check_virustotal(self, url: str) -> Dict[str, Any]:
        """Check URL against VirusTotal database"""
        try:
            async with httpx.AsyncClient() as client:
                # Encode URL for VirusTotal API
                url_id = base64.urlsafe_b64encode(url.encode()).decode().strip("=")
                
                headers = {
                    "x-apikey": self.virustotal_api_key
                }
                
                response = await client.get(
                    f"https://www.virustotal.com/api/v3/urls/{url_id}",
                    headers=headers,
                    timeout=10.0
                )
                
                if response.status_code == 200:
                    data = response.json()
                    stats = data.get("data", {}).get("attributes", {}).get("last_analysis_stats", {})
                    
                    malicious = stats.get("malicious", 0)
                    suspicious = stats.get("suspicious", 0)
                    
                    return {
                        "checked": True,
                        "malicious": malicious,
                        "suspicious": suspicious,
                        "is_threat": malicious > 0 or suspicious > 2,
                        "details": stats
                    }
                elif response.status_code == 404:
                    # URL not in VirusTotal database, submit for scanning
                    return await self.submit_url_to_virustotal(url)
                else:
                    return {"checked": False, "error": f"Status {response.status_code}"}
        
        except Exception as e:
            print(f"VirusTotal check error: {e}")
            return {"checked": False, "error": str(e)}
    
    async def submit_url_to_virustotal(self, url: str) -> Dict[str, Any]:
        """Submit URL to VirusTotal for scanning"""
        try:
            async with httpx.AsyncClient() as client:
                headers = {
                    "x-apikey": self.virustotal_api_key
                }
                
                response = await client.post(
                    "https://www.virustotal.com/api/v3/urls",
                    headers=headers,
                    data={"url": url},
                    timeout=10.0
                )
                
                if response.status_code == 200:
                    return {
                        "checked": True,
                        "submitted": True,
                        "is_threat": False,
                        "message": "URL submitted for analysis"
                    }
                else:
                    return {"checked": False, "error": "Submission failed"}
        
        except Exception as e:
            print(f"VirusTotal submission error: {e}")
            return {"checked": False, "error": str(e)}
    
    async def analyze_with_openai(self, email_content: Dict[str, str]) -> Dict[str, Any]:
        """Use OpenAI to analyze email for phishing indicators"""
        try:
            prompt = f"""Analyze this email for phishing threats and suspicious content:

Subject: {email_content.get('subject', 'N/A')}
From: {email_content.get('from', 'N/A')}
Body: {email_content.get('body', 'N/A')[:2000]}

Provide a JSON response with:
1. is_phishing (boolean)
2. confidence_score (0-100)
3. risk_level (low/medium/high/critical)
4. indicators (list of suspicious indicators found)
5. explanation (brief explanation of the assessment)

Focus on:
- Sender authenticity
- Urgency tactics
- Suspicious links or attachments
- Grammar and spelling issues
- Impersonation attempts
- Request for sensitive information
"""
            
            response = await client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[
                    {"role": "system", "content": "You are a cybersecurity expert specializing in phishing detection. Respond only with valid JSON."},
                    {"role": "user", "content": prompt}
                ],
                temperature=0.3,
                response_format={"type": "json_object"}
            )
            
            result = response.choices[0].message.content
            import json
            analysis = json.loads(result)
            
            return {
                "analyzed": True,
                "ai_verdict": analysis
            }
        
        except Exception as e:
            print(f"OpenAI analysis error: {e}")
            return {
                "analyzed": False,
                "error": str(e)
            }
    
    async def check_google_safe_browsing(self, urls: List[str]) -> Dict[str, Any]:
        """Check URLs against Google Safe Browsing"""
        try:
            if not urls:
                return {"checked": False, "message": "No URLs to check"}
            
            async with httpx.AsyncClient() as client:
                response = await client.post(
                    f"https://safebrowsing.googleapis.com/v4/threatMatches:find?key={self.google_safe_browsing_key}",
                    json={
                        "client": {"clientId": "cybergenie", "clientVersion": "1.0"},
                        "threatInfo": {
                            "threatTypes": ["MALWARE", "SOCIAL_ENGINEERING", "UNWANTED_SOFTWARE", "POTENTIALLY_HARMFUL_APPLICATION"],
                            "platformTypes": ["ANY_PLATFORM"],
                            "threatEntryTypes": ["URL"],
                            "threatEntries": [{"url": url} for url in urls[:10]]  # Limit to 10 URLs
                        }
                    },
                    timeout=5.0
                )
                
                if response.status_code == 200:
                    data = response.json()
                    matches = data.get("matches", [])
                    
                    return {
                        "checked": True,
                        "threats_found": len(matches),
                        "is_threat": len(matches) > 0,
                        "details": matches
                    }
                else:
                    return {"checked": False, "error": f"Status {response.status_code}"}
        
        except Exception as e:
            print(f"Google Safe Browsing error: {e}")
            return {"checked": False, "error": str(e)}
    
    def heuristic_analysis(self, email_content: Dict[str, str]) -> Dict[str, Any]:
        """Perform heuristic analysis on email"""
        risk_score = 0
        indicators = []
        
        subject = email_content.get('subject', '').lower()
        body = email_content.get('body', '').lower()
        sender = email_content.get('from', '').lower()
        
        # Check for suspicious keywords
        suspicious_keywords = [
            'verify', 'urgent', 'suspended', 'locked', 'confirm', 'update',
            'click here', 'act now', 'limited time', 'account', 'password',
            'security alert', 'unusual activity', 'verify identity'
        ]
        
        for keyword in suspicious_keywords:
            if keyword in subject or keyword in body:
                risk_score += 5
                indicators.append(f"Suspicious keyword: '{keyword}'")
        
        # Check sender domain
        if '@' in sender:
            domain = sender.split('@')[-1].strip('>')
            suspicious_tlds = ['.tk', '.ml', '.ga', '.cf', '.gq', '.xyz']
            if any(domain.endswith(tld) for tld in suspicious_tlds):
                risk_score += 20
                indicators.append(f"Suspicious domain: {domain}")
        
        # Check for urgency tactics
        urgency_phrases = ['immediately', 'within 24 hours', 'expire', 'last chance']
        if any(phrase in body for phrase in urgency_phrases):
            risk_score += 15
            indicators.append("Urgency tactics detected")
        
        # Check for requests for credentials
        credential_requests = ['password', 'credit card', 'ssn', 'social security']
        if any(request in body for request in credential_requests):
            risk_score += 25
            indicators.append("Requests sensitive information")
        
        risk_level = "low" if risk_score < 30 else "medium" if risk_score < 60 else "high" if risk_score < 80 else "critical"
        
        return {
            "risk_score": min(risk_score, 100),
            "risk_level": risk_level,
            "indicators": indicators,
            "is_suspicious": risk_score >= 30
        }
    
    async def analyze_email(self, email_data: Dict[str, Any]) -> Dict[str, Any]:
        """Perform comprehensive email analysis"""
        try:
            analysis_id = f"email_analysis_{datetime.utcnow().timestamp()}"
            
            # Extract email content
            email_content = {
                "subject": email_data.get("subject", ""),
                "from": email_data.get("from", ""),
                "body": email_data.get("body", ""),
                "snippet": email_data.get("snippet", "")
            }
            
            # Extract URLs
            urls = self.extract_urls(email_content["body"] + " " + email_content["snippet"])
            
            # Perform analyses in parallel
            heuristic_result = self.heuristic_analysis(email_content)
            
            # URL checks
            url_results = []
            for url in urls[:5]:  # Limit to 5 URLs to avoid rate limits
                vt_result = await self.check_virustotal(url)
                url_results.append({
                    "url": url,
                    "virustotal": vt_result
                })
            
            # Google Safe Browsing check
            gsb_result = await self.check_google_safe_browsing(urls[:10])
            
            # OpenAI analysis
            ai_result = await self.analyze_with_openai(email_content)
            
            # Calculate overall threat score
            threat_score = heuristic_result["risk_score"]
            
            # Add URL threat scores
            for url_result in url_results:
                if url_result["virustotal"].get("is_threat"):
                    threat_score += 30
            
            if gsb_result.get("is_threat"):
                threat_score += 40
            
            if ai_result.get("analyzed") and ai_result["ai_verdict"].get("is_phishing"):
                threat_score += ai_result["ai_verdict"].get("confidence_score", 0) * 0.3
            
            threat_score = min(threat_score, 100)
            
            is_threat = threat_score >= 50
            
            threat_level = "low" if threat_score < 30 else "medium" if threat_score < 60 else "high" if threat_score < 80 else "critical"
            
            return {
                "analysis_id": analysis_id,
                "email_id": email_data.get("id"),
                "is_threat": is_threat,
                "threat_score": threat_score,
                "threat_level": threat_level,
                "urls_found": urls,
                "url_analysis": url_results,
                "heuristic_analysis": heuristic_result,
                "google_safe_browsing": gsb_result,
                "ai_analysis": ai_result,
                "analyzed_at": datetime.utcnow().isoformat(),
                "recommendation": "Delete immediately" if threat_score >= 70 else "Treat with caution" if threat_score >= 50 else "Likely safe"
            }
        
        except Exception as e:
            print(f"Error analyzing email: {e}")
            return {
                "analysis_id": None,
                "error": str(e),
                "is_threat": False,
                "threat_score": 0
            }
