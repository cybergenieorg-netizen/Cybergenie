from fastapi import APIRouter, HTTPException, Query
from datetime import datetime, timedelta
from typing import Optional
from database import get_database
from exceptions import DatabaseException, ValidationException
import random
import uuid
import traceback

router = APIRouter()

@router.get("/threats/live")
async def get_live_threats(
    limit: int = Query(default=20, le=100, ge=1, description="Number of threats to fetch"),
    severity: Optional[str] = Query(default=None, regex="^(low|medium|high|critical)$")
):
    """Get live threat feed with improved error handling"""
    try:
        db = await get_database()
        
        # Build query
        query = {}
        if severity:
            query["severity"] = severity
        
        # Get recent threats
        try:
            threats = await db.threats.find(query).sort("timestamp", -1).limit(limit).to_list(length=limit)
        except Exception as e:
            print(f"Error fetching threats from database: {e}")
            raise DatabaseException("Failed to fetch threats from database", detail=str(e))
        
        # Remove MongoDB _id field
        for threat in threats:
            threat.pop('_id', None)
        
        return {
            "threats": threats,
            "count": len(threats),
            "filter": {"severity": severity} if severity else {},
            "timestamp": datetime.utcnow().isoformat()
        }
    
    except DatabaseException:
        raise
    except Exception as e:
        print(f"Error in get_live_threats: {e}")
        traceback.print_exc()
        raise HTTPException(
            status_code=500,
            detail=f"Failed to fetch live threats: {str(e)}"
        )

@router.get("/threats/activity")
async def get_threat_activity(
    hours: int = Query(default=24, le=168, ge=1, description="Time range in hours (max 7 days)")
):
    """Get threat activity statistics for specified time period"""
    try:
        db = await get_database()
        
        # Calculate time range
        start_time = datetime.utcnow() - timedelta(hours=hours)
        
        # Get threats in time range
        try:
            threats = await db.threats.find(
                {"timestamp": {"$gte": start_time.isoformat()}}
            ).to_list(length=10000)
        except Exception as e:
            print(f"Error fetching threat activity: {e}")
            raise DatabaseException("Failed to fetch threat activity", detail=str(e))
        
        # Calculate statistics
        total_threats = len(threats)
        blocked = sum(1 for t in threats if t.get("blocked", False))
        
        severity_counts = {
            "low": sum(1 for t in threats if t.get("severity") == "low"),
            "medium": sum(1 for t in threats if t.get("severity") == "medium"),
            "high": sum(1 for t in threats if t.get("severity") == "high"),
            "critical": sum(1 for t in threats if t.get("severity") == "critical"),
        }
        
        type_counts = {}
        for threat in threats:
            threat_type = threat.get("type", "unknown")
            type_counts[threat_type] = type_counts.get(threat_type, 0) + 1
        
        return {
            "total_threats": total_threats,
            "blocked": blocked,
            "active": total_threats - blocked,
            "severity_breakdown": severity_counts,
            "type_breakdown": type_counts,
            "time_range_hours": hours,
            "start_time": start_time.isoformat(),
            "timestamp": datetime.utcnow().isoformat()
        }
    
    except DatabaseException:
        raise
    except Exception as e:
        print(f"Error in get_threat_activity: {e}")
        traceback.print_exc()
        raise HTTPException(
            status_code=500,
            detail=f"Failed to fetch threat activity: {str(e)}"
        )

@router.get("/threats/global")
async def get_global_threats():
    """Get global threat map data with error handling"""
    try:
        db = await get_database()
        
        # Get threats by country
        try:
            pipeline = [
                {"$group": {
                    "_id": "$country",
                    "count": {"$sum": 1},
                    "critical": {
                        "$sum": {"$cond": [{"$eq": ["$severity", "critical"]}, 1, 0]}
                    },
                    "blocked": {
                        "$sum": {"$cond": [{"$eq": ["$blocked", True]}, 1, 0]}
                    }
                }},
                {"$sort": {"count": -1}},
                {"$limit": 20}
            ]
            
            country_data = await db.threats.aggregate(pipeline).to_list(length=20)
        except Exception as e:
            print(f"Error aggregating global threats: {e}")
            raise DatabaseException("Failed to aggregate global threat data", detail=str(e))
        
        # Format response
        threats_by_country = [
            {
                "country": item["_id"] or "Unknown",
                "total_threats": item["count"],
                "critical_threats": item.get("critical", 0),
                "blocked_threats": item.get("blocked", 0)
            }
            for item in country_data
        ]
        
        return {
            "threats_by_country": threats_by_country,
            "total_countries": len(threats_by_country),
            "timestamp": datetime.utcnow().isoformat()
        }
    
    except DatabaseException:
        raise
    except Exception as e:
        print(f"Error in get_global_threats: {e}")
        traceback.print_exc()
        raise HTTPException(
            status_code=500,
            detail=f"Failed to fetch global threats: {str(e)}"
        )
