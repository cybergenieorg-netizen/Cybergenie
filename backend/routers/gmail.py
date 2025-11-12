from fastapi import APIRouter, HTTPException, Depends, Request
from fastapi.responses import RedirectResponse, JSONResponse
from google_auth_oauthlib.flow import Flow
from google.oauth2.credentials import Credentials
from googleapiclient.discovery import build
from database import get_database
from routers.auth import get_current_user
from cryptography.fernet import Fernet
import os
import json
from datetime import datetime
import base64
import uuid

router = APIRouter()

# Gmail API scopes
SCOPES = ['https://www.googleapis.com/auth/gmail.readonly']

# Encryption key for storing tokens (in production, use a secure key management system)
ENCRYPTION_KEY = os.getenv("ENCRYPTION_KEY", Fernet.generate_key().decode())
cipher_suite = Fernet(ENCRYPTION_KEY.encode())

def get_flow():
    """Create OAuth flow"""
    client_config = {
        "web": {
            "client_id": os.getenv("GOOGLE_CLIENT_ID"),
            "client_secret": os.getenv("GOOGLE_CLIENT_SECRET"),
            "auth_uri": "https://accounts.google.com/o/oauth2/auth",
            "token_uri": "https://oauth2.googleapis.com/token",
            "redirect_uris": [os.getenv("GOOGLE_REDIRECT_URI")]
        }
    }
    
    flow = Flow.from_client_config(
        client_config,
        scopes=SCOPES,
        redirect_uri=os.getenv("GOOGLE_REDIRECT_URI")
    )
    return flow

@router.get("/connect")
async def gmail_connect(current_user: dict = Depends(get_current_user)):
    """Initiate Gmail OAuth flow"""
    try:
        flow = get_flow()
        
        # Generate authorization URL
        authorization_url, state = flow.authorization_url(
            access_type='offline',
            include_granted_scopes='true',
            prompt='consent'
        )
        
        # Store state in database for verification
        db = await get_database()
        await db.oauth_states.insert_one({
            "state": state,
            "user_id": current_user["id"],
            "created_at": datetime.utcnow().isoformat(),
            "expires_at": datetime.utcnow().isoformat()
        })
        
        return {
            "authorization_url": authorization_url,
            "state": state
        }
    
    except Exception as e:
        print(f"Error initiating Gmail OAuth: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/callback")
async def gmail_callback(code: str, state: str):
    """Handle Gmail OAuth callback"""
    try:
        db = await get_database()
        
        # Verify state
        state_doc = await db.oauth_states.find_one({"state": state})
        if not state_doc:
            raise HTTPException(status_code=400, detail="Invalid state parameter")
        
        user_id = state_doc["user_id"]
        
        # Exchange code for tokens
        flow = get_flow()
        flow.fetch_token(code=code)
        
        credentials = flow.credentials
        
        # Encrypt and store credentials
        creds_data = {
            "token": credentials.token,
            "refresh_token": credentials.refresh_token,
            "token_uri": credentials.token_uri,
            "client_id": credentials.client_id,
            "client_secret": credentials.client_secret,
            "scopes": credentials.scopes
        }
        
        encrypted_creds = cipher_suite.encrypt(json.dumps(creds_data).encode()).decode()
        
        # Store in database
        await db.gmail_tokens.update_one(
            {"user_id": user_id},
            {
                "$set": {
                    "user_id": user_id,
                    "credentials": encrypted_creds,
                    "connected_at": datetime.utcnow().isoformat(),
                    "is_active": True
                }
            },
            upsert=True
        )
        
        # Delete used state
        await db.oauth_states.delete_one({"state": state})
        
        # Redirect to frontend dashboard
        frontend_url = os.getenv("CORS_ORIGINS", "http://localhost:3000").split(",")[0]
        return RedirectResponse(url=f"{frontend_url}/dashboard?gmail_connected=true")
    
    except Exception as e:
        print(f"Error in Gmail callback: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/status")
async def gmail_status(current_user: dict = Depends(get_current_user)):
    """Check Gmail connection status"""
    try:
        db = await get_database()
        
        token_doc = await db.gmail_tokens.find_one({"user_id": current_user["id"]})
        
        if not token_doc or not token_doc.get("is_active"):
            return {
                "connected": False,
                "message": "Gmail not connected"
            }
        
        return {
            "connected": True,
            "connected_at": token_doc.get("connected_at"),
            "message": "Gmail connected successfully"
        }
    
    except Exception as e:
        print(f"Error checking Gmail status: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/disconnect")
async def gmail_disconnect(current_user: dict = Depends(get_current_user)):
    """Disconnect Gmail account"""
    try:
        db = await get_database()
        
        result = await db.gmail_tokens.update_one(
            {"user_id": current_user["id"]},
            {"$set": {"is_active": False, "disconnected_at": datetime.utcnow().isoformat()}}
        )
        
        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="No Gmail connection found")
        
        return {
            "message": "Gmail disconnected successfully"
        }
    
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error disconnecting Gmail: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/emails/recent")
async def get_recent_emails(
    current_user: dict = Depends(get_current_user),
    max_results: int = 10
):
    """Get recent emails for analysis"""
    try:
        db = await get_database()
        
        # Get user's Gmail credentials
        token_doc = await db.gmail_tokens.find_one({
            "user_id": current_user["id"],
            "is_active": True
        })
        
        if not token_doc:
            raise HTTPException(status_code=400, detail="Gmail not connected")
        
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
        
        # Build Gmail service
        service = build('gmail', 'v1', credentials=credentials)
        
        # Get recent messages
        results = service.users().messages().list(
            userId='me',
            maxResults=max_results,
            q='is:unread'
        ).execute()
        
        messages = results.get('messages', [])
        
        email_list = []
        for message in messages[:max_results]:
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
            
            email_list.append({
                "id": msg['id'],
                "subject": subject,
                "from": sender,
                "date": date,
                "snippet": msg.get('snippet', '')
            })
        
        return {
            "emails": email_list,
            "count": len(email_list),
            "timestamp": datetime.utcnow().isoformat()
        }
    
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error fetching recent emails: {e}")
        raise HTTPException(status_code=500, detail=str(e))
