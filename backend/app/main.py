import json
import os
import re
import time
from datetime import datetime, timezone
from collections import Counter

from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

from .data import FOCUS, PROFILE, SKILLS
from .admin import DATA_DIR, MESSAGES, router as admin_router
from .github import get_projects
from .mailer import load_env, send_contact

load_env()

app = FastAPI(title="AI Engineer Portfolio API", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=os.getenv("CORS_ORIGINS", "http://localhost:5173").split(","),
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---------- Content endpoints ----------
@app.get("/api/health")
def health():
    return {"status": "ok"}


@app.get("/api/profile")
def profile():
    g = get_projects()
    stats = [
        {"label": "Public repositories", "value": str(g["public_repos"]) if g["public_repos"] else "—"},
        {"label": "Featured AI projects", "value": str(len(g["projects"]))},
        {"label": "Core language", "value": "Python"},
        {"label": "Focus", "value": "RAG · Agents · Evals"},
    ]
    return {"profile": {**PROFILE, "stats": stats}, "skills": SKILLS, "focus": FOCUS}


@app.get("/api/projects")
def projects():
    return get_projects()


app.include_router(admin_router)


# ---------- Contact ----------
class ContactIn(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    email: str = Field(pattern=r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
    message: str = Field(min_length=5, max_length=2000)


_recent: dict[str, list[float]] = {}


@app.post("/api/contact", status_code=201)
def contact(body: ContactIn, request: Request):
    # light rate limit: 5 messages / 10 min per IP
    ip, now = (request.client.host if request.client else "?"), time.time()
    hits = [t for t in _recent.get(ip, []) if now - t < 600]
    if len(hits) >= 5:
        raise HTTPException(429, "Too many messages, please try again later.")
    _recent[ip] = hits + [now]

    os.makedirs(DATA_DIR, exist_ok=True)  # always keep a copy
    record = {**body.model_dump(), "at": datetime.now(timezone.utc).isoformat(timespec="seconds")}
    with open(MESSAGES, "a", encoding="utf-8") as f:
        f.write(json.dumps(record, ensure_ascii=False) + "\n")
    emailed = send_contact(body.name, body.email, body.message)
    return {"ok": True, "emailed": emailed}


# ---------- "Ask my AI" assistant ----------
class ChatIn(BaseModel):
    question: str = Field(min_length=1, max_length=500)


def _corpus() -> list[dict]:
    docs = [{"title": "About", "text": PROFILE["about"] + " " + PROFILE["tagline"]}]
    for p in get_projects()["projects"]:
        docs.append({"title": p["name"], "text": " ".join([p["summary"], p["category"], *p["stack"]])})
    for k, v in SKILLS.items():
        docs.append({"title": f"Skills: {k}", "text": ", ".join(v)})
    for f in FOCUS:
        docs.append({"title": f["title"], "text": f["text"] + " " + ", ".join(f["tags"])})
    return docs


def _tok(s: str) -> list[str]:
    return re.findall(r"[a-z0-9+#.]{2,}", s.lower())


def retrieve(question: str, k: int = 3) -> list[dict]:
    q = Counter(_tok(question))
    scored = []
    for d in _corpus():
        t = Counter(_tok(d["title"] + " " + d["text"]))
        score = sum(min(q[w], t[w]) for w in q)
        if score:
            scored.append((score, d))
    return [d for _, d in sorted(scored, key=lambda x: -x[0])[:k]]


@app.post("/api/chat")
def chat(body: ChatIn):
    """RAG over my own portfolio. Uses Claude if ANTHROPIC_API_KEY is set, else returns retrieved context."""
    ctx = retrieve(body.question)
    sources = [d["title"] for d in ctx]
    if not ctx:
        return {"answer": "I don't have that in my portfolio data. Try asking about projects, skills or experience.", "sources": [], "mode": "retrieval"}

    key = os.getenv("ANTHROPIC_API_KEY")
    if key:
        try:
            import anthropic

            client = anthropic.Anthropic(api_key=key)
            context = "\n\n".join(f"[{d['title']}]\n{d['text']}" for d in ctx)
            msg = client.messages.create(
                model=os.getenv("ANTHROPIC_MODEL", "claude-haiku-5-5"),
                max_tokens=400,
                system=f"You answer questions about {PROFILE['name']}'s portfolio using ONLY the context. Be concise; say so if the context lacks the answer.",
                messages=[{"role": "user", "content": f"Context:\n{context}\n\nQuestion: {body.question}"}],
            )
            return {"answer": msg.content[0].text, "sources": sources, "mode": "llm"}
        except Exception as e:  # fall back gracefully
            raise HTTPException(502, f"LLM error: {e}")

    answer = "\n\n".join(f"**{d['title']}** — {d['text'][:300]}" for d in ctx)
    return {"answer": answer, "sources": sources, "mode": "retrieval"}


# ---------- Serve built frontend in production ----------
DIST = os.path.join(os.path.dirname(__file__), "..", "..", "frontend", "dist")
if os.path.isdir(DIST):
    app.mount("/assets", StaticFiles(directory=os.path.join(DIST, "assets")), name="assets")

    @app.get("/{full_path:path}")
    def spa(full_path: str):
        root = os.path.realpath(DIST)
        f = os.path.realpath(os.path.join(root, full_path))
        if full_path and f.startswith(root + os.sep) and os.path.isfile(f):  # sw.js, manifest, icons
            return FileResponse(f, headers={"Cache-Control": "no-cache"} if full_path == "sw.js" else None)
        return FileResponse(os.path.join(root, "index.html"))
