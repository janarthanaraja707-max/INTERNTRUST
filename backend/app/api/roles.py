
from fastapi import APIRouter, Depends

from app.models.user import User
from app.core.security import require_role


router = APIRouter(
    prefix="/roles",
    tags=["Role-Based Access"]
)


# =========================
# STUDENT ONLY
# =========================

@router.get("/student")
def student_dashboard(
    current_user: User = Depends(require_role("student"))
):
    return {
        "message": "Welcome to Student Dashboard!",
        "user_id": current_user.id,
        "role": current_user.role
    }


# =========================
# COMPANY ONLY
# =========================

@router.get("/company")
def company_dashboard(
    current_user: User = Depends(require_role("company"))
):
    return {
        "message": "Welcome to Company Dashboard!",
        "user_id": current_user.id,
        "role": current_user.role
    }


# =========================
# ADMIN ONLY
# =========================

@router.get("/admin")
def admin_dashboard(
    current_user: User = Depends(require_role("admin"))
):
    return {
        "message": "Welcome to Admin Dashboard!",
        "user_id": current_user.id,
        "role": current_user.role
    }

