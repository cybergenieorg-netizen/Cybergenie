from fastapi import WebSocket
from typing import Dict, List, Set
import json
from datetime import datetime

class WebSocketManager:
    def __init__(self):
        self.active_connections: List[WebSocket] = []
        self.subscriptions: Dict[WebSocket, Set[str]] = {}
    
    async def connect(self, websocket: WebSocket):
        """Accept new WebSocket connection"""
        await websocket.accept()
        self.active_connections.append(websocket)
        self.subscriptions[websocket] = set()
        print(f"✅ New WebSocket connection. Total: {len(self.active_connections)}")
    
    def disconnect(self, websocket: WebSocket):
        """Remove WebSocket connection"""
        if websocket in self.active_connections:
            self.active_connections.remove(websocket)
        if websocket in self.subscriptions:
            del self.subscriptions[websocket]
        print(f"❌ WebSocket disconnected. Total: {len(self.active_connections)}")
    
    async def subscribe(self, websocket: WebSocket, channel: str):
        """Subscribe connection to a channel"""
        if websocket in self.subscriptions:
            self.subscriptions[websocket].add(channel)
            print(f"📡 WebSocket subscribed to channel: {channel}")
    
    async def send_personal_message(self, message: dict, websocket: WebSocket):
        """Send message to specific connection"""
        try:
            await websocket.send_json(message)
        except Exception as e:
            print(f"Error sending personal message: {e}")
            self.disconnect(websocket)
    
    async def broadcast(self, message: dict, channel: str = None):
        """Broadcast message to all connections or specific channel"""
        disconnected = []
        
        for connection in self.active_connections:
            try:
                # If channel specified, only send to subscribed connections
                if channel and channel not in self.subscriptions.get(connection, set()):
                    continue
                
                await connection.send_json(message)
            except Exception as e:
                print(f"Error broadcasting: {e}")
                disconnected.append(connection)
        
        # Clean up disconnected connections
        for connection in disconnected:
            self.disconnect(connection)
    
    async def broadcast_to_channel(self, channel: str, message: dict):
        """Broadcast message to specific channel"""
        await self.broadcast(message, channel=channel)
