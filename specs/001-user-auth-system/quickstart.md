# Quickstart Guide: User Authentication and Authorization System

**Date**: 2025-11-16
**Purpose**: Developer guide for setting up and running the user authentication system

## Prerequisites

- Node.js 22.9.0 LTS or later
- PostgreSQL 16.4 or later
- Redis 7.0 or later (for session storage)
- Git
- Docker (optional, for development environment)

## Technology Stack

- **Frontend**: Next.js 15 with TypeScript
- **Backend**: NestJS 10 with TypeScript
- **Database**: PostgreSQL 16 with Prisma ORM
- **Authentication**: Passport.js with OAuth2/OIDC
- **Testing**: Jest, Supertest, Playwright

## Project Structure

```
user-auth-system/
├── apps/
│   ├── frontend/          # Next.js application
│   └── backend/           # NestJS API
├── packages/
│   ├── database/          # Prisma schema and migrations
│   ├── shared-types/      # TypeScript types
│   └── shared-utils/      # Common utilities
└── tools/
    └── docker/            # Docker configurations
```

## Setup Instructions

### 1. Clone Repository

```bash
git clone <repository-url>
cd user-auth-system
```

### 2. Install Dependencies

```bash
# Install root dependencies
npm install

# Install app dependencies
npm run install:apps

# Install shared packages
npm run install:packages
```

### 3. Environment Configuration

Create environment files for each application:

**Backend Environment (apps/backend/.env)**:
```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/user_auth_db"

# Redis
REDIS_URL="redis://localhost:6379"

# JWT
JWT_SECRET="your-super-secret-jwt-key"
JWT_EXPIRES_IN="24h"
REFRESH_TOKEN_SECRET="your-refresh-token-secret"
REFRESH_TOKEN_EXPIRES_IN="7d"

# OAuth2 Providers
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
GOOGLE_CALLBACK_URL="http://localhost:3001/api/auth/google/callback"

MICROSOFT_CLIENT_ID="your-microsoft-client-id"
MICROSOFT_CLIENT_SECRET="your-microsoft-client-secret"
MICROSOFT_CALLBACK_URL="http://localhost:3001/api/auth/microsoft/callback"

GITHUB_CLIENT_ID="your-github-client-id"
GITHUB_CLIENT_SECRET="your-github-client-secret"
GITHUB_CALLBACK_URL="http://localhost:3001/api/auth/github/callback"

# Email
SMTP_HOST="smtp.example.com"
SMTP_PORT=587
SMTP_USER="your-email@example.com"
SMTP_PASS="your-email-password"
EMAIL_FROM="noreply@example.com"

# Application
PORT=3001
NODE_ENV="development"
CORS_ORIGIN="http://localhost:3000"

# Security
BCRYPT_ROUNDS=12
RATE_LIMIT_WINDOW_MS=60000
RATE_LIMIT_MAX_REQUESTS=100
```

**Frontend Environment (apps/frontend/.env.local)**:
```env
NEXT_PUBLIC_API_URL="http://localhost:3001"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_GOOGLE_CLIENT_ID="your-google-client-id"
NEXT_PUBLIC_MICROSOFT_CLIENT_ID="your-microsoft-client-id"
NEXT_PUBLIC_GITHUB_CLIENT_ID="your-github-client-id"
```

### 4. Database Setup

```bash
# Start PostgreSQL (using Docker)
docker run --name postgres-auth -e POSTGRES_DB=user_auth_db -e POSTGRES_USER=username -e POSTGRES_PASSWORD=password -p 5432:5432 -d postgres:16

# Start Redis (using Docker)
docker run --name redis-auth -p 6379:6379 -d redis:7-alpine

# Run database migrations
cd packages/database
npx prisma migrate dev
npx prisma generate

# Seed initial data (roles and permissions)
npx prisma db seed
```

### 5. Start Development Servers

```bash
# Start backend (NestJS)
npm run dev:backend

# Start frontend (Next.js) - in another terminal
npm run dev:frontend
```

Applications will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001
- API Documentation: http://localhost:3001/api/docs

## Development Workflow

### Database Changes

1. **Modify Schema**:
   ```bash
   cd packages/database
   # Edit prisma/schema.prisma
   ```

2. **Generate Migration**:
   ```bash
   npx prisma migrate dev --name your-migration-name
   ```

3. **Update Types**:
   ```bash
   npx prisma generate
   ```

### Running Tests

```bash
# Run all tests
npm run test

# Run backend tests
npm run test:backend

# Run frontend tests
npm run test:frontend

# Run E2E tests
npm run test:e2e

# Run tests with coverage
npm run test:coverage
```

### Code Quality

```bash
# Lint code
npm run lint

# Fix linting issues
npm run lint:fix

# Format code
npm run format

# Type checking
npm run type-check
```

## API Usage Examples

### Register New User

```bash
curl -X POST http://localhost:3001/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "SecurePass123!",
    "firstName": "John",
    "lastName": "Doe"
  }'
```

### Login

```bash
curl -X POST http://localhost:3001/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "SecurePass123!"
  }'
```

### Access Protected Endpoint

```bash
# Use the access token from login response
curl -X GET http://localhost:3001/users/me \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

## OAuth2 Provider Setup

### Google OAuth2

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable Google+ API
4. Create OAuth2 credentials
5. Add authorized redirect URI: `http://localhost:3001/api/auth/google/callback`
6. Copy Client ID and Client Secret to environment variables

### Microsoft OAuth2

1. Go to [Azure Portal](https://portal.azure.com/)
2. Register a new application
3. Add Web platform with redirect URI: `http://localhost:3001/api/auth/microsoft/callback`
4. Copy Application ID and Client Secret to environment variables

### GitHub OAuth2

1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Create a new OAuth App
3. Set Authorization callback URL: `http://localhost:3001/api/auth/github/callback`
4. Copy Client ID and Client Secret to environment variables

## Testing Authentication Flow

### 1. Email Registration
1. Navigate to http://localhost:3000/register
2. Fill registration form
3. Check email for verification link
4. Click verification link
5. Login with credentials

### 2. OAuth2 Registration/Login
1. Navigate to http://localhost:3000/login
2. Click "Login with Google/Microsoft/GitHub"
3. Complete OAuth2 flow on provider
4. User account created/updated with provider data

### 3. Session Management
1. Login to application
2. Navigate to profile settings
3. View active sessions
4. Revoke specific sessions
5. Test session expiration

## Common Issues and Solutions

### Database Connection Issues

```bash
# Check PostgreSQL status
docker ps | grep postgres

# Restart PostgreSQL
docker restart postgres-auth

# Check database connection
psql -h localhost -U username -d user_auth_db
```

### Redis Connection Issues

```bash
# Check Redis status
docker ps | grep redis

# Test Redis connection
redis-cli ping

# Restart Redis
docker restart redis-auth
```

### Port Conflicts

If ports are already in use, modify `.env` files:

```env
# Backend
PORT=3002

# Frontend
PORT=3001
```

### Environment Variable Issues

1. Ensure all required environment variables are set
2. Check for typos in variable names
3. Verify OAuth2 callback URLs match your provider configuration

## Production Deployment

### Environment Variables

Production requires additional security:

```env
NODE_ENV="production"
JWT_SECRET="strong-random-secret-key"
BCRYPT_ROUNDS=12
RATE_LIMIT_MAX_REQUESTS=50
```

### Database Migrations

```bash
# Run migrations in production
cd packages/database
npx prisma migrate deploy
```

### Build Applications

```bash
# Build frontend
npm run build:frontend

# Build backend
npm run build:backend
```

### Security Considerations

1. Use HTTPS in production
2. Set secure HTTP headers
3. Configure CORS properly
4. Enable rate limiting
5. Monitor for suspicious activity
6. Regular security updates

## Monitoring and Logging

### Application Logs

```bash
# View backend logs
npm run logs:backend

# View frontend logs
npm run logs:frontend
```

### Health Checks

- Backend health: http://localhost:3001/health
- Database health: http://localhost:3001/health/db
- Redis health: http://localhost:3001/health/redis

## Contributing

1. Follow the coding standards defined in `.eslintrc.js`
2. Write tests for new features
3. Update documentation
4. Submit pull requests with clear descriptions
5. Ensure all tests pass before merging

## Support

For issues and questions:
- Check the troubleshooting section above
- Review API documentation at http://localhost:3001/api/docs
- Create an issue in the project repository
- Contact the development team