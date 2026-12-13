
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.models.user import User
from app.models.company import Company
from app.schemas.company import (
    CompanyProfileCreate,
    CompanyProfileUpdate,
    CompanyProfileResponse,
)
from app.core.security import require_role


router = APIRouter(
    prefix="/company-profile",
    tags=["Company Profile"]
)


# CREATE COMPANY PROFILE
@router.post("/", response_model=CompanyProfileResponse)
def create_company_profile(
    profile_data: CompanyProfileCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("company"))
):
    existing_profile = db.query(Company).filter(
        Company.user_id == current_user.id
    ).first()

    if existing_profile:
        raise HTTPException(
            status_code=400,
            detail="Company profile already exists"
        )

    new_profile = Company(
        user_id=current_user.id,
        company_name=profile_data.company_name,
        description=profile_data.description,
        website=profile_data.website,
        location=profile_data.location,
        is_verified=False,
        verification_status="pending"
    )

    db.add(new_profile)
    db.commit()
    db.refresh(new_profile)

    return new_profile


# GET COMPANY PROFILE
@router.get("/", response_model=CompanyProfileResponse)
def get_company_profile(
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("company"))
):
    profile = db.query(Company).filter(
        Company.user_id == current_user.id
    ).first()

    if not profile:
        raise HTTPException(
            status_code=404,
            detail="Company profile not found"
        )

    return profile


# UPDATE COMPANY PROFILE
@router.put("/", response_model=CompanyProfileResponse)
def update_company_profile(
    profile_data: CompanyProfileUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("company"))
):
    profile = db.query(Company).filter(
        Company.user_id == current_user.id
    ).first()

    if not profile:
        raise HTTPException(
            status_code=404,
            detail="Company profile not found"
        )

    update_data = profile_data.model_dump(exclude_unset=True)

    for key, value in update_data.items():
        setattr(profile, key, value)

    db.commit()
    db.refresh(profile)

    return profile
