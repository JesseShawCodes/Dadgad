"""Production settings."""

from django.core.exceptions import ImproperlyConfigured

import dj_database_url

from .base import *  # noqa: F401, F403


def parse_allowed_hosts(raw: str) -> list[str]:
    """Parse comma-separated hosts; wildcards (`*`) are never allowed."""
    hosts = [
        h.strip()
        for h in raw.split(",")
        if h.strip() and h.strip() != "*"
    ]
    if not hosts:
        raise ImproperlyConfigured(
            "allowed_hosts must list at least one hostname in production "
            "(wildcards are not allowed)."
        )
    return hosts


DEBUG = False

ALLOWED_HOSTS = parse_allowed_hosts(
    os.environ.get(  # noqa: F405
        "allowed_hosts",
        "music-march-maddness.onrender.com",
    )
)

_raw_csrf = os.environ.get("CSRF_TRUSTED_ORIGINS", "")  # noqa: F405
CSRF_TRUSTED_ORIGINS = [
    o.strip() for o in _raw_csrf.split(",") if o.strip()
]

_cors_extra = os.environ.get("CORS_ALLOWED_ORIGINS", "")  # noqa: F405
if _cors_extra:
    CORS_ALLOWED_ORIGINS = list(CORS_ALLOWED_ORIGINS) + [  # noqa: F405
        o.strip() for o in _cors_extra.split(",") if o.strip()
    ]

DATABASES = {
    "default": dj_database_url.config(
        default=os.environ.get("DATABASE_URL"),  # noqa: F405
        conn_max_age=600,
        conn_health_checks=True,
    )
}

CELERY_TASK_ALWAYS_EAGER = False
CELERY_TASK_EAGER_PROPAGATES = True

SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")
SESSION_COOKIE_SECURE = True
CSRF_COOKIE_SECURE = True
# Off by default so platform HTTP health checks are not redirected.
# Enable via SECURE_SSL_REDIRECT=true when the edge always presents HTTPS.
SECURE_SSL_REDIRECT = os.environ.get(  # noqa: F405
    "SECURE_SSL_REDIRECT", "false"
).lower() in ("1", "true", "yes")
