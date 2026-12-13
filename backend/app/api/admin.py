
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.core.security import require_role

from app.models.user import User
from app.models.internship import Internship
from app.models.company import Company
from app.models.verification_log import VerificationLog

from app.schemas.internship import InternshipResponse
from app.schemas.company import CompanyProfileResponse


router = APIRouter(
    prefix="/admin",
    tags=["Admin Verification"]
)


# ==========================================
# INTERNSHIP VERIFICATION
# ==========================================

# GET PENDING INTERNSHIPS
@router.get(
    "/internships/pending",
    response_model=list[InternshipResponse]
)
def get_pending_internships(
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("admin"))
):
    internships = db.query(Internship).filter(
        Internship.status == "pending_verification"
    ).order_by(
        Internship.created_at.desc()
    ).all()

    return internships


# APPROVE INTERNSHIP
@router.patch(
    "/internships/{internship_id}/approve",
    response_model=InternshipResponse
)
def approve_internship(
    internship_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("admin"))
):
    internship = db.query(Internship).filter(
        Internship.id == internship_id
    ).first()

    if not internship:
        raise HTTPException(
            status_code=404,
            detail="Internship not found"
        )

    if internship.status != "pending_verification":
        raise HTTPException(
            status_code=400,
            detail="Internship is not pending verification"
        )

    internship.status = "verified"

    db.commit()
    db.refresh(internship)

    return internship


# REJECT INTERNSHIP
@router.patch(
    "/internships/{internship_id}/reject",
    response_model=InternshipResponse
)
def reject_internship(
    internship_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("admin"))
):
    internship = db.query(Internship).filter(
        Internship.id == internship_id
    ).first()

    if not internship:
        raise HTTPException(
            status_code=404,
            detail="Internship not found"
        )

    if internship.status != "pending_verification":
        raise HTTPException(
            status_code=400,
            detail="Internship is not pending verification"
        )

    internship.status = "rejected"

    db.commit()
    db.refresh(internship)

    return internship


# ==========================================
# COMPANY VERIFICATION
# ==========================================

# GET PENDING COMPANIES
@router.get(
    "/companies/pending",
    response_model=list[CompanyProfileResponse]
)
def get_pending_companies(
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("admin"))
):
    companies = db.query(Company).filter(
        Company.verification_status == "pending"
    ).order_by(
        Company.created_at.desc()
    ).all()

    return companies


# APPROVE COMPANY
@router.patch(
    "/companies/{company_id}/approve",
    response_model=CompanyProfileResponse
)
def approve_company(
    company_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("admin"))
):
    company = db.query(Company).filter(
        Company.id == company_id
    ).first()

    if not company:
        raise HTTPException(
            status_code=404,
            detail="Company not found"
        )

    if company.verification_status != "pending":
        raise HTTPException(
            status_code=400,
            detail="Company is not pending verification"
        )

    company.verification_status = "verified"
    company.is_verified = True

    verification_log = VerificationLog(
        admin_id=current_user.id,
        company_id=company.id,
        action="company_approved",
        remarks="Company verification approved by admin"
    )

    db.add(verification_log)
    db.commit()
    db.refresh(company)

    return company


# REJECT COMPANY
@router.patch(
    "/companies/{company_id}/reject",
    response_model=CompanyProfileResponse
)
def reject_company(
    company_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("admin"))
):
    company = db.query(Company).filter(
        Company.id == company_id
    ).first()

    if not company:
        raise HTTPException(
            status_code=404,
            detail="Company not found"
        )

    if company.verification_status != "pending":
        raise HTTPException(
            status_code=400,
            detail="Company is not pending verification"
        )

    company.verification_status = "rejected"
    company.is_verified = False

    verification_log = VerificationLog(
        admin_id=current_user.id,
        company_id=company.id,
        action="company_rejected",
        remarks="Company verification rejected by admin"
    )

    db.add(verification_log)
    db.commit()
    db.refresh(company)

    return company
