from datetime import datetime
from sqlalchemy import String, Text, Integer, DateTime, ForeignKey, Enum as SAEnum
from sqlalchemy.orm import Mapped, mapped_column, relationship
import enum

from app.database import Base
from app.models.base import TimestampMixin


class ListingType(str, enum.Enum):
    FREE = "free"
    DISCOUNT = "discount"


class ListingStatus(str, enum.Enum):
    ACTIVE = "active"
    CLOSED = "closed"


class Listing(Base, TimestampMixin):
    __tablename__ = "listings"

    id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=False)
    category: Mapped[str] = mapped_column(String(100), nullable=False)
    type: Mapped[ListingType] = mapped_column(SAEnum(ListingType), nullable=False)
    discount_percent: Mapped[int | None] = mapped_column(Integer, nullable=True)
    quantity: Mapped[str] = mapped_column(String(100), nullable=False)
    expires_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False)
    address: Mapped[str] = mapped_column(String(255), nullable=False)
    city: Mapped[str] = mapped_column(String(255), nullable=False)
    status: Mapped[ListingStatus] = mapped_column(
        SAEnum(ListingStatus),
        default=ListingStatus.ACTIVE,
        nullable=False,
    )

    organization_id: Mapped[int] = mapped_column(
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    organization: Mapped["User"] = relationship(back_populates="listings")

    requests: Mapped[list["Request"]] = relationship(
        back_populates="listing",
        cascade="all, delete-orphan",
    )

    @property
    def organization_name(self) -> str:
        return self.organization.name