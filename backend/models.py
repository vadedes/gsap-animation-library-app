"""
SQLAlchemy ORM models for database tables.
"""
from datetime import datetime
from sqlalchemy import Column, Integer, String, Text, DateTime, JSON
from database import Base


class Animation(Base):
    """
    Animation model representing a GSAP animation in the library.

    Attributes:
        id: Primary key
        name: Animation name (required)
        description: Detailed description of the animation
        gsap_code: JavaScript GSAP animation code (required)
        preview_html: HTML structure for preview
        dependencies: JSON array of GSAP plugins and versions
        category: Animation category (e.g., 'scroll', 'hover', 'page-load')
        tags: JSON array of tag strings for filtering
        notes: Usage notes and compatibility information
        created_at: Timestamp of creation
        updated_at: Timestamp of last update
    """
    __tablename__ = "animations"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(200), nullable=False, index=True)
    description = Column(Text, nullable=True)
    gsap_code = Column(Text, nullable=False)
    preview_html = Column(Text, nullable=True)
    dependencies = Column(JSON, nullable=True, default=list)
    category = Column(String(100), nullable=True, index=True)
    tags = Column(JSON, nullable=True, default=list)
    notes = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(
        DateTime,
        default=datetime.utcnow,
        onupdate=datetime.utcnow,
        nullable=False
    )
