.PHONY: help build up down logs test lint clean init-db migrate ps restart rebuild logs-backend logs-frontend shell-backend shell-frontend format

help:
	@echo "Nexus Workbench - Available Commands:"
	@echo "  make build          - Build Docker images"
	@echo "  make up             - Start all services"
	@echo "  make down           - Stop all services"
	@echo "  make logs           - View service logs"
	@echo "  make test           - Run tests"
	@echo "  make lint           - Run linters"
	@echo "  make clean          - Clean up containers and volumes"
	@echo "  make init-db        - Initialize database"
	@echo "  make docs           - Generate API documentation"
	@echo "  make migrate        - Run database migrations"
	@echo "  make ps             - List running services"
	@echo "  make restart        - Restart all services"
	@echo "  make rebuild        - Rebuild Docker images with no cache"
	@echo "  make logs-backend   - View backend service logs"
	@echo "  make logs-frontend  - View frontend service logs"
	@echo "  make shell-backend  - Open a shell in the backend container"
	@echo "  make shell-frontend - Open a shell in the frontend container"
	@echo "  make format         - Format code"

build:
	docker-compose build

up:
	docker-compose up -d
	@echo "Services started. Frontend: http://localhost:3000, Backend: http://localhost:8000"

down:
	docker-compose down

logs:
	docker-compose logs -f

logs-backend:
	docker-compose logs -f backend

logs-frontend:
	docker-compose logs -f frontend

test:
	docker-compose exec backend python -m pytest tests/ -v

test-coverage:
	docker-compose exec backend python -m pytest tests/ --cov=. --cov-report=html

lint:
	docker-compose exec backend flake8 .
	cd frontend && npm run lint

format:
	docker-compose exec backend black .
	cd frontend && npm run format

shell-backend:
	docker-compose exec backend /bin/bash

shell-frontend:
	docker-compose exec frontend /bin/sh

init-db:
	docker-compose exec postgres psql -U nexus -d nexus_workbench -f /docker-entrypoint-initdb.d/init.sql

clean:
	docker-compose down -v
	find . -type d -name __pycache__ -exec rm -rf {} +
	find . -type f -name "*.pyc" -delete

docs:
	@echo "API documentation available at http://localhost:8000/docs"

migrate:
	docker-compose exec backend alembic upgrade head

ps:
	docker-compose ps

restart:
	docker-compose restart

rebuild:
	docker-compose down
	docker-compose build --no-cache
	docker-compose up -d
