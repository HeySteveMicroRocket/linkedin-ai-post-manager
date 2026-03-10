# LinkedIn AI Post Manager

A Next.js application for managing LinkedIn posts using AI-powered content generation and sentiment analysis.

## Features

- 🤖 AI-powered content suggestions
- 📊 Sentiment analysis for posts and comments
- 📅 Post scheduling
- 📈 Analytics tracking
- 💾 PostgreSQL database for persistence
- 🚀 Redis caching for performance

## Quick Start with Docker (Recommended)

### Prerequisites

- Docker and Docker Compose installed
- Git

### Running the Development Environment

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd linkedin-ai-post-manager
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.docker .env.local
   ```
   
   Edit `.env.local` with your LinkedIn API credentials and other configuration.

3. **Start the development environment:**
   ```bash
   # Using the helper script
   ./scripts/docker-dev.sh start
   
   # Or using docker-compose directly
   docker-compose -f docker-compose.dev.yml up -d
   ```

4. **Access the application:**
   - App: http://localhost:3001
   - Health Check: http://localhost:3001/api/health
   - Database: localhost:5434
   - Redis: localhost:6381

> **Note:** Ports are mapped to avoid conflicts with common local services.
> - App uses 3001 (instead of 3000)
> - Database uses 5434 (instead of 5432)
> - Redis uses 6381 (instead of 6379)

### Docker Helper Commands

```bash
# Start development environment
./scripts/docker-dev.sh start

# Stop development environment
./scripts/docker-dev.sh stop

# View logs (all services or specific service)
./scripts/docker-dev.sh logs [service]

# Open shell in app container
./scripts/docker-dev.sh shell

# Open PostgreSQL shell
./scripts/docker-dev.sh db-shell

# Open Redis shell
./scripts/docker-dev.sh redis-shell

# Start admin tools (Adminer, Redis Commander)
./scripts/docker-dev.sh admin

# Reset database (warning: deletes all data)
./scripts/docker-dev.sh reset-db

# Clean up all Docker resources
./scripts/docker-dev.sh clean

# Check status
./scripts/docker-dev.sh status
```

### Docker Services

The development environment includes:

| Service | Host Port | Container Port | Description |
|---------|-----------|----------------|-------------|
| **app** | 3001 | 3000 | Next.js application |
| **db** | 5434 | 5432 | PostgreSQL 16 database |
| **redis** | 6381 | 6379 | Redis cache |
| **adminer*** | 8082 | 8080 | Database management UI |
| **redis-commander*** | 8083 | 8081 | Redis management UI |

*Only available when started with `./scripts/docker-dev.sh admin` or `--profile admin`

### Connecting to Services from Host

```bash
# PostgreSQL
psql -h localhost -p 5434 -U postgres -d linkedin_ai_post_manager

# Redis
redis-cli -h localhost -p 6381
```

## Development Setup (Without Docker)

### Prerequisites

- Node.js 22+
- PostgreSQL 16+
- Redis 7+

### Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` with your configuration:
   ```env
   DATABASE_URL=postgresql://user:password@localhost:5432/linkedin_ai_post_manager
   REDIS_URL=redis://localhost:6379
   LINKEDIN_CLIENT_ID=your_client_id
   LINKEDIN_CLIENT_SECRET=your_client_secret
   ```

3. **Initialize the database:**
   ```bash
   psql -U postgres -d linkedin_ai_post_manager -f scripts/init-db.sql
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run type-check` | Run TypeScript type checking |
| `npm run test` | Run tests |
| `npm run docker:start` | Start Docker development environment |
| `npm run docker:stop` | Stop Docker development environment |
| `npm run docker:logs` | View Docker logs |
| `npm run docker:shell` | Open shell in Docker container |
| `npm run docker:clean` | Clean Docker resources |

## Production Deployment

### Building the Docker Image

```bash
docker build -t linkedin-ai-post-manager:latest .
```

### Running in Production

```bash
# Set required environment variables
export DATABASE_URL=your_production_database_url
export REDIS_URL=your_production_redis_url
export LINKEDIN_CLIENT_ID=your_client_id
export LINKEDIN_CLIENT_SECRET=your_client_secret
export NEXTAUTH_SECRET=your_secret

# Run with docker-compose
docker-compose up -d
```

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection URL | Yes |
| `REDIS_URL` | Redis connection URL | Yes |
| `LINKEDIN_CLIENT_ID` | LinkedIn API client ID | Yes |
| `LINKEDIN_CLIENT_SECRET` | LinkedIn API client secret | Yes |
| `LINKEDIN_REDIRECT_URI` | OAuth redirect URI | Yes |
| `NEXTAUTH_SECRET` | NextAuth.js secret | Yes (prod) |
| `NEXTAUTH_URL` | Application URL | Yes (prod) |
| `NEXT_PUBLIC_API_URL` | Public API URL | No |

## Project Structure

```
├── src/
│   ├── app/              # Next.js app router
│   │   ├── api/          # API routes
│   │   │   └── health/   # Health check endpoint
│   │   ├── dashboard/    # Dashboard pages
│   │   ├── posts/        # Posts pages
│   │   └── comments/     # Comments pages
│   ├── components/       # React components
│   │   └── ui/           # UI components (shadcn)
│   ├── lib/              # Utility functions
│   ├── db/               # Database utilities
│   ├── models/           # Data models
│   ├── services/         # Service layer
│   └── middleware/       # Middleware
├── scripts/
│   ├── init-db.sql       # Database initialization
│   ├── docker-dev.sh     # Docker helper script
│   └── wait-for-db.sh    # Database wait script
├── public/               # Static assets
├── Dockerfile            # Production Dockerfile
├── Dockerfile.dev        # Development Dockerfile
├── docker-compose.yml    # Production compose
├── docker-compose.dev.yml # Development compose
├── .env.example          # Environment template
├── .env.docker           # Docker environment template
└── .dockerignore         # Docker ignore rules
```

## Database Schema

The application uses the following database tables:

- `users` - LinkedIn user profiles
- `posts` - LinkedIn posts (drafts and published)
- `comments` - Post comments
- `analytics` - Post engagement metrics
- `ai_suggestions` - AI-generated content suggestions

See `scripts/init-db.sql` for the complete schema.

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/health` | GET | Health check endpoint |

## Troubleshooting

### Port Conflicts

If you see port conflicts when starting Docker services:

```bash
# Check what's using a port
lsof -i :3001

# Stop the conflicting service or modify docker-compose.dev.yml to use different ports
```

### Database Connection Issues

```bash
# Check if database is running
docker-compose -f docker-compose.dev.yml ps db

# View database logs
docker-compose -f docker-compose.dev.yml logs db

# Reset database
./scripts/docker-dev.sh reset-db
```

### Container Health Checks

```bash
# Check all container statuses
docker-compose -f docker-compose.dev.yml ps

# View health check logs
docker inspect --format='{{json .State.Health}}' linkedin-ai-post-manager-app | jq
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

MIT