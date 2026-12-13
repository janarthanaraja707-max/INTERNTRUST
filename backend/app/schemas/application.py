
from datetime import datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field


class ApplicationCreate(BaseModel):
    internship_id: int = Field(gt=0)
    cover_letter: str | None = Field(
        default=None,
        max_length=5000
    )


class ApplicationStatusUpdate(BaseModel):
    status: Literal["approved", "rejected"]


class ApplicationResponse(BaseModel):
    id: int
    student_id: int

    # Student details
    student_name: str | None = None
    student_email: str | None = None
    college: str | None = None
    degree: str | None = None
    graduation_year: int | None = None
    skills: str | None = None
    interests: str | None = None

    # Internship details
    internship_id: int
    internship_title: str | None = None
    company_name: str | None = None
    location: str | None = None

    # Application details
    cover_letter: str | None = None
    status: str
    applied_at: datetime

    model_config = ConfigDict(from_attributes=True)
