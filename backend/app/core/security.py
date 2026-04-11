import os
import base64
from datetime import datetime, timedelta
from typing import Any, Union, Optional
from jose import jwt
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from app.core.config import settings

# AES-256-GCM Settings
# The key must be 32 bytes (256 bits)
def get_encryption_key() -> bytes:
    try:
        return base64.urlsafe_b64decode(settings.ENCRYPTION_KEY)
    except Exception:
        # Fallback for dev if key is not correctly formatted, 
        # but in production, this must be a valid 32-byte b64 encoded key
        return b"12345678901234567890123456789012"

def encrypt_token(token: str) -> str:
    """Encrypt a sensitive string using AES-256-GCM."""
    key = get_encryption_key()
    aesgcm = AESGCM(key)
    nonce = os.urandom(12)
    ciphertext = aesgcm.encrypt(nonce, token.encode(), None)
    # Combine nonce + ciphertext and base64 encode
    return base64.b64encode(nonce + ciphertext).decode('utf-8')

def decrypt_token(encrypted_token: str) -> str:
    """Decrypt a string using AES-256-GCM."""
    key = get_encryption_key()
    aesgcm = AESGCM(key)
    data = base64.b64decode(encrypted_token)
    nonce = data[:12]
    ciphertext = data[12:]
    decrypted_data = aesgcm.decrypt(nonce, ciphertext, None)
    return decrypted_data.decode('utf-8')

# --- JWT Utilities ---

def create_access_token(subject: Union[str, Any], expires_delta: Optional[timedelta] = None) -> str:
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    
    to_encode = {"exp": expire, "sub": str(subject), "type": "access"}
    encoded_jwt = jwt.encode(to_encode, settings.SECRET_KEY, algorithm=settings.ALGORITHM)
    return encoded_jwt

def create_refresh_token(subject: Union[str, Any], expires_delta: Optional[timedelta] = None) -> str:
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=settings.REFRESH_TOKEN_EXPIRE_MINUTES)
    
    to_encode = {"exp": expire, "sub": str(subject), "type": "refresh"}
    encoded_jwt = jwt.encode(to_encode, settings.SECRET_KEY, algorithm=settings.ALGORITHM)
    return encoded_jwt

def verify_token(token: str) -> Optional[str]:
    """Verify a JWT token and return the subject (user_id)."""
    try:
        decoded_token = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
        return decoded_token["sub"]
    except jwt.JWTError:
        return None
