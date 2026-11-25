from sqlalchemy import String, Enum as SAEnum
from sqlalchemy.orm import Mapped, mapped_column, relationship
import enum

from app.database import Base
from app.models.base import TimestampMixin


class UserRole(str, enum.Enum):
    ORGANIZATION = "organization"
    RECIPIENT = "recipient"


class User(Base, TimestampMixin):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True, nullable=False)
    password_hash: Mapped[str] = mapped_column(String(255), nullable=False)
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    role: Mapped[UserRole] = mapped_column(SAEnum(UserRole), nullable=False)
    city: Mapped[str] = mapped_column(String(255), nullable=False)

    listings: Mapped[list["Listing"]] = relationship(
        back_populates="organization",
        cascade="all, delete-orphan",
    )
    requests: Mapped[list["Request"]] = relationship(
        back_populates="recipient",
        cascade="all, delete-orphan",
    )
    refresh_tokens: Mapped[list["RefreshToken"]] = relationship(
        back_populates="user",
        cascade="all, delete-orphan",
    )