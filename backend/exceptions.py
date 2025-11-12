from fastapi import HTTPException, Request, status
from fastapi.responses import JSONResponse
from datetime import datetime
from typing import Any, Optional
import traceback

class AppException(Exception):
    """Base application exception"""
    def __init__(self, message: str, status_code: int = 500, detail: Any = None):
        self.message = message
        self.status_code = status_code
        self.detail = detail
        super().__init__(self.message)

class DatabaseException(AppException):
    """Database-related exceptions"""
    def __init__(self, message: str = "Database error occurred", detail: Any = None):
        super().__init__(message, status_code=500, detail=detail)

class ValidationException(AppException):
    """Validation exceptions"""
    def __init__(self, message: str = "Validation error", detail: Any = None):
        super().__init__(message, status_code=400, detail=detail)

class AuthenticationException(AppException):
    """Authentication exceptions"""
    def __init__(self, message: str = "Authentication failed", detail: Any = None):
        super().__init__(message, status_code=401, detail=detail)

class AuthorizationException(AppException):
    """Authorization exceptions"""
    def __init__(self, message: str = "Not authorized", detail: Any = None):
        super().__init__(message, status_code=403, detail=detail)

class NotFoundException(AppException):
    """Resource not found exceptions"""
    def __init__(self, message: str = "Resource not found", detail: Any = None):
        super().__init__(message, status_code=404, detail=detail)

class ExternalServiceException(AppException):
    """External service exceptions"""
    def __init__(self, message: str = "External service error", detail: Any = None):
        super().__init__(message, status_code=503, detail=detail)

async def app_exception_handler(request: Request, exc: AppException):
    """Handle custom application exceptions"""
    return JSONResponse(
        status_code=exc.status_code,
        content={
            "error": exc.message,
            "detail": str(exc.detail) if exc.detail else None,
            "timestamp": datetime.utcnow().isoformat(),
            "path": str(request.url)
        }
    )

async def http_exception_handler(request: Request, exc: HTTPException):
    """Handle FastAPI HTTP exceptions"""
    return JSONResponse(
        status_code=exc.status_code,
        content={
            "error": "HTTP Exception",
            "detail": exc.detail,
            "timestamp": datetime.utcnow().isoformat(),
            "path": str(request.url)
        }
    )

async def general_exception_handler(request: Request, exc: Exception):
    """Handle all unhandled exceptions"""
    # Log the full traceback for debugging
    error_traceback = traceback.format_exc()
    print(f"Unhandled exception: {error_traceback}")
    
    return JSONResponse(
        status_code=500,
        content={
            "error": "Internal Server Error",
            "detail": "An unexpected error occurred. Please try again later.",
            "timestamp": datetime.utcnow().isoformat(),
            "path": str(request.url)
        }
    )
