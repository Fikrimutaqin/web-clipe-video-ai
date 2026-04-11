.PHONY: dev stop build migrate worker test shell clean run-local stop-local

dev:
	docker-compose up --build

stop:
	docker-compose down

build:
	docker-compose build

migrate:
	docker-compose exec api alembic upgrade head

worker:
	docker-compose logs -f worker

test:
	docker-compose exec api pytest

shell:
	docker-compose exec api ipython

clean:
	docker-compose down -v
	find . -type d -name "__pycache__" -exec rm -rf {} +
	find . -type d -name ".next" -exec rm -rf {} +

run-local:
	@echo "Starting PostgreSQL and Redis..."
	-brew services start postgresql@15
	-brew services start redis
	@echo "Starting Minio..."
	-nohup minio server ./minio_data --console-address ":9001" > minio.log 2>&1 &
	@echo "Starting Backend API..."
	cd backend && source venv/bin/activate && nohup uvicorn app.main:app --host 0.0.0.0 --port 8000 > api.log 2>&1 &
	@echo "Starting Frontend..."
	cd frontend && npm run dev

stop-local:
	@echo "Stopping Frontend (port 3000)..."
	-lsof -t -i :3000 | xargs kill -9
	@echo "Stopping Backend API (port 8000)..."
	-lsof -t -i :8000 | xargs kill -9
	@echo "Stopping Minio..."
	-pkill minio
	@echo "Stopping Redis..."
	-brew services stop redis
	@echo "Stopping PostgreSQL..."
	-brew services stop postgresql@15
	@echo "All local services stopped."
