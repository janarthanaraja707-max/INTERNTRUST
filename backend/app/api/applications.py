
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.core.security import require_role
from app.models.user import User
from app.models.application import Application
from app.models.internship import Internship
from app.models.company import Company
from app.models.student_profile import StudentProfile

from app.schemas.application import (
    ApplicationCreate,
    ApplicationResponse,
    ApplicationStatusUpdate,
)

router = APIRouter(
    prefix="/applications",
    tags=["Applications"]
)


# HELPER: GET APPLICATION WITH STUDENT AND INTERNSHIP DETAILS
def get_application_details(db: Session, application: Application):

    internship = db.query(Internship).filter(
        Internship.id == application.internship_id
    ).first()

    company = None

    if internship:
        company = db.query(Company).filter(
            Company.id == internship.company_id
        ).first()

    student = db.query(User).filter(
        User.id == application.student_id
    ).first()

    student_profile = db.query(StudentProfile).filter(
        StudentProfile.user_id == application.student_id
    ).first()

    return {
        "id": application.id,
        "student_id": application.student_id,

        "student_name": student.full_name if student else None,
        "student_email": student.email if student else None,

        "college": student_profile.college if student_profile else None,
        "degree": student_profile.degree if student_profile else None,
        "graduation_year": (
            student_profile.graduation_year if student_profile else None
        ),
        "skills": student_profile.skills if student_profile else None,
        "interests": student_profile.interests if student_profile else None,

        "internship_id": application.internship_id,
        "internship_title": internship.title if internship else None,
        "company_name": company.company_name if company else None,
        "location": internship.location if internship else (
            company.location if company else None
        ),

        "cover_letter": application.cover_letter,
        "status": application.status,
        "applied_at": application.applied_at,
    }


# STUDENT: APPLY FOR VERIFIED INTERNSHIP
@router.post(
    "/",
    response_model=ApplicationResponse,
    status_code=status.HTTP_201_CREATED
)
def apply_for_internship(
    application_data: ApplicationCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("student"))
):
    internship = db.query(Internship).filter(
        Internship.id == application_data.internship_id,
        Internship.status == "verified"
    ).first()

    if not internship:
        raise HTTPException(
            status_code=404,
            detail="Verified internship not found"
        )

    existing_application = db.query(Application).filter(
        Application.student_id == current_user.id,
        Application.internship_id == internship.id
    ).first()

    if existing_application:
        raise HTTPException(
            status_code=400,
            detail="You have already applied for this internship"
        )

    new_application = Application(
        student_id=current_user.id,
        internship_id=internship.id,
        cover_letter=application_data.cover_letter,
        status="pending"
    )

    db.add(new_application)
    db.commit()
    db.refresh(new_application)

    return get_application_details(db, new_application)


# STUDENT: VIEW MY APPLICATIONS
@router.get(
    "/my",
    response_model=list[ApplicationResponse]
)
def get_my_applications(
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("student"))
):
    applications = db.query(Application).filter(
        Application.student_id == current_user.id
    ).order_by(Application.applied_at.desc()).all()

    return [
        get_application_details(db, application)
        for application in applications
    ]


# COMPANY: VIEW APPLICATIONS FOR MY INTERNSHIPS
@router.get(
    "/company",
    response_model=list[ApplicationResponse]
)
def get_company_applications(
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("company"))
):
    company = db.query(Company).filter(
        Company.user_id == current_user.id
    ).first()

    if not company:
        raise HTTPException(
            status_code=404,
            detail="Company profile not found"
        )

    applications = (
        db.query(Application)
        .join(
            Internship,
            Application.internship_id == Internship.id
        )
        .filter(Internship.company_id == company.id)
        .order_by(Application.applied_at.desc())
        .all()
    )

    return [
        get_application_details(db, application)
        for application in applications
    ]


# COMPANY: APPROVE OR REJECT APPLICATION
@router.patch(
    "/{application_id}/status",
    response_model=ApplicationResponse
)
def update_application_status(
    application_id: int,
    status_data: ApplicationStatusUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("company"))
):
    company = db.query(Company).filter(
        Company.user_id == current_user.id
    ).first()

    if not company:
        raise HTTPException(
            status_code=404,
            detail="Company profile not found"
        )

    application = (
        db.query(Application)
        .join(
            Internship,
            Application.internship_id == Internship.id
        )
        .filter(
            Application.id == application_id,
            Internship.company_id == company.id
        )
        .first()
    )

    if not application:
        raise HTTPException(
            status_code=404,
            detail="Application not found"
        )

    if application.status != "pending":
        raise HTTPException(
            status_code=400,
            detail="This application has already been reviewed"
        )

    application.status = status_data.status

    db.commit()
    db.refresh(application)

    return get_application_details(db, application)
