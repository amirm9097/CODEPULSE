#!/usr/bin/env bash
set -e
echo "Waiting for database..."
until python -c "import socket,os,sys; s=socket.socket(); s.settimeout(2); \
sys.exit(0) if not s.connect_ex((os.getenv('POSTGRES_HOST','db'), \
int(os.getenv('POSTGRES_PORT','5432')))) else sys.exit(1)" 2>/dev/null; do
  sleep 1
done
python manage.py migrate --noinput
if [ "$SEED_ON_START" = "true" ]; then python manage.py seed; fi
exec gunicorn config.wsgi:application --bind 0.0.0.0:8000 --workers 3
