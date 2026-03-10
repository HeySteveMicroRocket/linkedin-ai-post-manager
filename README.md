# LinkedIn AI Post Manager

A Next.js application for managing LinkedIn posts using AI-powered content generation and sentiment analysis.

## Development Setup

### Prerequisites

- Docker and Docker Compose installed
- Node.js 22+ (for local development without Docker)

### Docker Setup

1. Start the development environment:

```bash
docker-compose -f docker-compose.dev.yml up -d
```

2. Access the application at `http://localhost:3000`

3. Run development commands:

```bash
# Access the container
docker-compose -f docker-compose.dev.yml exec app bash

# Run development server (already running in dev mode)
npm run dev

# Run build
npm run build

# Run tests
npm test
```

### Local Setup (without Docker)

1. Install dependencies:

```bash
npm install
```

2. Set up environment variables:

```bash
cp .env.example .env.local
```

3. Edit `.env.local` with your configuration:

```env
# Add your LinkedIn API credentials
LINKEDIN_CLIENT_ID=your_client_id
LINKEDIN_CLIENT_SECRET=your_client_secret
```

4. Start the development server:

```bash
npm run dev
```

## Production Deployment

1. Build the production image:

```bash
docker build -t linkedin-ai-post-manager .
```

2. Run with Docker Compose:

```bash
docker-compose up -d
```

## Project Structure

```
├── src/
│   ├── app/           # Next.js app router
│   ├── components/    # React components
│   ├── lib/           # Utility functions
│   ├── models/        # Data models
│   └── api/           # API routes
├── tests/             # Test files
├── public/            # Static assets
├── Dockerfile         # Production Dockerfile
├── Dockerfile.dev     # Development Dockerfile
└── docker-compose.yml # Production compose config
```

## Environment Variables

See `.env.example` for a list of required environment variables.

## License

MIT
