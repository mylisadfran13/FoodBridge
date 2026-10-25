from sqlalchemy.orm import Session
from sqlalchemy import select

from app.models.listing import Listing
from app.schemas.listing import ListingCreate, ListingUpdate


def get_listing(db: Session, listing_id: int) -> Listing | None:
    return db.get(Listing, listing_id)


def get_listings(
    db: Session,
    skip: int = 0,
    limit: int = 100,
    city: str | None = None,
    category: str | None = None,
    listing_type: str | None = None,
) -> list[Listing]:
    stmt = select(Listing)
    if city:
        stmt = stmt.where(Listing.city == city)
    if category:
        stmt = stmt.where(Listing.category == category)
    if listing_type:
        stmt = stmt.where(Listing.type == listing_type)
    stmt = stmt.offset(skip).limit(limit)
    return list(db.execute(stmt).scalars().all())


def create_listing(db: Session, data: ListingCreate) -> Listing:
    listing = Listing(**data.model_dump())
    db.add(listing)
    db.commit()
    db.refresh(listing)
    return listing


def update_listing(db: Session, listing: Listing, data: ListingUpdate) -> Listing:
    for field, value in data.model_dump(exclude_unset=True).items():
        setattr(listing, field, value)
    db.commit()
    db.refresh(listing)
    return listing


def delete_listing(db: Session, listing: Listing) -> None:
    db.delete(listing)
    db.commit()