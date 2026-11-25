from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from app.models.listing import Listing
from app.schemas.listing import ListingCreate, ListingUpdate


def get_listing(db: Session, listing_id: int) -> Listing | None:
    stmt = (
        select(Listing)
        .options(selectinload(Listing.organization))
        .where(Listing.id == listing_id)
    )
    return db.execute(stmt).scalar_one_or_none()


def get_listings(
    db: Session,
    skip: int = 0,
    limit: int = 100,
    city: str | None = None,
    category: str | None = None,
    listing_type: str | None = None,
    organization_id: int | None = None,  # <-- новое
) -> list[Listing]:
    stmt = select(Listing).options(selectinload(Listing.organization))
    if city:
        stmt = stmt.where(Listing.city == city)
    if category:
        stmt = stmt.where(Listing.category == category)
    if listing_type:
        stmt = stmt.where(Listing.type == listing_type)
    if organization_id is not None:
        stmt = stmt.where(Listing.organization_id == organization_id)
    stmt = stmt.offset(skip).limit(limit)
    return list(db.execute(stmt).scalars().all())


def create_listing(db: Session, data: ListingCreate, organization_id: int) -> Listing:
    listing = Listing(**data.model_dump(), organization_id=organization_id)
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

def get_filter_options(db: Session) -> dict[str, list[str]]:
    cities = (
        db.execute(
            select(Listing.city).distinct().order_by(Listing.city)
        )
        .scalars()
        .all()
    )
    categories = (
        db.execute(
            select(Listing.category).distinct().order_by(Listing.category)
        )
        .scalars()
        .all()
    )
    return {"cities": list(cities), "categories": list(categories)}