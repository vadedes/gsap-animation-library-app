"""
CRUD (Create, Read, Update, Delete) operations for animations.
"""
from typing import List, Optional
from sqlalchemy.orm import Session
from sqlalchemy import or_
import models
import schemas


def get_animation(db: Session, animation_id: int) -> Optional[models.Animation]:
    """
    Retrieve a single animation by ID.

    Args:
        db: Database session
        animation_id: The ID of the animation to retrieve

    Returns:
        Animation object if found, None otherwise
    """
    return db.query(models.Animation).filter(
        models.Animation.id == animation_id
    ).first()


def get_animations(
    db: Session,
    skip: int = 0,
    limit: int = 100,
    search: Optional[str] = None,
    category: Optional[str] = None,
    tags: Optional[List[str]] = None
) -> List[models.Animation]:
    """
    Retrieve a list of animations with optional filtering.

    Args:
        db: Database session
        skip: Number of records to skip (pagination)
        limit: Maximum number of records to return
        search: Search term to filter by name or description
        category: Filter by category
        tags: List of tags to filter by (OR logic)

    Returns:
        List of Animation objects
    """
    query = db.query(models.Animation)

    # Apply search filter
    if search:
        search_filter = or_(
            models.Animation.name.ilike(f"%{search}%"),
            models.Animation.description.ilike(f"%{search}%")
        )
        query = query.filter(search_filter)

    # Apply category filter
    if category:
        query = query.filter(models.Animation.category == category)

    # Apply tags filter (check if any of the provided tags exist in the animation's tags)
    if tags:
        # For JSON column, we need to check if any tag matches
        # This is SQLite-specific JSON query
        for tag in tags:
            query = query.filter(
                models.Animation.tags.contains(tag)
            )

    # Order by most recently updated first
    query = query.order_by(models.Animation.updated_at.desc())

    return query.offset(skip).limit(limit).all()


def get_animations_count(
    db: Session,
    search: Optional[str] = None,
    category: Optional[str] = None,
    tags: Optional[List[str]] = None
) -> int:
    """
    Get total count of animations matching filters.

    Args:
        db: Database session
        search: Search term to filter by name or description
        category: Filter by category
        tags: List of tags to filter by

    Returns:
        Total count of matching animations
    """
    query = db.query(models.Animation)

    if search:
        search_filter = or_(
            models.Animation.name.ilike(f"%{search}%"),
            models.Animation.description.ilike(f"%{search}%")
        )
        query = query.filter(search_filter)

    if category:
        query = query.filter(models.Animation.category == category)

    if tags:
        for tag in tags:
            query = query.filter(models.Animation.tags.contains(tag))

    return query.count()


def create_animation(
    db: Session,
    animation: schemas.AnimationCreate
) -> models.Animation:
    """
    Create a new animation.

    Args:
        db: Database session
        animation: Animation data to create

    Returns:
        Created Animation object with generated ID
    """
    db_animation = models.Animation(**animation.model_dump())
    db.add(db_animation)
    db.commit()
    db.refresh(db_animation)
    return db_animation


def update_animation(
    db: Session,
    animation_id: int,
    animation_update: schemas.AnimationUpdate
) -> Optional[models.Animation]:
    """
    Update an existing animation.

    Args:
        db: Database session
        animation_id: ID of the animation to update
        animation_update: Updated animation data

    Returns:
        Updated Animation object if found, None otherwise
    """
    db_animation = get_animation(db, animation_id)
    if not db_animation:
        return None

    # Update only provided fields
    update_data = animation_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_animation, field, value)

    db.commit()
    db.refresh(db_animation)
    return db_animation


def delete_animation(db: Session, animation_id: int) -> bool:
    """
    Delete an animation by ID.

    Args:
        db: Database session
        animation_id: ID of the animation to delete

    Returns:
        True if deleted successfully, False if not found
    """
    db_animation = get_animation(db, animation_id)
    if not db_animation:
        return False

    db.delete(db_animation)
    db.commit()
    return True


def get_all_categories(db: Session) -> List[str]:
    """
    Get all unique categories from animations.

    Args:
        db: Database session

    Returns:
        List of unique category strings (excluding None)
    """
    categories = db.query(models.Animation.category).distinct().all()
    # Filter out None values and extract strings from tuples
    return [cat[0] for cat in categories if cat[0] is not None]


def get_all_tags(db: Session) -> List[str]:
    """
    Get all unique tags from all animations.

    Args:
        db: Database session

    Returns:
        List of unique tag strings
    """
    animations = db.query(models.Animation.tags).all()
    tags_set = set()

    for animation in animations:
        if animation.tags:
            tags_set.update(animation.tags)

    return sorted(list(tags_set))
