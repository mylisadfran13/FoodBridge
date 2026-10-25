from sqlalchemy.orm import Session
from sqlalchemy import select

from app.models.request import Request
from app.schemas.request import RequestCreate, RequestUpdate


def get_request(db: Session, request_id: int) -> Request | None:
    return db.get(Request, request_id)


def get_requests(
    db: Session,
    skip: int = 0,
    limit: int = 100,
    listing_id: int | None = None,
    recipient_id: int | None = None,
) -> list[Request]:
    stmt = select(Request)
    if listing_id is not None:
        stmt = stmt.where(Request.listing_id == listing_id)
    if recipient_id is not None:
        stmt = stmt.where(Request.recipient_id == recipient_id)
    stmt = stmt.offset(skip).limit(limit)
    return list(db.execute(stmt).scalars().all())


def create_request(db: Session, data: RequestCreate) -> Request:
    request = Request(**data.model_dump())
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