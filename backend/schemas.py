"""
Pydantic schemas for request/response validation and serialization.
"""
from datetime import datetime
from typing import List, Optional
from pydantic import BaseModel, Field, ConfigDict


class AnimationBase(BaseModel):
    """Base schema with common animation fields."""
    name: str = Field(..., min_length=1, max_length=200)
    description: Optional[str] = None
    gsap_code: str = Field(..., min_length=1)
    preview_html: Optional[str] = None
    dependencies: Optional[List[str]] = Field(default_factory=list)
    category: Optional[str] = Field(None, max_length=100)
    tags: Optional[List[str]] = Field(default_factory=list)
    notes: Optional[str] = None


class AnimationCreate(AnimationBase):
    """Schema for creating a new animation."""
    pass


class AnimationUpdate(AnimationBase):
    """Schema for updating an existing animation."""
    name: Optional[str] = Field(None, min_length=1, max_length=200)
    gsap_code: Optional[str] = Field(None, min_length=1)


class Animation(AnimationBase):
    """
    Schema for animation responses.
    Includes all fields plus ID and timestamps.
    """
    id: int
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)


class AnimationListResponse(BaseModel):
    """Schema for list of animations response."""
    animations: List[Animation]
    total: int


class CategoryResponse(BaseModel):
    """Schema for categories list response."""
    categories: List[str]


class TagResponse(BaseModel):
    """Schema for tags list response."""
    tags: List[str]
