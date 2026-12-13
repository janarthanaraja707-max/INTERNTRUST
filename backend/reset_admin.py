from app.database.connection import SessionLocal
from app.models.user import User
from app.core.security import hash_password
from getpass import getpass

db = SessionLocal()

admin = db.query(User).filter(
    User.email == "admin@interntrust.com"
).first()

if not admin:
    print("Admin account not found!")
else:
    password = getpass("Enter new admin password: ")
    confirm = getpass("Confirm new admin password: ")

    if password == confirm and len(password) >= 12:
        admin.hashed_password = hash_password(password)
        db.commit()
        print("Admin password reset successfully!")
    else:
        print("Passwords do not match or password is too short.")

db.close()