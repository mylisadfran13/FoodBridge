from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from app.models.listing import Listing
from app.models.request import Request
from app.schemas.request import RequestCreate, RequestUpdate


def get_request(db: Session, request_id: int) -> Request | None:
    stmt = (
        select(Request)
        .options(selectinload(Request.listing), selectinload(Request.recipient))
        .where(Request.id == request_id)
    )
    return db.execute(stmt).scalar_one_or_none()


def get_requests(
    db: Session,
    skip: int = 0,
    limit: int = 100,
    listing_id: int | None = None,
    recipient_id: int | None = None,
    organization_id: int | None = None,
) -> list[Request]:
    stmt = select(Request).options(
        selectinload(Request.listing), selectinload(Request.recipient)
    )
    if listing_id is not None:
        stmt = stmt.where(Request.listing_id == listing_id)
    if recipient_id is not None:
        stmt = stmt.where(Request.recipient_id == recipient_id)
    if organization_id is not None:
        stmt = stmt.join(Request.listing).where(Listing.organization_id == organization_id)
    stmt = stmt.offset(skip).limit(limit)
    return list(db.execute(stmt).scalars().all())


def create_request(db: Session, data: RequestCreate, recipient_id: int) -> Request:
    request = Request(**data.model_dump(), recipient_id=recipient_id)
    db.add(request)
    db.commit()
    db.refresh(request)
    return request


def update_request(db: Session, request: Request, data: RequestUpdate) -> Request:
    for field, value in data.model_dump(exclude_unset=True).items():
        setattr(request, field, value)
    db.commit()
    db.refresh(request)
    return request


def delete_request(db: Session, request: Request) -> None:
    db.delete(request)
    db.commit()