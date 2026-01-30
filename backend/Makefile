.PHONY: all build run test clean dev docker-up docker-down

# Variables
BINARY_NAME=fitness-api
MAIN_PATH=./cmd/api

# Default target
all: build

# Build the application
build:
	@echo "Building..."
	go build -o bin/$(BINARY_NAME) $(MAIN_PATH)

# Run the application
run: build
	@echo "Running..."
	./bin/$(BINARY_NAME)

# Development mode with auto-reload (requires air)
dev:
	@echo "Running in development mode..."
	air

# Run tests
test:
	@echo "Running tests..."
	go test -v ./...

# Clean build artifacts
clean:
	@echo "Cleaning..."
	rm -rf bin/
	go clean

# Download dependencies
deps:
	@echo "Downloading dependencies..."
	go mod download
	go mod tidy

# Format code
fmt:
	@echo "Formatting code..."
	go fmt ./...

# Lint code (requires golangci-lint)
lint:
	@echo "Linting code..."
	golangci-lint run

# Docker commands
docker-build:
	docker build -t fitness-api .

docker-run:
	docker run -p 8080:8080 fitness-api

docker-up:
	docker-compose up -d

docker-down:
	docker-compose down

# Database migrations (if needed)
migrate-up:
	@echo "Running migrations..."
	go run cmd/migrate/main.go up

migrate-down:
	@echo "Rolling back migrations..."
	go run cmd/migrate/main.go down

# Generate Swagger docs (if using swag)
swagger:
	swag init -g cmd/api/main.go -o docs
