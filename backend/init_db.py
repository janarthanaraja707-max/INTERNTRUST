from app.database.connection import Base, engine

from app.models.user import User
from app.models.student_profile import StudentProfile
from app.models.company import Company
from app.models.internship import Internship
from app.models.application import Application
from app.models.saved_internship import SavedInternship
from app.models.review import Review
from app.models.report import Report
from app.models.verification_log import VerificationLog
Base.metadata.create_all(bind=engine)

print("Database tables created successfully!")