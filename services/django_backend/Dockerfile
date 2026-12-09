# Dadgad Django API — production image (Render / local docker run)
# Python 3.12 aligns with CI (.github/workflows/ci.yml).
FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    DJANGO_SETTINGS_MODULE=madness_backend.settings

WORKDIR /app

# Install deps first for better layer caching
COPY requirements.txt .
RUN pip install --upgrade pip \
    && pip install --no-cache-dir -r requirements.txt

COPY . .

# collectstatic needs settings importable; use throwaway env for the build
# layer only (not retained as image defaults for secrets / DB).
RUN mkdir -p static/build staticfiles \
    && DJANGO_SECRET_KEY=build-time-only-not-for-runtime \
       environment=production \
       allowed_hosts=localhost \
       DATABASE_URL=postgres://build:build@localhost:5432/build \
       UPSTASH_REDIS_URL=redis://localhost:6379/0 \
       python manage.py collectstatic --noinput \
    && chmod +x startup.sh

EXPOSE 8000

# Runtime must supply DJANGO_SECRET_KEY, DATABASE_URL, UPSTASH_REDIS_URL,
# allowed_hosts, Apple credentials, and environment=production.
# startup.sh re-runs collectstatic then serves via gunicorn.
CMD ["./startup.sh"]
