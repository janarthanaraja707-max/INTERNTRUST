
from pydantic import BaseModel, ConfigDict
from typing import Optional


class CompanyProfileCreate(BaseModel):
    company_name: str
    description: Optional[str] = None
    website: Optional[str] = None
    location: Optional[str] = None


class CompanyProfileUpdate(BaseModel):
    company_name: Optional[str] = None
    description: Optional[str] = None
    website: Optional[str] = None
    location: Optional[str] = None


class CompanyProfileResponse(BaseModel):
    id: int
    user_id: int
    company_name: str
    description: Optional[str] = None
    website: Optional[str] = None
    location: Optional[str] = None
    is_verified: bool
    verification_status: str

    model_config = ConfigDict(from_attributes=True)
