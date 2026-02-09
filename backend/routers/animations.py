"""
API routes for animation CRUD operations.
"""
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
import crud
import schemas
from database import get_db

router = APIRouter(prefix="/animations", tags=["animations"])


@router.get("", response_model=List[schemas.Animation])
async def list_animations(
    skip: int = Query(0, ge=0, description="Number of records to skip"),
    limit: int = Query(100, ge=1, le=500, description="Maximum records to return"),
    search: Optional[str] = Query(None, description="Search in name and description"),
    category: Optional[str] = Query(None, description="Filter by category"),
    tags: Optional[str] = Query(None, description="Comma-separated tags to filter by"),
    db: Session = Depends(get_db)
):
    """
    Retrieve a list of animations with optional filtering.

    Query parameters:
    - **skip**: Number of records to skip for pagination (default: 0)
    - **limit**: Maximum number of records to return (default: 100, max: 500)
    - **search**: Search term to match against name or description
    - **category**: Filter animations by category
    - **tags**: Comma-separated list of tags to filter by
    """
    # Parse tags from comma-separated string
    tags_list = [tag.strip() for tag in tags.split(",")] if tags else None

    animations = crud.get_animations(
        db=db,
        skip=skip,
        limit=limit,
        search=search,
        category=category,
        tags=tags_list
    )
    return animations


@router.get("/{animation_id}", response_model=schemas.Animation)
async def get_animation(
    animation_id: int,
    db: Session = Depends(get_db)
):
    """
    Retrieve a single animation by ID.

    Args:
        animation_id: The ID of the animation to retrieve

    Returns:
        Animation object with all fields

    Raises:
        HTTPException: 404 if animation not found
    """
    animation = crud.get_animation(db, animation_id)
    if not animation:
        raise HTTPException(
            status_code=404,
            detail=f"Animation with id {animation_id} not found"
        )
    return animation


@router.post("", response_model=schemas.Animation, status_code=201)
async def create_animation(
    animation: schemas.AnimationCreate,
    db: Session = Depends(get_db)
):
    """
    Create a new GSAP animation.

    Request body fields:
    - **name**: Animation name (required, max 200 chars)
    - **description**: Detailed description (optional)
    - **gsap_code**: JavaScript code for the animation (required)
    - **preview_html**: HTML structure for preview (optional)
    - **dependencies**: Array of GSAP plugins/versions (optional)
    - **category**: Animation category (optional, max 100 chars)
    - **tags**: Array of tags for filtering (optional)
    - **notes**: Usage notes and compatibility info (optional)
    """
    try:
        return crud.create_animation(db=db, animation=animation)
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to create animation: {str(e)}"
        )


@router.put("/{animation_id}", response_model=schemas.Animation)
async def update_animation(
    animation_id: int,
    animation: schemas.AnimationUpdate,
    db: Session = Depends(get_db)
):
    """
    Update an existing animation.

    Args:
        animation_id: The ID of the animation to update

    Request body: AnimationUpdate schema (all fields optional)

    Returns:
        Updated animation object

    Raises:
        HTTPException: 404 if animation not found
    """
    updated_animation = crud.update_animation(
        db=db,
        animation_id=animation_id,
        animation_update=animation
    )
    if not updated_animation:
        raise HTTPException(
            status_code=404,
            detail=f"Animation with id {animation_id} not found"
        )
    return updated_animation


@router.delete("/{animation_id}", status_code=204)
async def delete_animation(
    animation_id: int,
    db: Session = Depends(get_db)
):
    """
    Delete an animation by ID.

    Args:
        animation_id: The ID of the animation to delete

    Returns:
        No content (204) on success

    Raises:
        HTTPException: 404 if animation not found
    """
    success = crud.delete_animation(db=db, animation_id=animation_id)
    if not success:
        raise HTTPException(
            status_code=404,
            detail=f"Animation with id {animation_id} not found"
        )


@router.get("/meta/categories", response_model=schemas.CategoryResponse)
async def get_categories(db: Session = Depends(get_db)):
    """
    Get all unique categories from stored animations.

    Returns:
        List of category strings
    """
    categories = crud.get_all_categories(db)
    return {"categories": categories}


@router.get("/meta/tags", response_model=schemas.TagResponse)
async def get_tags(db: Session = Depends(get_db)):
    """
    Get all unique tags from stored animations.

    Returns:
        List of tag strings
    """
    tags = crud.get_all_tags(db)
    return {"tags": tags}
