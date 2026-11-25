from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException, status, Response, Cookie
from sqlalchemy.orm import Session

from app.crud import refresh_token as rt_crud
from app.crud import user as user_crud
from app.database import get_db
from app.models.user import User
from app.schemas.auth import LoginRequest, TokenResponse
from app.schemas.user import UserCreate, UserRead
from app.security.dependencies import get_current_user
from app.security.password import verify_password
from app.security.tokens import (
    create_access_token,
    create_refresh_token,
    hash_refresh_token,
)

router = APIRouter(prefix="/auth", tags=["auth"])


def _set_refresh_cookie(response: Response, raw_refresh: str):
    response.set_cookie(
        key="refresh_token",
        value=raw_refresh,
        httponly=True,
        secure=False,
        samesite="lax",
        max_age=7 * 24 * 60 * 60,
        path="/auth",
    )

def _issue_tokens(db: Session, user: User, response: Response) -> TokenResponse:
    access = create_access_token(user.id, user.role.value)
    raw_refresh, expires_at = create_refresh_token()
    rt_crud.create(db, user.id, hash_refresh_token(raw_refresh), expires_at)
    _set_refresh_cookie(response, raw_refresh)

    return TokenResponse(access_token=access)


@router.post("/register", response_model=TokenResponse, status_code=status.HTTP_201_CREATED)
def register(data: UserCreate, response: Response, db: Session = Depends(get_db)):
    if user_crud.get_user_by_email(db, data.email):
        raise HTTPException(status_code=409)
    user = user_crud.create_user(db, data)
    return _issue_tokens(db, user, response)


@router.post("/login", response_model=TokenResponse)
def login(data: LoginRequest, response: Response, db: Session = Depends(get_db)):
    user = user_crud.get_user_by_email(db, data.email)
    if user is None or not verify_password(data.password, user.password_hash):
        raise HTTPException(status_code=401, detail="неправильный email или пароль")
    return _issue_tokens(db, user, response)


@router.post("/refresh", response_model=TokenResponse)
def refresh(response: Response, db: Session = Depends(get_db), refresh_token: str | None = Cookie(None)):
    if not refresh_token:
        raise HTTPException(status_code=401)
        
    token_hash = hash_refresh_token(refresh_token)
    rt = rt_crud.get_by_hash(db, token_hash)

    if rt is None or rt.expires_at < datetime.now(timezone.utc):
        raise HTTPException(status_code=401)

    user = user_crud.get_user(db, rt.user_id)
    if user is None:
        raise HTTPException(status_code=401, detail="пользователь не найден")

    rt_crud.revoke(db, rt)
    return _issue_tokens(db, user, response)


@router.post("/logout", status_code=status.HTTP_204_NO_CONTENT)
def logout(response: Response, db: Session = Depends(get_db), refresh_token: str | None = Cookie(None)):
    if refresh_token:
        token_hash = hash_refresh_token(refresh_token)
        rt = rt_crud.get_by_hash(db, token_hash)
        
        if rt and not rt.revoked:
            rt_crud.revoke(db, rt)
            
    response.delete_cookie("refresh_token", path="/auth")

@router.get("/me", response_model=UserRead)
def me(current_user: User = Depends(get_current_user)):
    return current_user