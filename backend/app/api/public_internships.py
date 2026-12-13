
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.models.internship import Internship
from app.schemas.internship import InternshipResponse

router = APIRouter(
    prefix="/public/internships",
    tags=["Public Internship Discovery"]
)


# Get all verified internships
@router.get("/", response_model=list[InternshipResponse])
def get_verified_internships(db: Session = Depends(get_db)):
    internships = db.query(Internship).filter(
        Internship.status == "verified"
    ).order_by(Internship.created_at.desc()).all()

    return internships


# Get single verified internship by ID
@router.get("/{internship_id}", response_model=InternshipResponse)
def get_internship_details(
    internship_id: int,
    db: Session = Depends(get_db)
):
    internship = db.query(Internship).filter(
        Internship.id == internship_id,
        Internship.status == "verified"
    ).first()

    if not internship:
        raise HTTPException(
            status_code=404,
            detail="Verified internship not found"
        )

    return internship
