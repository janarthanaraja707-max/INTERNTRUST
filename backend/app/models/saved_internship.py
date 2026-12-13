from datetime import datetime, timezone

from sqlalchemy import DateTime, ForeignKey, Integer, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column

from app.database.connection import Base


class SavedInternship(Base):
    __tablename__ = "saved_internships"

    __table_args__ = (
        UniqueConstraint(
            "student_id",
            "internship_id",
            name="unique_saved_internship"
        ),
    )

    id: Mapped[int] = mapped_column(
        Integer, primary_key=True, index=True
    )

    student_id: Mapped[int] = mapped_column(
        ForeignKey("users.id"),
        nullable=False,
        index=True
    )

    internship_id: Mapped[int] = mapped_column(
        ForeignKey("internships.id"),
        nullable=False,
        index=True
    )

    saved_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc)
    )