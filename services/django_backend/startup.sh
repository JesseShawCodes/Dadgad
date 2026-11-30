#!/usr/bin/env bash
# Container / Render entrypoint: collect static assets, then serve with gunicorn.
set -euo pipefail

cd "$(dirname "$0")"

export DJANGO_SETTINGS_MODULE="${DJANGO_SETTINGS_MODULE:-madness_backend.settings}"

python manage.py collectstatic --noinput
exec gunicorn \
  --bind "0.0.0.0:${PORT:-8000}" \
  --workers "${WEB_CONCURRENCY:-2}" \
  madness_backend.wsgi:application
