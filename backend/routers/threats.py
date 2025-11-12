from fastapi import APIRouter, HTTPException, Query
from datetime import datetime, timedelta
from typing import Optional
from database import get_database
import random
import uuid

router = APIRouter()

@router.get("/threats/live")
async def get_live_threats(
    limit: int = Query(default=20, le=100),
    severity: Optional[str] = None
):
    """Get live threat feed"""
    try:
        db = await get_database()
        
        # Build query
        query = {}
        if severity:
            query["severity"] = severity
        
        # Get recent threats
        threats = await db.threats.find(query).sort("timestamp", -1).limit(limit).to_list(length=limit)
        
        # Remove MongoDB _id field
        for threat in threats:
            threat.pop('_id', None)
        
        return {
            "threats": threats,
            "count": len(threats),
            "timestamp": datetime.utcnow().isoformat()
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/threats/activity")
async def get_threat_activity(
    hours: int = Query(default=24, le=168)  # Max 7 days
):
    """Get threat activity statistics for specified time period"""
    try:
        db = await get_database()
        
        # Calculate time range
        start_time = datetime.utcnow() - timedelta(hours=hours)
        
        # Get threats in time range
        threats = await db.threats.find(
            {"timestamp": {"$gte": start_time.isoformat()}}
        ).to_list(length=1000)
        
        # Calculate statistics
        total_threats = len(threats)
        blocked = sum(1 for t in threats if t.get("blocked"))
        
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
            "timestamp": datetime.utcnow().isoformat()
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/threats/global")
async def get_global_threats():
    """Get global threat map data"""
    try:
        db = await get_database()
        
        # Get threats by country
        pipeline = [
            {"$group": {
                "_id": "$country",
                "count": {"$sum": 1},
                "critical": {
                    "$sum": {"$cond": [{"$eq": ["$severity", "critical"]}, 1, 0]}
                }
            }},
            {"$sort": {"count": -1}},
            {"$limit": 20}
        ]
        
        country_data = await db.threats.aggregate(pipeline).to_list(length=20)
        
        # Format response
        threats_by_country = [
            {
                "country": item["_id"],
                "total_threats": item["count"],
                "critical_threats": item["critical"]
            }
            for item in country_data
        ]
        
        return {
            "threats_by_country": threats_by_country,
            "total_countries": len(threats_by_country),
            "timestamp": datetime.utcnow().isoformat()
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
