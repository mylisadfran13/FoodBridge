from datetime import datetime
from pydantic import BaseModel, ConfigDict, Field

from app.models.listing import ListingType, ListingStatus


class ListingBase(BaseModel):
    title: str = Field(min_length=1, max_length=255)
    description: str
    category: str
    type: ListingType
    discount_percent: int | None = Field(default=None, ge=1, le=90)
    quantity: str
    expires_at: datetime
    address: str
    city: str


class ListingCreate(ListingBase):
    pass


class ListingUpdate(BaseModel):
    title: str | None = None
    description: str | None = None
    category: str | None = None
    type: ListingType | None = None
    discount_percent: int | None = None
    quantity: str | None = None
    expires_at: datetime | None = None
    address: str | None = None
    city: str | None = None
    status: ListingStatus | None = None


class ListingRead(ListingBase):
    id: int
    status: ListingStatus
    organization_id: int
    organization_name: str
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)

class FilterOptions(BaseModel):
    cities: list[str]
    categories: list[str]