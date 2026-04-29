from fastapi import APIRouter
from fastapi import Header
from app.auth import decode_token

from app.models.user_model import (
    UserSignup,
    UserLogin
)
from app.auth import (
    hash_password,
    verify_password,
    create_access_token
)
from app.db.connection import SessionLocal
from app.db.models import User


router = APIRouter()


@router.post("/signup")
async def signup(request: UserSignup):
    db = SessionLocal()

    try:
        existing_user = (
            db.query(User)
            .filter(User.email == request.email)
            .first()
        )

        if existing_user:
            return {
                "error": "Email already registered"
            }

        user = User(
            name=request.name,
            email=request.email,
            password_hash=hash_password(
                request.password
            )
        )

        db.add(user)
        db.commit()
        db.refresh(user)

        token = create_access_token(
            {
                "user_id": user.id,
                "email": user.email
            }
        )

        return {
            "message": "Signup successful",
            "token": token,
            "user": {
                "id": user.id,
                "name": user.name,
                "email": user.email
            }
        }

    finally:
        db.close()


@router.post("/login")
async def login(request: UserLogin):
    db = SessionLocal()

    try:
        user = (
            db.query(User)
            .filter(User.email == request.email)
            .first()
        )

        if not user:
            return {
                "error": "Invalid credentials"
            }

        if not verify_password(
            request.password,
            user.password_hash
        ):
            return {
                "error": "Invalid credentials"
            }

        token = create_access_token(
            {
                "user_id": user.id,
                "email": user.email
            }
        )

        return {
            "message": "Login successful",
            "token": token,
            "user": {
                "id": user.id,
                "name": user.name,
                "email": user.email
            }
        }

    finally:
        db.close()

@router.get("/me")
async def get_me(
    authorization: str = Header(
        default=None,
        alias="Authorization"
    )
):
    if not authorization:
        return {
            "error": "Token missing"
        }

    token = authorization.replace(
        "Bearer ",
        ""
    )

    payload = decode_token(token)

    if not payload:
        return {
            "error": "Invalid token"
        }

    db = SessionLocal()

    try:
        user = (
            db.query(User)
            .filter(
                User.id == payload["user_id"]
            )
            .first()
        )

        if not user:
            return {
                "error": "User not found"
            }

        return {
            "id": user.id,
            "name": user.name,
            "email": user.email
        }

    finally:
        db.close()