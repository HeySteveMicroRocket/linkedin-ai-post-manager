#!/bin/bash
# Docker Development Helper Script
# Usage: ./scripts/docker-dev.sh [command]

set -e

COMPOSE_FILE="docker-compose.dev.yml"
PROJECT_NAME="linkedin-ai-post-manager"

case "$1" in
    start)
        echo "🚀 Starting development environment..."
        docker-compose -f $COMPOSE_FILE -p $PROJECT_NAME up -d
        echo "✅ Development environment started!"
        echo ""
        echo "   App:         http://localhost:3001"
        echo "   Health Check: http://localhost:3001/api/health"
        echo "   Database:    localhost:5434"
        echo "   Redis:       localhost:6381"
        echo ""
        echo "   Admin tools (use 'admin' command):"
        echo "   Adminer:     http://localhost:8082"
        echo "   Redis UI:    http://localhost:8083"
        ;;
    
    stop)
        echo "🛑 Stopping development environment..."
        docker-compose -f $COMPOSE_FILE -p $PROJECT_NAME down
        echo "✅ Development environment stopped!"
        ;;
    
    restart)
        echo "🔄 Restarting development environment..."
        docker-compose -f $COMPOSE_FILE -p $PROJECT_NAME restart
        echo "✅ Development environment restarted!"
        ;;
    
    logs)
        docker-compose -f $COMPOSE_FILE -p $PROJECT_NAME logs -f ${2:-}
        ;;
    
    build)
        echo "🔨 Building development images..."
        docker-compose -f $COMPOSE_FILE -p $PROJECT_NAME build
        echo "✅ Images built!"
        ;;
    
    shell)
        echo "🐚 Opening shell in app container..."
        docker-compose -f $COMPOSE_FILE -p $PROJECT_NAME exec app /bin/sh
        ;;
    
    db-shell)
        echo "🐚 Opening PostgreSQL shell..."
        docker-compose -f $COMPOSE_FILE -p $PROJECT_NAME exec db psql -U postgres -d linkedin_ai_post_manager
        ;;
    
    redis-shell)
        echo "🐚 Opening Redis shell..."
        docker-compose -f $COMPOSE_FILE -p $PROJECT_NAME exec redis redis-cli
        ;;
    
    clean)
        echo "🧹 Cleaning up Docker resources..."
        docker-compose -f $COMPOSE_FILE -p $PROJECT_NAME down -v --remove-orphans
        docker system prune -f
        echo "✅ Cleaned up!"
        ;;
    
    reset-db)
        echo "🔄 Resetting database..."
        docker-compose -f $COMPOSE_FILE -p $PROJECT_NAME down -v
        docker-compose -f $COMPOSE_FILE -p $PROJECT_NAME up -d db redis
        sleep 10
        docker-compose -f $COMPOSE_FILE -p $PROJECT_NAME up -d app
        echo "✅ Database reset!"
        ;;
    
    admin)
        echo "🔧 Starting admin tools..."
        docker-compose -f $COMPOSE_FILE -p $PROJECT_NAME --profile admin up -d adminer redis-commander
        echo "✅ Admin tools started!"
        echo ""
        echo "   Adminer (DB UI): http://localhost:8082"
        echo "   Redis Commander: http://localhost:8083"
        echo ""
        echo "   Login for Adminer:"
        echo "   System: PostgreSQL"
        echo "   Server: db"
        echo "   Username: postgres"
        echo "   Password: postgres"
        echo "   Database: linkedin_ai_post_manager"
        ;;
    
    status)
        echo "📊 Development environment status:"
        docker-compose -f $COMPOSE_FILE -p $PROJECT_NAME ps
        ;;
    
    health)
        echo "🏥 Checking application health..."
        curl -s http://localhost:3001/api/health | jq . 2>/dev/null || curl -s http://localhost:3001/api/health
        ;;
    
    *)
        echo "Docker Development Helper"
        echo ""
        echo "Usage: $0 [command]"
        echo ""
        echo "Commands:"
        echo "  start       Start the development environment"
        echo "  stop        Stop the development environment"
        echo "  restart     Restart the development environment"
        echo "  logs        View logs (optional: service name)"
        echo "  build       Build Docker images"
        echo "  shell       Open shell in app container"
        echo "  db-shell    Open PostgreSQL shell"
        echo "  redis-shell Open Redis shell"
        echo "  clean       Clean up Docker resources and volumes"
        echo "  reset-db    Reset database (drops all data)"
        echo "  admin       Start admin tools (Adminer, Redis Commander)"
        echo "  status      Show status of services"
        echo "  health      Check application health"
        ;;
esac