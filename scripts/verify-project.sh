# Backend
cd backend && python manage.py check
python manage.py makemigrations --check --dry-run
python manage.py test
# Frontend
cd frontend && npx tsc --noEmit && npm run lint && npm test && npm run build
# Infra
docker compose config        # validates compose file
docker compose up --build
