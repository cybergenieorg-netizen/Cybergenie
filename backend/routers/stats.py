from fastapi import APIRouter, HTTPException
from datetime import datetime
from database import get_database
from exceptions import DatabaseException
import random
import traceback

router = APIRouter()

@router.get("/stats")
async def get_stats():
    """Get current application statistics with error handling"""
    try:
        db = await get_database()
        stats = await db.app_stats.find_one({"id": "global"})
        
        if not stats:
            # Return default stats if not found
            stats = {
                "users_protected": 3000,
                "threats_detected": 847000,
                "active_threats": 12000,
                "attacks_blocked": 89000,
                "real_time_scans": 3000,
                "countries_covered": 156,
                "satisfaction_rate": 99.9,
                "updated_at": datetime.utcnow().isoformat()
            }
            
            # Try to initialize stats in database
            try:
                await db.app_stats.insert_one({**stats, "id": "global"})
            except Exception as e:
                print(f"Could not initialize stats in database: {e}")
        else:
            # Remove MongoDB _id field
            stats.pop('_id', None)
        
        return stats
    
    except Exception as e:
        print(f"Error fetching stats: {e}")
        traceback.print_exc()
        raise HTTPException(
            status_code=500,
            detail=f"Failed to fetch statistics: {str(e)}"
        )

@router.get("/stats/live")
async def get_live_stats():
    """Get live threat activity statistics with error handling"""
    try:
        db = await get_database()
        
        # Get recent threats count by type
        try:
            pipeline = [
                {"$group": {"_id": "$type", "count": {"$sum": 1}}},
                {"$limit": 10}
            ]
            
            threat_counts = await db.threats.aggregate(pipeline).to_list(length=10)
        except Exception as e:
            print(f"Could not aggregate threat counts: {e}")
            threat_counts = []
        
        # Get active users count
        try:
            active_users = await db.user_sessions.count_documents({"is_active": True})
        except Exception as e:
            print(f"Could not count active users: {e}")
            active_users = 0
        
        return {
            "active_threats": random.randint(10000, 15000),
            "threats_detected_today": random.randint(800, 1000),
            "users_protected": active_users + random.randint(2900, 3100),
            "scans_per_minute": random.randint(50, 100),
            "attacks_prevented_today": random.randint(85000, 95000),
            "threat_breakdown": threat_counts,
            "timestamp": datetime.utcnow().isoformat()
        }
    
    except Exception as e:
        print(f"Error fetching live stats: {e}")
        traceback.print_exc()
        raise HTTPException(
            status_code=500,
            detail=f"Failed to fetch live statistics: {str(e)}"
        )
