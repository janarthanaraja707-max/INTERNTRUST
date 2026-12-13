
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# =========================
# API ROUTERS
# =========================

from app.api.auth import router as auth_router
from app.api.roles import router as roles_router
from app.api.student_profiles import router as student_profile_router
from app.api.company_profiles import router as company_profile_router
from app.api.internships import router as internship_router
from app.api.public_internships import router as public_internships_router
from app.api.admin import router as admin_router
from app.api.applications import router as applications_router


# =========================
# FASTAPI APPLICATION
# =========================

app = FastAPI(
    title="InternTrust API",
    description="Internship Discovery and Verification Platform",
    version="1.0.0"
)


# =========================
# CORS CONFIGURATION
# =========================

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# =========================
# REGISTER API ROUTERS
# =========================

app.include_router(auth_router)
app.include_router(roles_router)
app.include_router(student_profile_router)
app.include_router(company_profile_router)
app.include_router(internship_router)
app.include_router(public_internships_router)
app.include_router(admin_router)
app.include_router(applications_router)


# =========================
# HOME ROUTE
# =========================

@app.get("/")
def home():
    return {
        "message": "Welcome to InternTrust API!",
        "status": "Running"
    }


# =========================
# HEALTH CHECK
# =========================

@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }
