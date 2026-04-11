from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from pydantic import BaseModel
from app.core.database import get_db
from app.core.security import create_access_token, create_refresh_token
from app.models.user import User
from app.services.auth import verify_google_id_token

router = APIRouter()

class GoogleAuthRequest(BaseModel):
    id_token: str

@router.post("/google")
async def google_auth(
    auth_req: GoogleAuthRequest,
    db: AsyncSession = Depends(get_db)
):
    # 1. Verify Google Token
    google_user = verify_google_id_token(auth_req.id_token)
    
    # 2. Find or Create User
    result = await db.execute(
        select(User).where(User.email == google_user["email"])
    )
    user = result.scalar_one_or_none()
    
    if not user:
        # Create new user
        user = User(
            email=google_user["email"],
            name=google_user["name"],
            avatar_url=google_user["picture"],
            google_id=google_user["google_id"],
            plan_id=None # Default plan (to be set in DB)
        )
        db.add(user)
        # We must commit and refresh to get the user ID
        await db.commit()
        await db.refresh(user)
    else:
        # Update existing user info if changed
        user.name = google_user["name"]
        user.avatar_url = google_user["picture"]
        user.google_id = google_user["google_id"]
        await db.commit()

    # 3. Generate Backend Tokens
    access_token = create_access_token(subject=user.id)
    refresh_token = create_refresh_token(subject=user.id)
    
    return {
        "access_token": access_token,
        "refresh_token": refresh_token,
        "user": {
            "id": str(user.id),
            "email": user.email,
            "name": user.name,
            "avatar_url": user.avatar_url,
            "plan": "free" # Placeholder until subscription logic is in
        }
    }

@router.get("/me")
async def get_me(user: User = Depends(get_db)):
    # This is handled by dependencies usually, but for direct testing:
    return user.to_dict()
