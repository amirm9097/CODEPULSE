# CODEPULSE

Competitive programming performance tracking and analytics. Track problems,
contests, goals and spaced-repetition reviews; see rating progression, topic
mastery and evidence-based insights.

## Features
- Overview dashboard: metrics, activity heatmap, rating chart, topic mastery
- Problem library with filtering, statuses, bookmarks and a details drawer
- Contests, participations and performance history
- Analytics: difficulty, topic and solve-time breakdowns with grounded insights
- Progress goals with completion tracking
- Review queue with Easy/Medium/Difficult spaced repetition
- Integrations with honest sync states (API where permitted, manual otherwise)
- Dark/light themes and full Persian RTL
- JWT auth with refresh, and a clearly labelled Demo Mode

## Screenshots
_Add captures of Overview, Problems, Analytics, Review Queue, light theme and
Persian RTL to `docs/screenshots/` and reference them here._

## Tech stack
Frontend: Next.js, TypeScript, Tailwind, Framer Motion, Lucide, Recharts.
Backend: Django, Django REST Framework, SimpleJWT, PostgreSQL, Redis, drf-spectacular.
Infra: Docker, Docker Compose.

## Architecture
Next.js UI → centralized type-safe API client (`src/lib/api`) → DRF endpoints.
Auth uses short-lived JWT access tokens with transparent refresh. API logic is
isolated from presentation; Demo Mode swaps the service layer, never the UI.

## Repository structure
See `backend/` (Django apps: accounts, problems, contests, goals, reviews,
integrations, analytics, core) and `frontend/src/lib/api` (http, auth, services,
mock). Infra at repo root.

## Prerequisites
Docker + Docker Compose, or: Python 3.12, Node 20, PostgreSQL 16, Redis 7.

## Quick start (Docker)
    cp backend/.env.example backend/.env
    cp frontend/.env.example frontend/.env
    docker compose up --build
Frontend: http://localhost:3000  ·  API docs: http://localhost:8000/api/docs/
Seed runs automatically (SEED_ON_START=true). Demo login: `demo` / `demopass123`.

## Local setup (without Docker)
Backend:
    cd backend && python -m venv .venv && source .venv/bin/activate
    pip install -r requirements.txt
    cp .env.example .env
    python manage.py migrate
    python manage.py seed
    python manage.py runserver
Frontend:
    cd frontend && npm install && cp .env.example .env && npm run dev

## Environment variables
Documented in `backend/.env.example` and `frontend/.env.example`. No secrets are
committed; generate `DJANGO_SECRET_KEY` yourself. Set `NEXT_PUBLIC_DEMO_MODE`.

## Migrations & seed
    python manage.py makemigrations
    python manage.py migrate
    python manage.py seed      # idempotent; safe to re-run

## Running tests
Backend:
    cd backend && python manage.py test
Frontend:
    cd frontend && npm test
Django checks & build:
    python manage.py check
    cd frontend && npm run build && npx tsc --noEmit && npm run lint

## API documentation
OpenAPI schema at `/api/schema/`, Swagger UI at `/api/docs/`.
Key endpoints:
    POST /api/auth/register|login|refresh|logout   GET/PATCH /api/auth/me|profile
    CRUD /api/problems /api/records /api/goals /api/reviews /api/integrations
    POST /api/reviews/{id}/rate   POST /api/integrations/{id}/sync
    GET  /api/analytics/overview|difficulty|topics|insights

## Demo mode
Set `NEXT_PUBLIC_DEMO_MODE=true` to run entirely on mock data (no backend).
With it false, the app uses the live API and falls back to clearly labelled demo
data only if the backend is unreachable. Demo data is never presented as live
platform data.

## Connecting the real backend
Set `NEXT_PUBLIC_API_URL` to the API origin and `NEXT_PUBLIC_DEMO_MODE=false`.
Register or log in; tokens are stored client-side and refreshed automatically.

## Deployment preparation
Set DEBUG=False, a strong SECRET_KEY, real ALLOWED_HOSTS and CORS origins, a
managed Postgres and Redis, run `collectstatic`, and serve the backend behind
gunicorn. Build the frontend with `npm run build`.
