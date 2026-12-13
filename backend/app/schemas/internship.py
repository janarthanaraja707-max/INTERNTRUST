
from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


# =========================
# CREATE INTERNSHIP
# =========================

class InternshipCreate(BaseModel):
    title: str = Field(min_length=3, max_length=200)
    description: str = Field(min_length=20)
    location: str | None = Field(default=None, max_length=150)
    internship_type: str = "remote"
    stipend: str | None = Field(default=None, max_length=100)
    duration: str | None = Field(default=None, max_length=100)


# =========================
# UPDATE INTERNSHIP
# =========================

class InternshipUpdate(BaseModel):
    title: str | None = Field(default=None, min_length=3, max_length=200)
    description: str | None = Field(default=None, min_length=20)
    location: str | None = Field(default=None, max_length=150)
    internship_type: str | None = None
    stipend: str | None = Field(default=None, max_length=100)
    duration: str | None = Field(default=None, max_length=100)


# =========================
# INTERNSHIP RESPONSE
# =========================

class InternshipResponse(BaseModel):
    id: int
    company_id: int
    title: str
    description: str
    location: str | None
    internship_type: str
    stipend: str | None
    duration: str | None
    status: str
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
