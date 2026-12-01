.PHONY: start migrate migrate-dry-run setup update-requirements install

PYTHON=.venv/bin/python

setup: install migrate start

install:
	python3 -m venv .venv
	$(PYTHON) -m pip install --upgrade pip
	$(PYTHON) -m pip install -r requirements.txt

start: app-start

app-start:
	# Start Django and Celeryw
	$(MAKE) django-start &
	$(MAKE) celery

app-stop:
	@echo "Stopping Django development server..."
	-pkill -f "python manage.py runserver" || true
	@echo "Stopping Celery worker..."
	-pkill -f "celery -A madness_backend worker" || true

django-start:
	$(PYTHON) manage.py runserver

django-shell:
	$(PYTHON) manage.py shell -i ipython

python-start:
	$(PYTHON)

migrate:
	$(PYTHON) manage.py migrate

# Show model → migration changes without writing files (same check CI uses).
migrate-dry-run:
	$(PYTHON) manage.py makemigrations --dry-run --check --verbosity 3

celery:
	.venv/bin/celery -A madness_backend worker -l info

test:
	$(PYTHON) manage.py test

pytest:
	DJANGO_SETTINGS_MODULE=madness_backend.settings.test \
		$(PYTHON) -m pytest

test-coverage:
	DJANGO_SETTINGS_MODULE=madness_backend.settings.test \
		$(PYTHON) -m pytest --cov=brackets --cov=apple_search \
		--cov-report=term-missing --cov-fail-under=95

# Legacy coverage via manage.py test
test-coverage-django:
	coverage run manage.py test --keepdb
	coverage report

update-requirements:
	$(PYTHON) -m pip install --upgrade -r requirements.txt

# Ruff Lint
ruff-check:
	$(PYTHON) -m ruff check .

ruff-check-fix:
	$(PYTHON) -m ruff check --fix .

# venv
venv-create:
	python3 -m venv .venv

venv-activate:
	source .venv/bin/activate

venv-deactivate:
	deactivate
