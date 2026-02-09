"""
Configuration settings for the FastAPI application.
"""
import os
from typing import List

# Database configuration
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./animations.db")

# CORS configuration
CORS_ORIGINS: List[str] = os.getenv(
    "CORS_ORIGINS",
    "http://localhost:3000"
).split(",")

# Logging configuration
LOG_LEVEL = os.getenv("LOG_LEVEL", "INFO")

# API configuration
API_PREFIX = "/api"
