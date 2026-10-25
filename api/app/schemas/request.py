from datetime import datetime
from pydantic import BaseModel, ConfigDict

from app.models.request import RequestStatus


class RequestBase(BaseModel):
    message: str | None = None


class RequestCreate(RequestBase):
    listing_id: int
    recipient_id: int


class RequestUpdate(BaseModel):
    status: RequestStatus


class RequestRead(RequestBase):
    id: int
    listing_id: int
    recipient_id: int
    status: RequestStatus
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)