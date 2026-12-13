
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.core.security import require_role
from app.models.user import User
from app.models.company import Company
from app.models.internship import Internship
from app.schemas.internship import (
    InternshipCreate,
    InternshipUpdate,
    InternshipResponse,
)

router = APIRouter(
    prefix="/internships",
    tags=["Internship Management"]
)


# GET LOGGED-IN COMPANY PROFILE
def get_current_company(
    current_user: User,
    db: Session
) -> Company:

    company = db.query(Company).filter(
        Company.user_id == current_user.id
    ).first()

    if not company:
        raise HTTPException(
            status_code=404,
            detail="Company profile not found. Create your company profile first."
        )

    return company


# CREATE INTERNSHIP
@router.post(
    "/",
    response_model=InternshipResponse,
    status_code=status.HTTP_201_CREATED
)
def create_internship(
    internship_data: InternshipCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("company"))
):

    company = get_current_company(current_user, db)

    new_internship = Internship(
        company_id=company.id,
        title=internship_data.title,
        description=internship_data.description,
        location=internship_data.location,
        internship_type=internship_data.internship_type,
        stipend=internship_data.stipend,
        duration=internship_data.duration,
        status="pending_verification"
    )

    db.add(new_internship)
    db.commit()
    db.refresh(new_internship)

    return new_internship


# GET MY COMPANY INTERNSHIPS
@router.get(
    "/",
    response_model=list[InternshipResponse]
)
def get_my_internships(
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("company"))
):

    company = get_current_company(current_user, db)

    internships = db.query(Internship).filter(
        Internship.company_id == company.id
    ).order_by(Internship.created_at.desc()).all()

    return internships


# GET ONE OF MY INTERNSHIPS
@router.get(
    "/{internship_id}",
    response_model=InternshipResponse
)
def get_internship(
    internship_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("company"))
):

    company = get_current_company(current_user, db)

    internship = db.query(Internship).filter(
        Internship.id == internship_id,
        Internship.company_id == company.id
    ).first()

    if not internship:
        raise HTTPException(
            status_code=404,
            detail="Internship not found"
        )

    return internship


# UPDATE MY INTERNSHIP
@router.put(
    "/{internship_id}",
    response_model=InternshipResponse
)
def update_internship(
    internship_id: int,
    internship_data: InternshipUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("company"))
):

    company = get_current_company(current_user, db)

    internship = db.query(Internship).filter(
        Internship.id == internship_id,
        Internship.company_id == company.id
    ).first()

    if not internship:
        raise HTTPException(
            status_code=404,
            detail="Internship not found"
        )

    update_data = internship_data.model_dump(exclude_unset=True)

    for key, value in update_data.items():
        setattr(internship, key, value)

    db.commit()
    db.refresh(internship)

    return internship
