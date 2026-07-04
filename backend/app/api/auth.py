"""Router autentikasi."""
from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import create_access_token, verify_password
from app.deps import get_current_user
from app.models import ActivityLog, User
from app.schemas import LoginRequest, LoginResponse, UserOut

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/login", response_model=LoginResponse)
def login(payload: LoginRequest, db: Session = Depends(get_db)):
    user = (
        db.query(User)
        .filter((User.username == payload.username) | (User.email == payload.username))
        .first()
    )
    if not user or not verify_password(payload.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Username atau password salah.")
    if not user.active:
        raise HTTPException(status_code=403, detail="Akun dinonaktifkan.")

    user.last_login = datetime.now(timezone.utc)
    db.add(ActivityLog(user_id=user.id, action="login", description="Masuk ke sistem", icon="bi-box-arrow-in-right"))
    db.commit()

    token = create_access_token(user.username, {"role": user.role})
    return LoginResponse(token=token, user=UserOut.model_validate(user))


@router.get("/me", response_model=UserOut)
def me(current: User = Depends(get_current_user)):
    return UserOut.model_validate(current)
