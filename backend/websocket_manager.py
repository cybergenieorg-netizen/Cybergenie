from fastapi import WebSocket
from typing import Dict, List, Set
import json
from datetime import datetime
import traceback

class WebSocketManager:
    def __init__(self):
        self.active_connections: List[WebSocket] = []
        self.subscriptions: Dict[WebSocket, Set[str]] = {}
    
    async def connect(self, websocket: WebSocket):
        """Accept new WebSocket connection with error handling"""
        try:
            await websocket.accept()
            self.active_connections.append(websocket)
            self.subscriptions[websocket] = set()
            print(f"✅ New WebSocket connection. Total: {len(self.active_connections)}")
            
            # Send welcome message
            await websocket.send_json({
                "type": "connected",
                "message": "Connected to CyberGenie real-time feed",
                "timestamp": datetime.utcnow().isoformat()
            })
        
        except Exception as e:
            print(f"❌ Error accepting WebSocket connection: {e}")
            traceback.print_exc()
            raise
    
    def disconnect(self, websocket: WebSocket):
        """Remove WebSocket connection safely"""
        try:
            if websocket in self.active_connections:
                self.active_connections.remove(websocket)
            if websocket in self.subscriptions:
                del self.subscriptions[websocket]
            print(f"❌ WebSocket disconnected. Total: {len(self.active_connections)}")
        except Exception as e:
            print(f"⚠️  Error during disconnect: {e}")
    
    async def subscribe(self, websocket: WebSocket, channel: str):
        """Subscribe connection to a channel with validation"""
        try:
            if websocket not in self.subscriptions:
                self.subscriptions[websocket] = set()
            
            self.subscriptions[websocket].add(channel)
            print(f"📡 WebSocket subscribed to channel: {channel}. Total subscriptions: {len(self.subscriptions[websocket])}")
        
        except Exception as e:
            print(f"❌ Error subscribing to channel: {e}")
            raise
    
    async def unsubscribe(self, websocket: WebSocket, channel: str):
        """Unsubscribe connection from a channel"""
        try:
            if websocket in self.subscriptions and channel in self.subscriptions[websocket]:
                self.subscriptions[websocket].remove(channel)
                print(f"📡 WebSocket unsubscribed from channel: {channel}")
        
        except Exception as e:
            print(f"❌ Error unsubscribing from channel: {e}")
    
    async def send_personal_message(self, message: dict, websocket: WebSocket):
        """Send message to specific connection with error handling"""
        try:
            if websocket not in self.active_connections:
                print(f"⚠️  Attempted to send to disconnected WebSocket")
                return False
            
            await websocket.send_json(message)
            return True
        
        except Exception as e:
            print(f"❌ Error sending personal message: {e}")
            self.disconnect(websocket)
            return False
    
    async def broadcast(self, message: dict, channel: str = None):
        """Broadcast message to all connections or specific channel"""
        if not self.active_connections:
            return
        
        disconnected = []
        sent_count = 0
        
        for connection in self.active_connections.copy():
            try:
                # If channel specified, only send to subscribed connections
                if channel and channel not in self.subscriptions.get(connection, set()):
                    continue
                
                await connection.send_json(message)
                sent_count += 1
            
            except Exception as e:
                print(f"❌ Error broadcasting to connection: {e}")
                disconnected.append(connection)
        
        # Clean up disconnected connections
        for connection in disconnected:
            self.disconnect(connection)
        
        if channel:
            print(f"📢 Broadcast to channel '{channel}': {sent_count} recipients")
        else:
            print(f"📢 Broadcast to all: {sent_count} recipients")
    
    async def broadcast_to_channel(self, channel: str, message: dict):
        """Broadcast message to specific channel"""
        await self.broadcast(message, channel=channel)
    
    def get_connection_count(self) -> int:
        """Get total number of active connections"""
        return len(self.active_connections)
    
    def get_channel_subscribers(self, channel: str) -> int:
        """Get number of subscribers for a specific channel"""
        count = 0
        for subs in self.subscriptions.values():
            if channel in subs:
                count += 1
        return count
