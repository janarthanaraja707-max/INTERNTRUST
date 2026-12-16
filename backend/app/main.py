
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# =========================
# DATABASE CONFIGURATION
# =========================

from app.database.connection import Base, engine

# Import all models so SQLAlchemy registers them
from app.models.user import User
from app.models.student_profile import StudentProfile
from app.models.company import Company
from app.models.internship import Internship
from app.models.application import Application
from app.models.saved_internship import SavedInternship
from app.models.review import Review
from app.models.report import Report
from app.models.verification_log import VerificationLog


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
    allow_origins=[
        "http://localhost:5173",
        "https://interntrust-eosin.vercel.app"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# =========================
# DATABASE INITIALIZATION
# =========================

@app.on_event("startup")
def initialize_database():
    try:
        Base.metadata.create_all(bind=engine)
        print("Database tables created successfully!")
        print(f"Database connected: {engine.dialect.name}")

    except Exception as error:
        print(f"Database initialization failed: {error}")
        raise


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
        "status": "Running",
        "database": engine.dialect.name
    }


# =========================
# HEALTH CHECK
# =========================

@app.get("/health")
def health_check():
    from sqlalchemy import text

    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))

        return {
            "status": "healthy",
            "database": "connected",
            "database_type": engine.dialect.name
        }

    except Exception as error:
        return {
            "status": "unhealthy",
            "database": "disconnected",
            "error": str(error)
        }
