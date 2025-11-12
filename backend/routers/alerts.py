from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from datetime import datetime
from typing import Optional, List
from database import get_database
from routers.auth import get_current_user
import uuid

router = APIRouter()

class CreateAlert(BaseModel):
    type: str
    severity: str
    message: str
    data: Optional[dict] = {}

@router.get("/")
async def get_alerts(
    current_user: dict = Depends(get_current_user),
    acknowledged: Optional[bool] = None,
    limit: int = 20
):
    """Get user alerts"""
    try:
        db = await get_database()
        
        # Build query
        query = {"user_id": current_user["id"]}
        if acknowledged is not None:
            query["acknowledged"] = acknowledged
        
        # Get alerts
        alerts = await db.alerts.find(query).sort("created_at", -1).limit(limit).to_list(length=limit)
        
        # Remove MongoDB _id field
        for alert in alerts:
            alert.pop('_id', None)
        
        return {
            "alerts": alerts,
            "count": len(alerts),
            "timestamp": datetime.utcnow().isoformat()
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/")
async def create_alert(
    alert_data: CreateAlert,
    current_user: dict = Depends(get_current_user)
):
    """Create new alert"""
    try:
        db = await get_database()
        
        alert = {
            "id": str(uuid.uuid4()),
            "user_id": current_user["id"],
            "type": alert_data.type,
            "severity": alert_data.severity,
            "message": alert_data.message,
            "data": alert_data.data,
            "acknowledged": False,
            "created_at": datetime.utcnow().isoformat()
        }
        
        await db.alerts.insert_one(alert)
        alert.pop('_id', None)
        
        return alert
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.patch("/{alert_id}/acknowledge")
async def acknowledge_alert(
    alert_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Acknowledge an alert"""
    try:
        db = await get_database()
        
        result = await db.alerts.update_one(
            {"id": alert_id, "user_id": current_user["id"]},
            {"$set": {"acknowledged": True, "acknowledged_at": datetime.utcnow().isoformat()}}
        )
        
        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="Alert not found")
        
        return {"message": "Alert acknowledged successfully"}
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/acknowledge-all")
async def acknowledge_all_alerts(current_user: dict = Depends(get_current_user)):
    """Acknowledge all user alerts"""
    try:
        db = await get_database()
        
        result = await db.alerts.update_many(
            {"user_id": current_user["id"], "acknowledged": False},
            {"$set": {"acknowledged": True, "acknowledged_at": datetime.utcnow().isoformat()}}
        )
        
        return {
            "message": "All alerts acknowledged",
            "count": result.modified_count
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.delete("/{alert_id}")
async def delete_alert(
    alert_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Delete an alert"""
    try:
        db = await get_database()
        
        result = await db.alerts.delete_one(
            {"id": alert_id, "user_id": current_user["id"]}
        )
        
        if result.deleted_count == 0:
            raise HTTPException(status_code=404, detail="Alert not found")
        
        return {"message": "Alert deleted successfully"}
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
