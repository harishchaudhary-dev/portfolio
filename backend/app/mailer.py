"""Deliver contact-form messages by email over SMTP (e.g. Gmail with an app password).

Config (env vars or backend/.env):
  SMTP_USER       sending account, e.g. yourname@gmail.com
  SMTP_PASSWORD   Gmail *app password* (not your normal password)
  SMTP_HOST       default smtp.gmail.com
  SMTP_PORT       default 465 (SSL)
  CONTACT_TO      where messages go (default: the email in PROFILE)
"""
import os
import smtplib
from email.message import EmailMessage
from pathlib import Path

from .data import PROFILE


def load_env() -> None:
    f = Path(__file__).resolve().parent.parent / ".env"
    if not f.is_file():
        return
    for line in f.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if line and not line.startswith("#") and "=" in line:
            k, v = line.split("=", 1)
            os.environ.setdefault(k.strip(), v.strip().strip('"').strip("'"))


def configured() -> bool:
    return bool(os.getenv("SMTP_USER") and os.getenv("SMTP_PASSWORD"))


def send_contact(name: str, email: str, message: str) -> bool:
    if not configured():
        return False
    user = os.environ["SMTP_USER"]
    msg = EmailMessage()
    msg["Subject"] = f"Portfolio message from {name}"
    msg["From"] = user
    msg["To"] = os.getenv("CONTACT_TO", PROFILE["email"])
    msg["Reply-To"] = f"{name} <{email}>"
    msg.set_content(f"Name: {name}\nEmail: {email}\n\n{message}")
    try:
        with smtplib.SMTP_SSL(os.getenv("SMTP_HOST", "smtp.gmail.com"), int(os.getenv("SMTP_PORT", "465")), timeout=15) as s:
            s.login(user, os.environ["SMTP_PASSWORD"].replace(" ", ""))
            s.send_message(msg)
        return True
    except Exception as e:
        print(f"[contact] email failed: {e}")
        return False
