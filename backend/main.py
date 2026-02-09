"""
FastAPI application entry point.
"""
import logging
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
import config
from database import init_db
from routers import animations

# Configure logging
logging.basicConfig(level=getattr(logging, config.LOG_LEVEL))
logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Application lifespan events.
    Initialize database on startup.
    """
    logger.info("Initializing database...")
    init_db()
    logger.info("Database initialized successfully")
    yield
    logger.info("Application shutting down")


# Create FastAPI application
app = FastAPI(
    title="GSAP Animation Library API",
    description="API for managing GSAP animations for Webflow projects",
    version="1.0.0",
    lifespan=lifespan
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=config.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(animations.router, prefix=config.API_PREFIX)


@app.get("/")
async def root():
    """Root endpoint with API information."""
    return {
        "message": "GSAP Animation Library API",
        "version": "1.0.0",
        "docs": "/docs",
        "api_prefix": config.API_PREFIX
    }


@app.get("/health")
async def health_check():
    """Health check endpoint."""
    return {"status": "healthy"}
