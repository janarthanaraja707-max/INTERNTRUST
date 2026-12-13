from sqlalchemy import ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from app.database.connection import Base


class StudentProfile(Base):
    __tablename__ = "student_profiles"

    id: Mapped[int] = mapped_column(
        Integer, primary_key=True, index=True
    )

    user_id: Mapped[int] = mapped_column(
        ForeignKey("users.id"),
        unique=True,
        nullable=False,
        index=True
    )

    college: Mapped[str | None] = mapped_column(
        String(150), nullable=True
    )

    degree: Mapped[str | None] = mapped_column(
        String(100), nullable=True
    )

    graduation_year: Mapped[int | None] = mapped_column(
        Integer, nullable=True
    )

    skills: Mapped[str | None] = mapped_column(
        Text, nullable=True
    )

    resume_path: Mapped[str | None] = mapped_column(
        String(500), nullable=True
    )

    interests: Mapped[str | None] = mapped_column(
        Text, nullable=True
    )
    