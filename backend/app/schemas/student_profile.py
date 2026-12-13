
from pydantic import BaseModel, ConfigDict
from typing import Optional


class StudentProfileCreate(BaseModel):
    college: Optional[str] = None
    degree: Optional[str] = None
    graduation_year: Optional[int] = None
    skills: Optional[str] = None
    interests: Optional[str] = None


class StudentProfileUpdate(BaseModel):
    college: Optional[str] = None
    degree: Optional[str] = None
    graduation_year: Optional[int] = None
    skills: Optional[str] = None
    interests: Optional[str] = None


class StudentProfileResponse(BaseModel):
    id: int
    user_id: int
    college: Optional[str] = None
    degree: Optional[str] = None
    graduation_year: Optional[int] = None
    skills: Optional[str] = None
    resume_path: Optional[str] = None
    interests: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)
