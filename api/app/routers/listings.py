from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.crud import listing as listing_crud
from app.crud import user as user_crud
from app.schemas.listing import ListingCreate, ListingRead, ListingUpdate
from app.models.listing import ListingType

router = APIRouter(prefix="/listings", tags=["listings"])


@router.get("/", response_model=list[ListingRead])
def list_listings(
    skip: int = 0,
    limit: int = 100,
    city: str | None = Query(None),
    category: str | None = Query(None),
    listing_type: ListingType | None = Query(None, alias="type"),
    db: Session = Depends(get_db),
):
    return listing_crud.get_listings(
        db,
        skip=skip,
        limit=limit,
        city=city,
        category=category,
        listing_type=listing_type.value if listing_type else None,
    )


@router.get("/{listing_id}", response_model=ListingRead)
def get_listing(listing_id: int, db: Session = Depends(get_db)):
    listing = listing_crud.get_listing(db, listing_id)
    if listing is None:
        raise HTTPException(status_code=404, detail="listing not found")
    return listing


@router.post("/", response_model=ListingRead, status_code=status.HTTP_201_CREATED)
def create_listing(data: ListingCreate, db: Session = Depends(get_db)):
    org = user_crud.get_user(db, data.organization_id)
    if org is None:
        raise HTTPException(status_code=400, detail="organization not found")
    return listing_crud.create_listing(db, data)


@router.patch("/{listing_id}", response_model=ListingRead)
def update_listing(listing_id: int, data: ListingUpdate, db: Session = Depends(get_db)):
    listing = listing_crud.get_listing(db, listing_id)
    if listing is None:
        raise HTTPException(status_code=404, detail="listing not found")
    return listing_crud.update_listing(db, listing, data)


@router.delete("/{listing_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_listing(listing_id: int, db: Session = Depends(get_db)):
    listing = listing_crud.get_listing(db, listing_id)
    if listing is None:
        raise HTTPException(status_code=404, detail="listing not found")
    listing_crud.delete_listing(db, listing)