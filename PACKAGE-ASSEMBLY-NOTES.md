# Package assembly notes

This ZIP combines the frontend source document with the companion Phases 6–8 backend/API implementation document from the saved project files.

## Contents
- 97 files extracted from the two code documents.
- Backend Django project, API modules, seed command, tests, requirements, Dockerfiles and Compose configuration.
- Next.js frontend routes, UI components, API/auth client, tests and configuration.
- Root, backend and frontend environment examples; README and verification/run command scripts.
- Both original HTML source documents under `source-document/`.

## Small assembly additions
- Added the standard `backend/manage.py` launcher because it appears in the repository tree but has no code block in the source document.
- Added empty Python package marker files (`__init__.py`) for the Django modules and management command directories.
- Added `@import "./shell.css";` at the top of `frontend/src/app/globals.css`, as explicitly required by the source document integration note.
- The three frontend test headings with padded `tests` text were placed in `__tests__` folders, consistent with the source document manifest.

## Known source limitations to be aware of
- The source documents state that no build or test run had been performed. This packaging step does not claim the app is runtime-verified.
- The frontend Dockerfile uses `npm ci`, but no `package-lock.json` is included in the supplied source. Generate a lockfile with `npm install` before using that Docker build, or adjust the Dockerfile deliberately.
- The backend entrypoint runs `migrate` but does not run `makemigrations`; the source notes say migrations are generated on first run. Run `python manage.py makemigrations` for the listed apps before starting the stack if no migrations exist.
- The Codeforces sync implementation is described in the source as a stub; do not interpret it as a completed live integration.
- Environment files are examples for local development. Replace the sample database password and Django secret before any shared or deployed environment.

## Static checks performed while packaging
- ZIP archive integrity check: passed.
- JSON parse of `frontend/package.json`: passed.
- Python syntax compilation: see `PACKAGE-CHECKS.txt` in this folder.
- No npm install, Django test suite, TypeScript typecheck, Next.js build or Docker image build is claimed.

## Extracted project files
- `.env.example`
- `README.md`
- `backend/.env.example`
- `backend/Dockerfile`
- `backend/apps/__init__.py`
- `backend/apps/accounts/__init__.py`
- `backend/apps/accounts/models.py`
- `backend/apps/accounts/serializers.py`
- `backend/apps/accounts/tests.py`
- `backend/apps/accounts/urls.py`
- `backend/apps/accounts/views.py`
- `backend/apps/analytics/__init__.py`
- `backend/apps/analytics/urls.py`
- `backend/apps/analytics/views.py`
- `backend/apps/contests/__init__.py`
- `backend/apps/contests/models.py`
- `backend/apps/contests/serializers.py`
- `backend/apps/contests/urls.py`
- `backend/apps/contests/views.py`
- `backend/apps/core/__init__.py`
- `backend/apps/core/management/__init__.py`
- `backend/apps/core/management/commands/__init__.py`
- `backend/apps/core/management/commands/seed.py`
- `backend/apps/core/mixins.py`
- `backend/apps/goals/__init__.py`
- `backend/apps/goals/models.py`
- `backend/apps/goals/serializers.py`
- `backend/apps/goals/tests.py`
- `backend/apps/goals/urls.py`
- `backend/apps/goals/views.py`
- `backend/apps/integrations/__init__.py`
- `backend/apps/integrations/models.py`
- `backend/apps/integrations/urls.py`
- `backend/apps/integrations/views.py`
- `backend/apps/problems/__init__.py`
- `backend/apps/problems/models.py`
- `backend/apps/problems/serializers.py`
- `backend/apps/problems/tests.py`
- `backend/apps/problems/urls.py`
- `backend/apps/problems/views.py`
- `backend/apps/reviews/__init__.py`
- `backend/apps/reviews/models.py`
- `backend/apps/reviews/serializers.py`
- `backend/apps/reviews/tests.py`
- `backend/apps/reviews/urls.py`
- `backend/apps/reviews/views.py`
- `backend/config/__init__.py`
- `backend/config/settings.py`
- `backend/config/urls.py`
- `backend/config/wsgi.py`
- `backend/entrypoint.sh`
- `backend/manage.py`
- `backend/requirements.txt`
- `docker-compose.yml`
- `docs/REPOSITORY-STRUCTURE.txt`
- `frontend/.env.example`
- `frontend/Dockerfile`
- `frontend/jest.config.ts`
- `frontend/jest.setup.ts`
- `frontend/next.config.mjs`
- `frontend/package.json`
- `frontend/postcss.config.mjs`
- `frontend/src/app/(dashboard)/analytics/page.tsx`
- `frontend/src/app/(dashboard)/contests/page.tsx`
- `frontend/src/app/(dashboard)/documentation/page.tsx`
- `frontend/src/app/(dashboard)/goals/page.tsx`
- `frontend/src/app/(dashboard)/help/page.tsx`
- `frontend/src/app/(dashboard)/integrations/page.tsx`
- `frontend/src/app/(dashboard)/layout.tsx`
- `frontend/src/app/(dashboard)/overview/page.tsx`
- `frontend/src/app/(dashboard)/problems/page.tsx`
- `frontend/src/app/(dashboard)/review/page.tsx`
- `frontend/src/app/(dashboard)/settings/page.tsx`
- `frontend/src/app/globals.css`
- `frontend/src/app/layout.tsx`
- `frontend/src/app/login/page.tsx`
- `frontend/src/app/page.tsx`
- `frontend/src/app/providers.tsx`
- `frontend/src/app/register/page.tsx`
- `frontend/src/app/shell.css`
- `frontend/src/components/CommandPalette.tsx`
- `frontend/src/components/ProtectedRoute.tsx`
- `frontend/src/components/QuickAddDialog.tsx`
- `frontend/src/components/__tests__/ProtectedRoute.test.tsx`
- `frontend/src/components/__tests__/QuickAddDialog.test.tsx`
- `frontend/src/components/charts/ActivityHeatmap.tsx`
- `frontend/src/components/charts/RatingChart.tsx`
- `frontend/src/components/layout/AppShell.tsx`
- `frontend/src/components/layout/Sidebar.tsx`
- `frontend/src/components/layout/Topbar.tsx`
- `frontend/src/components/ui/Primitives.tsx`
- `frontend/src/components/ui/ToastHost.tsx`
- `frontend/src/hooks/__tests__/useApiResource.test.tsx`
- `frontend/src/hooks/useApiResource.ts`
- `frontend/src/lib/__tests__/format.test.ts`
- `frontend/src/lib/api/__tests__/client.test.ts`
- `frontend/src/lib/api/auth.ts`
- `frontend/src/lib/api/http.ts`
- `frontend/src/lib/api/index.ts`
- `frontend/src/lib/api/mock/demoData.ts`
- `frontend/src/lib/api/services.ts`
- `frontend/src/lib/api/types.ts`
- `frontend/src/lib/auth/useAuth.tsx`
- `frontend/src/lib/config.ts`
- `frontend/src/lib/format.ts`
- `frontend/src/lib/i18n.ts`
- `frontend/tailwind.config.ts`
- `frontend/tsconfig.json`
- `scripts/run-project.sh`
- `scripts/verify-project.sh`

## Local frontend `@/` imports
- All checked aliases resolved to extracted files.
