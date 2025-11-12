import asyncio
from typing import Optional
from datetime import datetime
from google.oauth2.credentials import Credentials
from googleapiclient.discovery import build
from database import get_database
from services.email_analyzer import EmailAnalyzer
from cryptography.fernet import Fernet
import os
import json
import base64
import re

ENCRYPTION_KEY = os.getenv("ENCRYPTION_KEY", Fernet.generate_key().decode())
cipher_suite = Fernet(ENCRYPTION_KEY.encode())

class GmailMonitor:
    """Monitor Gmail accounts for phishing threats"""
    
    def __init__(self):
        self.analyzer = EmailAnalyzer()
        self.polling_interval = int(os.getenv("GMAIL_POLLING_INTERVAL", "120"))
        self.is_running = False
    
    async def get_user_credentials(self, user_id: str) -> Optional[Credentials]:
        """Get decrypted Gmail credentials for a user"""
        try:
            db = await get_database()
            token_doc = await db.gmail_tokens.find_one({
                "user_id": user_id,
                "is_active": True
            })
            
            if not token_doc:
                return None
            
            # Decrypt credentials
            encrypted_creds = token_doc["credentials"]
            decrypted_creds = json.loads(cipher_suite.decrypt(encrypted_creds.encode()).decode())
            
            # Create credentials object
            credentials = Credentials(
                token=decrypted_creds["token"],
                refresh_token=decrypted_creds.get("refresh_token"),
                token_uri=decrypted_creds["token_uri"],
                client_id=decrypted_creds["client_id"],
                client_secret=decrypted_creds["client_secret"],
                scopes=decrypted_creds["scopes"]
            )
            
            return credentials
        
        except Exception as e:
            print(f"Error getting user credentials: {e}")
            return None
    
    def extract_email_body(self, payload):
        """Extract email body from Gmail message payload"""
        body = ""
        
        if 'parts' in payload:
            for part in payload['parts']:
                if part['mimeType'] == 'text/plain':
                    data = part['body'].get('data', '')
                    if data:
                        body += base64.urlsafe_b64decode(data).decode('utf-8', errors='ignore')
                elif part['mimeType'] == 'text/html':
                    data = part['body'].get('data', '')
                    if data:
                        html_body = base64.urlsafe_b64decode(data).decode('utf-8', errors='ignore')
                        # Remove HTML tags for text analysis
                        body += re.sub('<[^<]+?>', '', html_body)
                elif 'parts' in part:
                    body += self.extract_email_body(part)
        elif 'body' in payload and 'data' in payload['body']:
            data = payload['body']['data']
            body = base64.urlsafe_b64decode(data).decode('utf-8', errors='ignore')
        
        return body
    
    async def scan_user_emails(self, user_id: str):
        """Scan a specific user's emails for threats"""
        try:
            credentials = await self.get_user_credentials(user_id)
            if not credentials:
                print(f"No credentials found for user {user_id}")
                return
            
            # Build Gmail service
            service = build('gmail', 'v1', credentials=credentials)
            
            db = await get_database()
            
            # Get last scan timestamp
            user_scan = await db.gmail_scans.find_one({"user_id": user_id})
            last_scan = user_scan.get("last_scan_time") if user_scan else None
            
            # Query for recent emails
            query = "is:unread"
            if last_scan:
                # Get emails after last scan
                query += f" after:{last_scan}"
            
            # Get recent messages
            results = service.users().messages().list(
                userId='me',
                maxResults=int(os.getenv("GMAIL_MAX_RESULTS", "10")),
                q=query
            ).execute()
            
            messages = results.get('messages', [])
            
            if not messages:
                print(f"No new messages for user {user_id}")
                return
            
            print(f"Scanning {len(messages)} emails for user {user_id}")
            
            for message in messages:
                try:
                    # Get full message details
                    msg = service.users().messages().get(
                        userId='me',
                        id=message['id'],
                        format='full'
                    ).execute()
                    
                    # Extract email details
                    headers = msg['payload']['headers']
                    subject = next((h['value'] for h in headers if h['name'] == 'Subject'), 'No Subject')
                    sender = next((h['value'] for h in headers if h['name'] == 'From'), 'Unknown')
                    date = next((h['value'] for h in headers if h['name'] == 'Date'), '')
                    
                    # Extract body
                    body = self.extract_email_body(msg['payload'])
                    snippet = msg.get('snippet', '')
                    
                    # Prepare email data for analysis
                    email_data = {
                        "id": msg['id'],
                        "subject": subject,
                        "from": sender,
                        "date": date,
                        "body": body,
                        "snippet": snippet
                    }
                    
                    # Analyze email
                    analysis_result = await self.analyzer.analyze_email(email_data)
                    
                    # Store analysis result
                    scan_record = {
                        "user_id": user_id,
                        "email_id": msg['id'],
                        "subject": subject,
                        "from": sender,
                        "date": date,
                        "analysis": analysis_result,
                        "scanned_at": datetime.utcnow().isoformat()
                    }
                    
                    await db.email_scans.insert_one(scan_record)
                    
                    # If threat detected, create alert
                    if analysis_result.get("is_threat"):
                        alert = {
                            "user_id": user_id,
                            "type": "email_threat",
                            "severity": analysis_result.get("threat_level", "medium"),
                            "message": f"Phishing threat detected in email: {subject[:50]}",
                            "data": {
                                "email_id": msg['id'],
                                "subject": subject,
                                "from": sender,
                                "threat_score": analysis_result.get("threat_score", 0),
                                "analysis_id": analysis_result.get("analysis_id")
                            },
                            "acknowledged": False,
                            "created_at": datetime.utcnow().isoformat()
                        }
                        
                        await db.alerts.insert_one(alert)
                        print(f"🚨 Threat detected for user {user_id}: {subject}")
                
                except Exception as e:
                    print(f"Error scanning message {message['id']}: {e}")
                    continue
            
            # Update last scan time
            await db.gmail_scans.update_one(
                {"user_id": user_id},
                {
                    "$set": {
                        "user_id": user_id,
                        "last_scan_time": datetime.utcnow().isoformat(),
                        "emails_scanned": len(messages)
                    }
                },
                upsert=True
            )
            
            print(f"✅ Completed scan for user {user_id}")
        
        except Exception as e:
            print(f"Error scanning emails for user {user_id}: {e}")
    
    async def monitor_all_users(self):
        """Monitor all connected Gmail accounts"""
        try:
            db = await get_database()
            
            # Get all active Gmail connections
            active_connections = await db.gmail_tokens.find({"is_active": True}).to_list(length=1000)
            
            if not active_connections:
                print("No active Gmail connections to monitor")
                return
            
            print(f"Monitoring {len(active_connections)} Gmail accounts")
            
            # Scan each user's emails
            for connection in active_connections:
                user_id = connection["user_id"]
                await self.scan_user_emails(user_id)
                await asyncio.sleep(2)  # Small delay between users
        
        except Exception as e:
            print(f"Error monitoring users: {e}")
    
    async def start_monitoring(self):
        """Start continuous Gmail monitoring"""
        self.is_running = True
        print(f"🔍 Gmail monitoring started (interval: {self.polling_interval}s)")
        
        while self.is_running:
            try:
                await self.monitor_all_users()
                await asyncio.sleep(self.polling_interval)
            except Exception as e:
                print(f"Error in monitoring loop: {e}")
                await asyncio.sleep(10)
    
    def stop_monitoring(self):
        """Stop Gmail monitoring"""
        self.is_running = False
        print("⏹️  Gmail monitoring stopped")

# Global monitor instance
gmail_monitor = GmailMonitor()
