from fastapi import FastAPI, WebSocket, WebSocketDisconnect, HTTPException, Depends, status, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from contextlib import asynccontextmanager
from typing import List, Dict, Any, Optional
import asyncio
import json
from datetime import datetime, timedelta
import random
import uuid
import os
from dotenv import load_dotenv

# Import routers
from routers import stats, threats, scanning, auth, analytics, alerts
from database import get_database, init_db
from websocket_manager import WebSocketManager

load_dotenv()

# WebSocket manager for real-time connections
ws_manager = WebSocketManager()

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    print("🚀 Starting CyberGenie Backend...")
    await init_db()
    
    # Start background tasks
    asyncio.create_task(simulate_threat_detection())
    asyncio.create_task(update_stats_periodically())
    
    print("✅ Backend started successfully")
    yield
    
    # Shutdown
    print("👋 Shutting down CyberGenie Backend...")

app = FastAPI(
    title="CyberGenie API",
    description="Real-time cybersecurity platform with phishing detection",
    version="1.0.0",
    lifespan=lifespan
)

# CORS Configuration
allowed_origins = os.getenv("CORS_ORIGINS", "http://localhost:3000").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins + ["*"],  # Allow all for development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(stats.router, prefix="/api", tags=["stats"])
app.include_router(threats.router, prefix="/api", tags=["threats"])
app.include_router(scanning.router, prefix="/api", tags=["scanning"])
app.include_router(auth.router, prefix="/api/auth", tags=["auth"])
app.include_router(analytics.router, prefix="/api/analytics", tags=["analytics"])
app.include_router(alerts.router, prefix="/api/alerts", tags=["alerts"])

# Root endpoint
@app.get("/")
async def root():
    return {
        "message": "CyberGenie API",
        "version": "1.0.0",
        "status": "operational",
        "timestamp": datetime.utcnow().isoformat()
    }

# Health check
@app.get("/api/health")
async def health_check():
    db = await get_database()
    try:
        # Test database connection
        await db.command('ping')
        db_status = "connected"
    except Exception as e:
        db_status = f"error: {str(e)}"
    
    return {
        "status": "healthy",
        "database": db_status,
        "timestamp": datetime.utcnow().isoformat(),
        "websocket_connections": len(ws_manager.active_connections)
    }

# WebSocket endpoint for real-time updates
@app.websocket("/api/ws")
async def websocket_endpoint(websocket: WebSocket):
    await ws_manager.connect(websocket)
    try:
        while True:
            # Receive messages from client
            data = await websocket.receive_text()
            message = json.loads(data)
            
            # Handle different message types
            if message.get("type") == "subscribe":
                channel = message.get("channel", "general")
                await ws_manager.subscribe(websocket, channel)
                await websocket.send_json({
                    "type": "subscribed",
                    "channel": channel,
                    "timestamp": datetime.utcnow().isoformat()
                })
            
            elif message.get("type") == "ping":
                await websocket.send_json({
                    "type": "pong",
                    "timestamp": datetime.utcnow().isoformat()
                })
    
    except WebSocketDisconnect:
        ws_manager.disconnect(websocket)
    except Exception as e:
        print(f"WebSocket error: {e}")
        ws_manager.disconnect(websocket)

# Background task: Simulate threat detection
async def simulate_threat_detection():
    """Simulate real-time threat detection and broadcast to clients"""
    while True:
        try:
            await asyncio.sleep(random.randint(10, 30))  # Random interval
            
            threat_types = ["phishing", "malware", "suspicious_url", "data_breach"]
            severities = ["low", "medium", "high", "critical"]
            countries = ["USA", "UK", "Germany", "France", "China", "Russia", "India"]
            
            threat = {
                "id": str(uuid.uuid4()),
                "type": random.choice(threat_types),
                "severity": random.choice(severities),
                "source": f"IP-{random.randint(1, 255)}.{random.randint(1, 255)}.{random.randint(1, 255)}.{random.randint(1, 255)}",
                "country": random.choice(countries),
                "description": f"Detected {random.choice(threat_types)} attempt",
                "timestamp": datetime.utcnow().isoformat(),
                "blocked": random.choice([True, False])
            }
            
            # Broadcast to all connected clients
            await ws_manager.broadcast({
                "type": "threat_detected",
                "data": threat
            })
            
            # Store in database
            db = await get_database()
            await db.threats.insert_one(threat)
            
        except Exception as e:
            print(f"Error in threat simulation: {e}")
            await asyncio.sleep(5)

# Background task: Update stats periodically
async def update_stats_periodically():
    """Update statistics and broadcast to clients"""
    while True:
        try:
            await asyncio.sleep(30)  # Update every 30 seconds
            
            db = await get_database()
            
            # Get current stats or create default
            stats_doc = await db.app_stats.find_one({"id": "global"})
            
            if not stats_doc:
                stats_doc = {
                    "id": "global",
                    "users_protected": 3000,
                    "threats_detected": 847000,
                    "active_threats": 12000,
                    "attacks_blocked": 89000,
                    "real_time_scans": 3000,
                    "countries_covered": 156,
                    "satisfaction_rate": 99.9,
                    "updated_at": datetime.utcnow().isoformat()
                }
            
            # Increment stats
            updates = {
                "threats_detected": stats_doc.get("threats_detected", 847000) + random.randint(10, 100),
                "users_protected": stats_doc.get("users_protected", 3000) + random.randint(1, 5),
                "active_threats": random.randint(10000, 15000),
                "attacks_blocked": stats_doc.get("attacks_blocked", 89000) + random.randint(5, 50),
                "real_time_scans": stats_doc.get("real_time_scans", 3000) + random.randint(10, 50),
                "updated_at": datetime.utcnow().isoformat()
            }
            
            # Update in database
            await db.app_stats.update_one(
                {"id": "global"},
                {"$set": updates},
                upsert=True
            )
            
            # Broadcast to all connected clients
            await ws_manager.broadcast({
                "type": "stats_updated",
                "data": updates
            })
            
        except Exception as e:
            print(f"Error updating stats: {e}")
            await asyncio.sleep(5)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("server:app", host="0.0.0.0", port=8001, reload=True)
