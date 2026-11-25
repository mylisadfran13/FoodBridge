from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.crud import listing as listing_crud
from app.crud import request as request_crud
from app.database import get_db
from app.models.listing import ListingStatus
from app.models.request import Request, RequestStatus
from app.models.user import User, UserRole
from app.schemas.request import RequestCreate, RequestRead, RequestUpdate
from app.security.dependencies import get_current_user, require_role

router = APIRouter(prefix="/requests", tags=["requests"])


def _is_participant(req: Request, current_user: User, db: Session) -> bool:
    if req.recipient_id == current_user.id:
        return True
    listing = listing_crud.get_listing(db, req.listing_id)
    return listing is not None and listing.organization_id == current_user.id


@router.get("/", response_model=list[RequestRead])
def list_requests(
    skip: int = 0,
    limit: int = 100,
    listing_id: int | None = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    if current_user.role == UserRole.RECIPIENT:
        return request_crud.get_requests(
            db, skip=skip, limit=limit, listing_id=listing_id,
            recipient_id=current_user.id,
        )
    
    return request_crud.get_requests(
        db, skip=skip, limit=limit, listing_id=listing_id,
        organization_id=current_user.id,
    )


@router.get("/{request_id}", response_model=RequestRead)
def get_request(
    request_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    req = request_crud.get_request(db, request_id)
    if req is None:
        raise HTTPException(status_code=404, detail="request not found")
    if not _is_participant(req, current_user, db):
        raise HTTPException(status_code=403, detail="forbidden")
    return req


@router.post("/", response_model=RequestRead, status_code=status.HTTP_201_CREATED)
def create_request(
    data: RequestCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.RECIPIENT)),
):
    listing = listing_crud.get_listing(db, data.listing_id)
    if listing is None:
        raise HTTPException(status_code=404, detail="listing not found")
    if listing.status != ListingStatus.ACTIVE:
        raise HTTPException(status_code=400, detail="listing is not active")
    if listing.expires_at <= datetime.now(timezone.utc):
        raise HTTPException(status_code=400, detail="listing has expired")

    existing = request_crud.get_requests(
        db, listing_id=data.listing_id, recipient_id=current_user.id,
    )
    if any(r.status == RequestStatus.PENDING for r in existing):
        raise HTTPException(
            status_code=409,
            detail="you already have a pending request for this listing",
        )

    return request_crud.create_request(db, data, recipient_id=current_user.id)


@router.patch("/{request_id}", response_model=RequestRead)
def update_request(
    request_id: int,
    data: RequestUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    req = request_crud.get_request(db, request_id)
    if req is None:
        raise HTTPException(status_code=404, detail="request not found")

    listing = listing_crud.get_listing(db, req.listing_id)
    is_recipient = req.recipient_id == current_user.id
    is_owner = listing is not None and listing.organization_id == current_user.id
    if not is_recipient and not is_owner:
        raise HTTPException(status_code=403, detail="forbidden")

    new_status = data.status

    if is_recipient:
        if new_status != RequestStatus.CANCELLED:
            raise HTTPException(
                status_code=403, detail="recipient can only cancel request"
            )
        if req.status in (RequestStatus.REJECTED, RequestStatus.CANCELLED):
            raise HTTPException(
                status_code=400, detail="request is already finished"
            )

    if is_owner:
        if new_status not in (RequestStatus.CONFIRMED, RequestStatus.REJECTED):
            raise HTTPException(
                status_code=403,
                detail="owner can only confirm or reject request",
            )
        if req.status != RequestStatus.PENDING:
            raise HTTPException(
                status_code=400,
                detail="only pending requests can be confirmed or rejected",
            )

    return request_crud.update_request(db, req, data)


@router.delete("/{request_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_request(
    request_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    req = request_crud.get_request(db, request_id)
    if req is None:
        raise HTTPException(status_code=404, detail="request not found")
    if req.recipient_id != current_user.id:
        raise HTTPException(status_code=403, detail="forbidden")
    request_crud.delete_request(db, req)