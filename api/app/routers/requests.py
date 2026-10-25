from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.crud import request as request_crud
from app.crud import listing as listing_crud
from app.crud import user as user_crud
from app.schemas.request import RequestCreate, RequestRead, RequestUpdate

router = APIRouter(prefix="/requests", tags=["requests"])


@router.get("/", response_model=list[RequestRead])
def list_requests(
    skip: int = 0,
    limit: int = 100,
    listing_id: int | None = None,
    recipient_id: int | None = None,
    db: Session = Depends(get_db),
):
    return request_crud.get_requests(
        db,
        skip=skip,
        limit=limit,
        listing_id=listing_id,
        recipient_id=recipient_id,
    )


@router.get("/{request_id}", response_model=RequestRead)
def get_request(request_id: int, db: Session = Depends(get_db)):
    req = request_crud.get_request(db, request_id)
    if req is None:
        raise HTTPException(status_code=404, detail="request not found")
    return req


@router.post("/", response_model=RequestRead, status_code=status.HTTP_201_CREATED)
def create_request(data: RequestCreate, db: Session = Depends(get_db)):
    listing = listing_crud.get_listing(db, data.listing_id)
    if listing is None:
        raise HTTPException(status_code=400, detail="listing not found")
    recipient = user_crud.get_user(db, data.recipient_id)
    if recipient is None:
        raise HTTPException(status_code=400, detail="recipient not found")
    return request_crud.create_request(db, data)


@router.patch("/{request_id}", response_model=RequestRead)
def update_request(request_id: int, data: RequestUpdate, db: Session = Depends(get_db)):
    req = request_crud.get_request(db, request_id)
    if req is None:
        raise HTTPException(status_code=404, detail="request not found")
    return request_crud.update_request(db, req, data)


@router.delete("/{request_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_request(request_id: int, db: Session = Depends(get_db)):
    req = request_crud.get_request(db, request_id)
    if req is None:
        raise HTTPException(status_code=404, detail="request not found")
    request_crud.delete_request(db, req)