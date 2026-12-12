"""Pull repository data live from the GitHub API and merge it with the curation in data.py.

Cached in memory (1 hour). If GitHub is unreachable or rate limited, falls back to the curated list
with the plain repo URLs, so the site never breaks. Set GITHUB_TOKEN to lift the 60 req/hour limit.
"""
import json
import os
import threading
import time
import urllib.request

from .data import GITHUB_USER, PROJECT_META

TTL = 3600
_lock = threading.Lock()
_cache: dict = {"at": 0.0, "repos": None}


def _fetch_repos() -> list[dict]:
    headers = {"Accept": "application/vnd.github+json", "User-Agent": "portfolio-site"}
    token = os.getenv("GITHUB_TOKEN")
    if token:
        headers["Authorization"] = f"Bearer {token}"
    repos: list[dict] = []
    for page in (1, 2, 3):
        url = f"https://api.github.com/users/{GITHUB_USER}/repos?per_page=100&sort=pushed&page={page}"
        with urllib.request.urlopen(urllib.request.Request(url, headers=headers), timeout=6) as r:
            batch = json.load(r)
        repos += batch
        if len(batch) < 100:
            break
    return repos


def get_repos() -> list[dict] | None:
    """Live repos, or None if GitHub can't be reached and nothing is cached."""
    with _lock:
        if _cache["repos"] is not None and time.time() - _cache["at"] < TTL:
            return _cache["repos"]
        try:
            _cache["repos"], _cache["at"] = _fetch_repos(), time.time()
        except Exception:
            # keep serving stale data if we have it; back off for 5 minutes either way
            _cache["at"] = time.time() - TTL + 300
        return _cache["repos"]


def get_projects() -> dict:
    repos = get_repos()
    live = {r["name"]: r for r in repos} if repos else {}
    projects = []
    for name, meta in PROJECT_META.items():
        r = live.get(name, {})
        projects.append(
            {
                "id": name,
                "name": meta["name"],
                "category": meta["category"],
                "summary": meta["summary"],
                "stack": meta["stack"],
                "featured": meta.get("featured", False),
                "github": r.get("html_url") or f"https://github.com/{GITHUB_USER}/{name}",
                "demo": r.get("homepage") or None,
                "language": r.get("language"),
                "stars": r.get("stargazers_count", 0),
                "updated": (r.get("pushed_at") or "")[:10] or None,
            }
        )
    return {
        "projects": projects,
        "public_repos": len(repos) if repos else None,
        "source": "github" if repos else "fallback",
    }
