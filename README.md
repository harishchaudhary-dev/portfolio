# AI Engineer Portfolio

FastAPI backend + React (Vite) + Tailwind CSS v4 frontend.

## Run (dev)
```powershell
# terminal 1
cd backend; .\.venv\Scripts\activate; uvicorn app.main:app --reload
# terminal 2
cd frontend; npm run dev      # http://localhost:5173 (proxies /api to :8000)
```

## Run (single server)
`cd frontend; npm run build`, then run uvicorn — FastAPI serves `frontend/dist` at http://localhost:8000.

## Customize
Edit `backend/app/data.py` (name, email, links, projects, skills, experience). Replace the placeholder email/GitHub URLs and the metrics with your real ones.

## "Ask my portfolio" AI
`POST /api/chat` does retrieval over your own data. Set `ANTHROPIC_API_KEY` to have Claude write grounded answers; without it, it returns the retrieved passages.
