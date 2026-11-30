# Dadgad Deployment Runbook

Phase 5 (M8) ops guide for Netlify (frontend), Render (Django + Celery), PostgreSQL, and Redis/Upstash.

Architecture overview: [architecture.md](./architecture.md)

---

## Deploy order

Ship **backend first**, then frontend, so the Next.js build and runtime always point at a live API.

1. Confirm CI is green on the commit (`.github/workflows/ci.yml`).
2. Apply / verify **Postgres** and **Redis (Upstash)** are reachable from Render.
3. Deploy **Django web** service on Render (runs `release` migrate, then `startup.sh`).
4. Deploy / restart the **Celery worker** service on Render (same image or native build; `Procfile` `worker`).
5. Smoke-test API: `GET /api/task-status?q=ping` (or a known health path) and a bracket create for a test artist.
6. Deploy **Netlify** frontend with `NEXT_PUBLIC_SERVER` set to the Render HTTPS origin.
7. Smoke-test the site: search → artist → generate bracket.

Rollback: redeploy the previous Render release, then the previous Netlify deploy. Prefer reverting frontend before backend if the API contract did not change.

---

## Render (Django API + Celery)

### Services

| Service | Type | Start command | Notes |
| --- | --- | --- | --- |
| Web | Web service | `bash startup.sh` (Procfile `web`) | `collectstatic` then gunicorn `madness_backend.wsgi` |
| Worker | Background worker | `celery -A madness_backend worker --loglevel=info` | Same env as web; required for artist search |
| Release | One-off / deploy hook | `python manage.py migrate --noinput` | Procfile `release` |

Docker: root of the image is `services/django_backend` (`Dockerfile` + `startup.sh`). Native Render builds can use the same `Procfile`.

### Required environment variables

| Variable | Purpose |
| --- | --- |
| `environment` or `DJANGO_ENV` | Must be `production` |
| `DJANGO_SECRET_KEY` | Long random secret (never the Docker build placeholder) |
| `DATABASE_URL` | Postgres URL from Render Postgres (or external) |
| `UPSTASH_REDIS_URL` | Celery broker (Upstash or other Redis TLS URL) |
| `allowed_hosts` | Comma-separated hostnames only — **no `*`**. Default host: `music-march-maddness.onrender.com` |
| `apple_key_id` | Apple Music key id |
| `apple_team_id` | Apple Music team id |
| `apple_auth_key` | Contents of the `.p8` private key (or mounted secret) |
| `apple_search_url` | Catalog search URL |
| `apple_artist_details_url` | Catalog artist URL prefix |

### Recommended environment variables

| Variable | Purpose |
| --- | --- |
| `CSRF_TRUSTED_ORIGINS` | e.g. `https://dadgad.netlify.app,https://music-march-maddness.onrender.com` |
| `CORS_ALLOWED_ORIGINS` | Extra browser origins beyond the defaults in `settings/base.py` |
| `PORT` | Set by Render; gunicorn binds `0.0.0.0:$PORT` |
| `WEB_CONCURRENCY` | Gunicorn workers (default `2`) |
| `CELERY_CONCURRENCY` | Worker processes (default `2`) |
| `SECURE_SSL_REDIRECT` | Set `true` only if edge health checks are HTTPS-safe |
| `DJANGO_SETTINGS_MODULE` | Optional; default package selects production via `environment` |

### WSGI

Production entrypoint is **`madness_backend.wsgi:application`**. Do not use the legacy `apple_search.wsgi` path.

---

## Netlify (Next.js frontend)

### Build settings

| Setting | Value |
| --- | --- |
| Base directory | `services/dadgad` |
| Build command | `npm run build` (see `netlify.toml`) |
| Publish | `.next` via `@netlify/plugin-nextjs` |
| Node | 20+ |

`services/dadgad/netlify.toml` already declares the Next plugin. In the Netlify UI, set the site base directory to `services/dadgad` for monorepo deploys.

### Required environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SERVER` | Django origin, e.g. `https://music-march-maddness.onrender.com` (no trailing slash) |
| `NEXT_PUBLIC_NAME` | Optional display name (default `Dadgad`) |
| `NEXT_PUBLIC_MAINTENANCE_MODE` | Optional; any truthy value shows the maintenance page |

Redeploy the frontend after changing `NEXT_PUBLIC_*` values — they are inlined at build time.

---

## PostgreSQL (production)

| Concern | Guidance |
| --- | --- |
| Hosting | Prefer Render PostgreSQL (or equivalent managed Postgres) wired via `DATABASE_URL` |
| Migrations | Run on every deploy via Procfile `release` before traffic shifts |
| Backups | Enable **automated daily backups** (or point-in-time recovery) on the managed plan; do not rely on local Docker volumes |
| Retention | Keep at least 7 days of backups for a personal app; increase if brackets become long-lived user data |
| Restore drill | Once per major release: restore a backup into a throwaway instance and run `manage.py check` + a read-only bracket query |
| Local vs prod | Local Compose Postgres is **not** a backup of production |

Confirm in the Postgres provider dashboard that backups are **enabled** and that the last successful backup is recent before each production cutover.

---

## Redis / Upstash (production)

| Concern | Guidance |
| --- | --- |
| Role | Celery broker (`UPSTASH_REDIS_URL`); not used as primary application data store |
| Hosting | Upstash Redis (TLS URL) or Render Redis — must be reachable from both web and worker |
| Persistence | Broker durability is secondary to Postgres; prefer a plan with replication if search jobs must not drop on restart |
| Eviction | Avoid `allkeys-lru` for the Celery broker DB if the provider shares Redis with cache; use a dedicated instance/DB index |
| Backups | Upstash/Render Redis backups are optional for Dadgad today (task results also land in Postgres via `django-db`). Re-queue failed searches after an outage |
| Local vs prod | Local Compose Redis (`REDIS_URL` / `UPSTASH_REDIS_URL=redis://localhost:6379/0`) is for development only |

Before cutover: from a Render shell or one-off job, verify the worker can `ping` the broker and that a test `fetch_artist_data` task completes.

---

## Local parity checklist

```bash
cp .env.example .env   # fill Apple + DJANGO_SECRET_KEY
make docker-start      # Postgres + Redis
make django-start      # API + Celery
make dadgad-start      # Next.js :1207
```

Docker image smoke (from `services/django_backend`):

```bash
docker build -t dadgad-api .
docker run --rm -e PORT=8000 -e DJANGO_SECRET_KEY=dev \
  -e environment=production -e allowed_hosts=localhost \
  -e DATABASE_URL=postgres://... -e UPSTASH_REDIS_URL=redis://... \
  -p 8000:8000 dadgad-api
```

---

## Security notes

- Never commit `.env`, `.p8` keys, or production `DATABASE_URL` / Redis URLs.
- Production `allowed_hosts` must not include `*`.
- Rotate `DJANGO_SECRET_KEY` and Apple credentials if they may have leaked.
- CI does not deploy; it only gates merges (lint, migrate check, pytest, ESLint, Jest).
