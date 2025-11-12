from motor.motor_asyncio import AsyncIOMotorClient
from typing import Optional
import os
from dotenv import load_dotenv

load_dotenv()

MONGO_URL = os.getenv("MONGO_URL", "mongodb://localhost:27017")
MONGO_DB_NAME = os.getenv("MONGO_DB_NAME", "cybergenie")

# Global database client
client: Optional[AsyncIOMotorClient] = None
db = None

async def get_database():
    """Get database instance"""
    global client, db
    if client is None:
        client = AsyncIOMotorClient(MONGO_URL)
        db = client[MONGO_DB_NAME]
    return db

async def init_db():
    """Initialize database with collections and indexes"""
    database = await get_database()
    
    # Create indexes for better performance
    try:
        # App stats collection
        await database.app_stats.create_index("id", unique=True)
        
        # Threats collection
        await database.threats.create_index("timestamp")
        await database.threats.create_index("severity")
        
        # User sessions collection
        await database.user_sessions.create_index("session_id", unique=True)
        await database.user_sessions.create_index("user_id")
        await database.user_sessions.create_index("created_at")
        
        # Alerts collection
        await database.alerts.create_index("user_id")
        await database.alerts.create_index("created_at")
        
        # URL scans collection
        await database.url_scans.create_index("url")
        await database.url_scans.create_index("created_at")
        
        print("✅ Database indexes created successfully")
    except Exception as e:
        print(f"⚠️  Error creating indexes: {e}")

async def close_db():
    """Close database connection"""
    global client
    if client:
        client.close()
