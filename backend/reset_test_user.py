
from getpass import getpass

from app.database.connection import SessionLocal
from app.models.user import User
from app.core.security import hash_password

db = SessionLocal()

try:
    email = "teststudent01@gmail.com"
    user = db.query(User).filter(User.email == email).first()

    if not user:
        print("User not found!")
    else:
        new_password = getpass("Enter new password: ")
        user.hashed_password = hash_password(new_password)
        db.commit()
        print("Test user password reset successfully!")

finally:
    db.close()
