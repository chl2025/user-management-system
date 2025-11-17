# User Authentication and Authorization System

A modern web application with user authentication, role-based authorization, and session management built with TypeScript, Next.js, and NestJS.

## Architecture

- **Frontend**: Next.js 15 with TypeScript
- **Backend**: NestJS 10 with TypeScript
- **Database**: PostgreSQL 16 with Prisma ORM
- **Authentication**: JWT with OAuth2/OIDC providers
- **Session Management**: Redis for session storage
- **Testing**: Jest, Supertest, Playwright

## Project Structure

```
├── apps/
│   ├── frontend/          # Next.js application
│   └── backend/           # NestJS API
├── packages/
│   ├── database/          # Prisma schema and migrations
│   └── shared-types/      # TypeScript types
├── tests/
│   ├── unit/              # Unit tests
│   ├── integration/       # Integration tests
│   ├── contract/          # API contract tests
│   └── e2e/               # End-to-end tests
└── tools/
    └── docker/            # Docker configurations
```

## Getting Started

See [quickstart guide](specs/001-user-auth-system/quickstart.md) for detailed setup instructions.

## Development

```bash
# Install dependencies
npm install

# Start development servers
npm run dev

# Run tests
npm run test

# Build applications
npm run build
```

## Documentation

- [Feature Specification](specs/001-user-auth-system/spec.md)
- [Implementation Plan](specs/001-user-auth-system/plan.md)
- [API Documentation](specs/001-user-auth-system/contracts/)
- [Tasks](specs/001-user-auth-system/tasks.md)
