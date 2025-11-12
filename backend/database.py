from motor.motor_asyncio import AsyncIOMotorClient
from typing import Optional
import os
from dotenv import load_dotenv
from pymongo.errors import ConnectionFailure, ServerSelectionTimeoutError, DuplicateKeyError
import asyncio

load_dotenv()

MONGO_URL = os.getenv("MONGO_URL", "mongodb://localhost:27017")
MONGO_DB_NAME = os.getenv("MONGO_DB_NAME", "cybergenie")
MONGO_TIMEOUT = int(os.getenv("MONGO_TIMEOUT", "5000"))

# Global database client
client: Optional[AsyncIOMotorClient] = None
db = None

async def get_database():
    """Get database instance with connection validation"""
    global client, db
    
    try:
        if client is None:
            client = AsyncIOMotorClient(
                MONGO_URL,
                serverSelectionTimeoutMS=MONGO_TIMEOUT,
                connectTimeoutMS=MONGO_TIMEOUT,
                maxPoolSize=50,
                minPoolSize=10
            )
            db = client[MONGO_DB_NAME]
            
            # Verify connection
            await client.admin.command('ping')
            print("✅ Database connection established")
        
        return db
    
    except (ConnectionFailure, ServerSelectionTimeoutError) as e:
        print(f"❌ Database connection failed: {e}")
        raise Exception(f"Failed to connect to database: {str(e)}")
    except Exception as e:
        print(f"❌ Unexpected database error: {e}")
        raise Exception(f"Database error: {str(e)}")

async def init_db():
    """Initialize database with collections and indexes"""
    try:
        database = await get_database()
        
        # Create indexes for better performance
        index_operations = [
            # App stats collection
            database.app_stats.create_index("id", unique=True),
            
            # Threats collection
            database.threats.create_index("timestamp"),
            database.threats.create_index("severity"),
            database.threats.create_index("type"),
            database.threats.create_index("country"),
            
            # Users collection
            database.users.create_index("email", unique=True),
            database.users.create_index("id", unique=True),
            
            # User sessions collection
            database.user_sessions.create_index("session_id", unique=True),
            database.user_sessions.create_index("user_id"),
            database.user_sessions.create_index("created_at"),
            database.user_sessions.create_index("is_active"),
            
            # Alerts collection
            database.alerts.create_index("user_id"),
            database.alerts.create_index("created_at"),
            database.alerts.create_index("acknowledged"),
            database.alerts.create_index("id", unique=True),
            
            # URL scans collection
            database.url_scans.create_index("url"),
            database.url_scans.create_index("created_at"),
            database.url_scans.create_index("scan_id", unique=True),
            
            # Gmail tokens collection
            database.gmail_tokens.create_index("user_id", unique=True),
            database.gmail_tokens.create_index("is_active"),
            
            # OAuth states collection
            database.oauth_states.create_index("state", unique=True),
            database.oauth_states.create_index("created_at"),
            
            # Email scans collection
            database.email_scans.create_index("user_id"),
            database.email_scans.create_index("email_id"),
            database.email_scans.create_index("scanned_at"),
            
            # Gmail scans tracking
            database.gmail_scans.create_index("user_id", unique=True),
            
            # Phishing reports collection
            database.phishing_reports.create_index("user_id"),
            database.phishing_reports.create_index("id", unique=True),
            database.phishing_reports.create_index("created_at"),
            database.phishing_reports.create_index("status"),
        ]
        
        # Execute all index operations
        await asyncio.gather(*index_operations, return_exceptions=True)
        
        print("✅ Database indexes created successfully")
        
    except DuplicateKeyError as e:
        print(f"⚠️  Duplicate key error (expected on re-initialization): {e}")
    except Exception as e:
        print(f"⚠️  Error creating indexes: {e}")
        # Don't raise - indexes are optional for basic operation

async def close_db():
    """Close database connection"""
    global client
    try:
        if client:
            client.close()
            print("✅ Database connection closed")
    except Exception as e:
        print(f"⚠️  Error closing database: {e}")

async def health_check():
    """Check database health"""
    try:
        database = await get_database()
        await database.command('ping')
        return True
    except Exception as e:
        print(f"Database health check failed: {e}")
        return False
