#!/bin/bash

echo "🚀 Setting up Tic-Tac-Toe Application..."

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

# Copy environment file
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cp env.example .env
else
    echo "✅ .env file already exists"
fi

# Start Docker containers
echo "🐳 Starting Docker containers..."
docker compose up -d

# Wait for containers to be ready
echo "⏳ Waiting for containers to be ready..."
sleep 10

# Install PHP dependencies
echo "📦 Installing PHP dependencies..."
docker compose exec -T app composer install --no-interaction

# Generate application key
echo "🔑 Generating application key..."
docker compose exec -T app php artisan key:generate

# Run database migrations
echo "🗄️ Running database migrations..."
docker compose exec -T app php artisan migrate

# Install Node.js dependencies
echo "📦 Installing Node.js dependencies..."
docker compose exec -T node npm install

# Build frontend assets
echo "🔨 Building frontend assets..."
docker compose exec -T node npm run build

echo "✅ Setup complete!"
echo ""
echo "🌐 Access your application at: http://localhost:8000"
echo "📚 API documentation: http://localhost:8000/api"
echo ""
echo "🔧 Useful commands:"
echo "  - View logs: docker compose logs -f"
echo "  - Stop app: docker compose down"
echo "  - Restart app: docker compose restart"
echo "  - Run artisan commands: docker compose exec app php artisan [command]"
echo "  - Run npm commands: docker compose exec node npm [command]"
