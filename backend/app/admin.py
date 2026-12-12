"""Owner-only admin API: sign in with email + password, read/delete contact-form messages.

Config (env vars or backend/.env):
  ADMIN_PASSWORD   required; if unset the admin area is disabled
  ADMIN_EMAIL      default: the email in PROFILE
  ADMIN_SECRET     optional signing key (default: derived from the password)
"""
import base64
import hashlib
import hmac
import json
import os
import time

from fastapi import APIRouter, HTTPException, Request, Response
from pydantic import BaseModel

from .data import PROFILE

router = APIRouter(prefix="/api/admin")

DATA_DIR = os.path.join(os.path.dirname(__file__), "..", "data")
MESSAGES = os.path.join(DATA_DIR, "messages.jsonl")
COOKIE, TTL = "admin_session", 12 * 3600
_attempts: dict[str, list[float]] = {}


def _password() -> str:
    return os.getenv("ADMIN_PASSWORD", "")


def _key() -> bytes:
    return (os.getenv("ADMIN_SECRET") or "portfolio:" + _password()).encode()


def _sign(payload: str) -> str:
    return hmac.new(_key(), payload.encode(), hashlib.sha256).hexdigest()


def _make_token() -> str:
    p = base64.urlsafe_b64encode(json.dumps({"exp": int(time.time()) + TTL}).encode()).decode()
    return f"{p}.{_sign(p)}"


def _valid(token: str | None) -> bool:
    try:
        p, sig = (token or "").split(".", 1)
        if not hmac.compare_digest(sig, _sign(p)):
            return False
        return json.loads(base64.urlsafe_b64decode(p))["exp"] > time.time()
    except Exception:
        return False


def require_admin(request: Request) -> None:
    if not _password() or not _valid(request.cookies.get(COOKIE)):
        raise HTTPException(401, "Not signed in")


def _nostore(response: Response) -> None:
    response.headers["Cache-Control"] = "no-store"


class LoginIn(BaseModel):
    email: str
    password: str


@router.post("/login")
def login(body: LoginIn, request: Request, response: Response):
    _nostore(response)
    if not _password():
        raise HTTPException(503, "Admin is not configured (set ADMIN_PASSWORD on the server).")
    ip, now = (request.client.host if request.client else "?"), time.time()
    hits = [t for t in _attempts.get(ip, []) if now - t < 600]
    if len(hits) >= 5:
        raise HTTPException(429, "Too many attempts. Try again in a few minutes.")
    want = os.getenv("ADMIN_EMAIL", PROFILE["email"]).strip().lower()
    ok_email = hmac.compare_digest(body.email.strip().lower(), want)
    ok_pass = hmac.compare_digest(body.password, _password())
    if not (ok_email and ok_pass):
        _attempts[ip] = hits + [now]
        raise HTTPException(401, "Incorrect email or password.")
    _attempts.pop(ip, None)
    secure = request.url.scheme == "https" or request.headers.get("x-forwarded-proto") == "https"
    response.set_cookie(COOKIE, _make_token(), httponly=True, samesite="lax", secure=secure, max_age=TTL, path="/")
    return {"ok": True}


@router.post("/logout")
def logout(response: Response):
    _nostore(response)
    response.delete_cookie(COOKIE, path="/")
    return {"ok": True}


@router.get("/me")
def me(request: Request, response: Response):
    _nostore(response)
    require_admin(request)
    return {"ok": True}


def _read() -> list[dict]:
    if not os.path.isfile(MESSAGES):
        return []
    out = []
    with open(MESSAGES, encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if not line:
                continue
            try:
                m = json.loads(line)
            except ValueError:
                continue
            m["id"] = hashlib.sha1(line.encode()).hexdigest()[:12]
            out.append(m)
    return out[::-1]  # newest first


@router.get("/messages")
def messages(request: Request, response: Response):
    _nostore(response)
    require_admin(request)
    return _read()


@router.delete("/messages/{mid}")
def delete_message(mid: str, request: Request, response: Response):
    _nostore(response)
    require_admin(request)
    if not os.path.isfile(MESSAGES):
        raise HTTPException(404, "Not found")
    with open(MESSAGES, encoding="utf-8") as f:
        lines = [l for l in f.read().splitlines() if l.strip()]
    keep = [l for l in lines if hashlib.sha1(l.strip().encode()).hexdigest()[:12] != mid]
    if len(keep) == len(lines):
        raise HTTPException(404, "Not found")
    with open(MESSAGES, "w", encoding="utf-8") as f:
        f.write("\n".join(keep) + ("\n" if keep else ""))
    return {"ok": True}
