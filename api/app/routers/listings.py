from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from app.crud import listing as listing_crud
from app.database import get_db
from app.models.listing import Listing, ListingType
from app.models.user import User, UserRole
from app.schemas.listing import ListingCreate, ListingRead, ListingUpdate
from app.security.dependencies import get_current_user, require_role

from app.schemas.listing import (
    FilterOptions,
    ListingCreate,
    ListingRead,
    ListingUpdate,
)

router = APIRouter(prefix="/listings", tags=["listings"])


def require_own_listing(
    listing_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> Listing:
    listing = listing_crud.get_listing(db, listing_id)
    if listing is None:
        raise HTTPException(status_code=404, detail="listing not found")
    if listing.organization_id != current_user.id:
        raise HTTPException(status_code=403, detail="forbidden")
    return listing


@router.get("/", response_model=list[ListingRead])
def list_listings(
    skip: int = 0,
    limit: int = 100,
    city: str | None = Query(None),
    category: str | None = Query(None),
    listing_type: ListingType | None = Query(None, alias="type"),
    organization_id: int | None = Query(None),
    db: Session = Depends(get_db),
):
    return listing_crud.get_listings(
        db,
        skip=skip,
        limit=limit,
        city=city,
        category=category,
        listing_type=listing_type.value if listing_type else None,
        organization_id=organization_id,
    )

@router.get("/filters", response_model=FilterOptions)
def get_filters(db: Session = Depends(get_db)):
    return listing_crud.get_filter_options(db)

@router.get("/{listing_id}", response_model=ListingRead)
def get_listing(listing_id: int, db: Session = Depends(get_db)):
    listing = listing_crud.get_listing(db, listing_id)
    if listing is None:
        raise HTTPException(status_code=404, detail="listing not found")
    return listing


@router.post("/", response_model=ListingRead, status_code=status.HTTP_201_CREATED)
def create_listing(
    data: ListingCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.ORGANIZATION)),
):
    return listing_crud.create_listing(db, data, organization_id=current_user.id)


@router.patch("/{listing_id}", response_model=ListingRead)
def update_listing(
    data: ListingUpdate,
    listing: Listing = Depends(require_own_listing),
    db: Session = Depends(get_db),
):
    return listing_crud.update_listing(db, listing, data)


@router.delete("/{listing_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_listing(
    listing: Listing = Depends(require_own_listing),
    db: Session = Depends(get_db),
):
    listing_crud.delete_listing(db, listing)