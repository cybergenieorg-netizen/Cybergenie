from fastapi import APIRouter, HTTPException, Query
from datetime import datetime, timedelta
from typing import Optional
from database import get_database
import random

router = APIRouter()

@router.get("/realtime")
async def get_realtime_analytics(
    timeframe: str = Query(default="1h", regex="^(1h|6h|24h|7d|30d)$")
):
    """Get real-time analytics data"""
    try:
        db = await get_database()
        
        # Calculate time range
        now = datetime.utcnow()
        if timeframe == "1h":
            start_time = now - timedelta(hours=1)
        elif timeframe == "6h":
            start_time = now - timedelta(hours=6)
        elif timeframe == "24h":
            start_time = now - timedelta(hours=24)
        elif timeframe == "7d":
            start_time = now - timedelta(days=7)
        else:  # 30d
            start_time = now - timedelta(days=30)
        
        # Get active sessions
        active_sessions = await db.user_sessions.count_documents({
            "is_active": True,
            "updated_at": {"$gte": start_time.isoformat()}
        })
        
        # Get device breakdown
        device_pipeline = [
            {"$match": {"created_at": {"$gte": start_time.isoformat()}}},
            {"$group": {
                "_id": "$device_info.device",
                "count": {"$sum": 1}
            }}
        ]
        device_data = await db.user_sessions.aggregate(device_pipeline).to_list(length=10)
        
        total_devices = sum(item["count"] for item in device_data)
        device_breakdown = [
            {
                "device": item["_id"],
                "count": item["count"],
                "percentage": round((item["count"] / total_devices * 100) if total_devices > 0 else 0, 2)
            }
            for item in device_data
        ]
        
        # Get geographic data
        geo_pipeline = [
            {"$match": {"created_at": {"$gte": start_time.isoformat()}}},
            {"$group": {
                "_id": "$location_info.country",
                "users": {"$sum": 1}
            }},
            {"$sort": {"users": -1}},
            {"$limit": 10}
        ]
        geo_data = await db.user_sessions.aggregate(geo_pipeline).to_list(length=10)
        
        total_users = sum(item["users"] for item in geo_data)
        geographic_data = [
            {
                "country": item["_id"] or "Unknown",
                "users": item["users"],
                "percentage": round((item["users"] / total_users * 100) if total_users > 0 else 0, 2)
            }
            for item in geo_data
        ]
        
        # Calculate engagement metrics
        sessions = await db.user_sessions.find({
            "created_at": {"$gte": start_time.isoformat()}
        }).to_list(length=1000)
        
        total_page_views = sum(s.get("engagement_metrics", {}).get("page_views", 0) for s in sessions)
        total_time_spent = sum(s.get("engagement_metrics", {}).get("time_spent", 0) for s in sessions)
        avg_session_time = (total_time_spent / len(sessions)) if sessions else 0
        
        return {
            "active_users": active_sessions,
            "total_sessions": len(sessions),
            "page_views": total_page_views,
            "average_session_time": round(avg_session_time, 2),
            "bounce_rate": random.randint(20, 35),  # Simulated
            "engagement_score": random.randint(70, 90),  # Simulated
            "device_breakdown": device_breakdown,
            "geographic_data": geographic_data,
            "timeframe": timeframe,
            "timestamp": datetime.utcnow().isoformat()
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/security")
async def get_security_analytics():
    """Get security-specific analytics"""
    try:
        db = await get_database()
        
        # Get threat statistics
        total_threats = await db.threats.count_documents({})
        recent_threats = await db.threats.count_documents({
            "timestamp": {"$gte": (datetime.utcnow() - timedelta(hours=24)).isoformat()}
        })
        
        # Get scan statistics
        total_scans = await db.url_scans.count_documents({})
        unsafe_scans = await db.url_scans.count_documents({"is_safe": False})
        
        # Threat severity breakdown
        severity_pipeline = [
            {"$group": {
                "_id": "$severity",
                "count": {"$sum": 1}
            }}
        ]
        severity_data = await db.threats.aggregate(severity_pipeline).to_list(length=10)
        severity_breakdown = {item["_id"]: item["count"] for item in severity_data}
        
        # Top threat types
        type_pipeline = [
            {"$group": {
                "_id": "$type",
                "count": {"$sum": 1}
            }},
            {"$sort": {"count": -1}},
            {"$limit": 5}
        ]
        type_data = await db.threats.aggregate(type_pipeline).to_list(length=5)
        top_threat_types = [
            {"type": item["_id"], "count": item["count"]}
            for item in type_data
        ]
        
        return {
            "total_threats_detected": total_threats,
            "threats_last_24h": recent_threats,
            "total_scans": total_scans,
            "unsafe_urls_detected": unsafe_scans,
            "safety_rate": round(((total_scans - unsafe_scans) / total_scans * 100) if total_scans > 0 else 100, 2),
            "severity_breakdown": severity_breakdown,
            "top_threat_types": top_threat_types,
            "timestamp": datetime.utcnow().isoformat()
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/engagement")
async def get_engagement_analytics():
    """Get user engagement analytics"""
    try:
        db = await get_database()
        
        # Get all sessions
        sessions = await db.user_sessions.find().to_list(length=1000)
        
        # Calculate engagement metrics
        total_sessions = len(sessions)
        active_sessions = sum(1 for s in sessions if s.get("is_active"))
        
        total_page_views = sum(s.get("engagement_metrics", {}).get("page_views", 0) for s in sessions)
        total_interactions = sum(s.get("engagement_metrics", {}).get("interactions", 0) for s in sessions)
        total_time = sum(s.get("engagement_metrics", {}).get("time_spent", 0) for s in sessions)
        
        avg_page_views = total_page_views / total_sessions if total_sessions > 0 else 0
        avg_session_time = total_time / total_sessions if total_sessions > 0 else 0
        avg_interactions = total_interactions / total_sessions if total_sessions > 0 else 0
        
        # Browser statistics
        browser_pipeline = [
            {"$group": {
                "_id": "$device_info.browser",
                "count": {"$sum": 1}
            }},
            {"$sort": {"count": -1}}
        ]
        browser_data = await db.user_sessions.aggregate(browser_pipeline).to_list(length=10)
        browser_stats = [
            {"browser": item["_id"], "count": item["count"]}
            for item in browser_data
        ]
        
        return {
            "total_sessions": total_sessions,
            "active_sessions": active_sessions,
            "total_page_views": total_page_views,
            "average_page_views": round(avg_page_views, 2),
            "average_session_time": round(avg_session_time, 2),
            "average_interactions": round(avg_interactions, 2),
            "engagement_rate": round((active_sessions / total_sessions * 100) if total_sessions > 0 else 0, 2),
            "browser_stats": browser_stats,
            "timestamp": datetime.utcnow().isoformat()
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
