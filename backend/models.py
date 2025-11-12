from pydantic import BaseModel, EmailStr, Field, validator, HttpUrl
from typing import Optional, List, Dict, Any
from datetime import datetime
from enum import Enum

# Enums for better type safety
class SeverityLevel(str, Enum):
    low = "low"
    medium = "medium"
    high = "high"
    critical = "critical"

class ThreatType(str, Enum):
    phishing = "phishing"
    malware = "malware"
    suspicious_url = "suspicious_url"
    data_breach = "data_breach"
    unknown = "unknown"

class AlertType(str, Enum):
    security = "security"
    system = "system"
    user = "user"
    threat = "threat"

# Request Models
class UserRegister(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=8, description="Password must be at least 8 characters")
    full_name: Optional[str] = Field(None, max_length=100)

    @validator('password')
    def password_strength(cls, v):
        if not any(char.isdigit() for char in v):
            raise ValueError('Password must contain at least one digit')
        if not any(char.isupper() for char in v):
            raise ValueError('Password must contain at least one uppercase letter')
        return v

class UserLogin(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=1)

class URLScanRequest(BaseModel):
    url: str = Field(..., min_length=3, max_length=2048)

    @validator('url')
    def validate_url(cls, v):
        v = v.strip()
        if not v:
            raise ValueError('URL cannot be empty')
        return v

class CreateAlert(BaseModel):
    type: AlertType
    severity: SeverityLevel
    message: str = Field(..., min_length=1, max_length=500)
    data: Optional[Dict[str, Any]] = Field(default_factory=dict)

# Response Models
class Token(BaseModel):
    access_token: str
    token_type: str
    user: Dict[str, Any]

class UserResponse(BaseModel):
    id: str
    email: str
    full_name: Optional[str]
    created_at: str
    is_active: bool

class URLScanResponse(BaseModel):
    scan_id: str
    url: str
    is_safe: bool
    risk_score: int = Field(..., ge=0, le=100)
    threats_found: List[Dict[str, Any]]
    analysis: Dict[str, Any]
    timestamp: str

class ThreatResponse(BaseModel):
    id: str
    type: ThreatType
    severity: SeverityLevel
    source: str
    country: str
    description: str
    timestamp: str
    blocked: bool

class AlertResponse(BaseModel):
    id: str
    user_id: str
    type: AlertType
    severity: SeverityLevel
    message: str
    data: Dict[str, Any]
    acknowledged: bool
    created_at: str
    acknowledged_at: Optional[str] = None

class StatsResponse(BaseModel):
    users_protected: int
    threats_detected: int
    active_threats: int
    attacks_blocked: int
    real_time_scans: int
    countries_covered: int = 156
    satisfaction_rate: float = 99.9
    updated_at: str

class ErrorResponse(BaseModel):
    error: str
    detail: str
    timestamp: str
    path: Optional[str] = None

class SuccessResponse(BaseModel):
    message: str
    data: Optional[Dict[str, Any]] = None
    timestamp: str
