# Vibe - Deployment Guide

## Prerequisites

- **Node.js**: Version 18.x or higher
- **npm**: Version 9.x or higher
- **PostgreSQL**: Version 12 or higher (for database)
- **API Keys**: You'll need accounts for:
  - OpenAI (GPT-4 access)
  - E2B (Code Interpreter)
  - Clerk (Authentication)
  - Inngest (Background jobs - production only)

## Installation

### 1. Clone and Install Dependencies

```bash
# Install npm packages
npm install
```

This will also run `postinstall` script which generates Prisma client.

### 2. Environment Configuration

Create a `.env.local` file in the project root with the following variables:

```bash
# Database Configuration
DATABASE_URL="postgresql://username:password@localhost:5432/vibe"

# Clerk Authentication (Get from https://dashboard.clerk.com)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_..."
CLERK_SECRET_KEY="sk_test_..."

# OpenAI API (Get from https://platform.openai.com/api-keys)
OPENAI_API_KEY="sk-..."

# E2B Code Interpreter (Get from https://e2b.dev)
E2B_API_KEY="..."

# Inngest - Background Jobs (Production only)
# Get from https://app.inngest.com
INNGEST_EVENT_KEY="..."
INNGEST_SIGNING_KEY="..."
```

### 3. Database Setup

Initialize and migrate the database:

```bash
# Create database and run migrations
npx prisma migrate dev

# When prompted, enter "init" for the initial migration name
```

To view/manage database:

```bash
# Open Prisma Studio (visual database editor)
npx prisma studio
```

## Running the Application

### Development

```bash
npm run dev
```

The application will start on `http://localhost:3000` with hot reload enabled (using Turbopack for faster builds).

### Production Build

```bash
# Build the application
npm run build

# Start production server
npm start
```

## Common Commands

### Linting and Code Quality

```bash
# Run ESLint to check code quality
npm run lint

# To fix auto-fixable issues
npm run lint -- --fix
```

### Database Management

```bash
# Open Prisma Studio
npx prisma studio

# Apply pending migrations
npx prisma migrate dev

# Reset database (⚠️ Development only - deletes all data)
npx prisma migrate reset

# Generate Prisma client (usually automatic)
npm run postinstall
```

## Deployment Checklist

- [ ] Environment variables configured (`.env.local`)
- [ ] PostgreSQL database created and accessible
- [ ] Database migrations applied (`npx prisma migrate dev`)
- [ ] All API keys obtained and validated:
  - [ ] Clerk authentication keys
  - [ ] OpenAI API key with GPT-4 access
  - [ ] E2B API key
  - [ ] Inngest keys (if using background jobs)
- [ ] Build succeeds without errors (`npm run build`)
- [ ] Linting passes (`npm run lint`)
- [ ] Development server starts and responds (`npm run dev`)

## Troubleshooting

### Database Connection Issues

**Error**: `P1000` - "Authentication failed against database server"

- Verify `DATABASE_URL` format is correct
- Check PostgreSQL server is running
- Confirm database exists and credentials are correct

```bash
# Test connection manually (if psql installed)
psql postgresql://username:password@localhost:5432/vibe
```

### Prisma Errors

**Error**: `PrismaClientInitializationError`

- Regenerate Prisma client: `npm run postinstall`
- Ensure `DATABASE_URL` is set in `.env.local`

### API Key Issues

**Error**: Authentication or API errors from OpenAI, Clerk, or E2B

- Verify all API keys are correct (no extra spaces)
- Check API keys have necessary permissions
- Ensure API keys haven't reached rate limits
- Verify services are accessible from your network location

### Build Failures

**Error**: Build fails with TypeScript errors

```bash
# Clear build cache and retry
rm -rf .next
npm run build
```

### Port Already in Use

**Error**: `EADDRINUSE` when starting dev server

```bash
# Kill process on port 3000 or use different port
npm run dev -- -p 3001
```

## Project Structure

- `src/app/` - Next.js app router pages and layouts
- `src/components/` - Reusable UI components and file explorer
- `src/modules/` - Feature-specific modules (projects, messages, usage)
- `src/inngest/` - Background job functions and AI agent logic
- `src/lib/` - Utilities and database client
- `src/trpc/` - tRPC router and client setup
- `prisma/` - Database schema and migrations
- `sandbox-templates/` - E2B sandbox configuration

## Tech Stack Overview

- **Framework**: Next.js 15 with App Router
- **UI**: React 19 + Tailwind CSS v4 + Shadcn/ui
- **Database**: PostgreSQL + Prisma ORM
- **APIs**: tRPC for type-safe backend calls
- **AI**: OpenAI GPT-4 + E2B Code Interpreter
- **Authentication**: Clerk
- **Background Jobs**: Inngest
- **Styling**: Tailwind CSS v4 + Radix UI components

## Performance Optimization

The development server uses **Turbopack** for faster builds:

```bash
npm run dev  # Already uses --turbopack flag
```

For production, optimize with:

```bash
npm run build  # Optimized production build
npm start      # Run production-optimized server
```

## Security Notes

- Never commit `.env.local` to version control
- Add `.env.local` to `.gitignore` (already done)
- Rotate API keys regularly
- Use environment-specific keys for different deployments
- Keep dependencies updated: `npm audit` and `npm update`

## Support

For issues or questions:
- Check troubleshooting section above
- Consult service-specific documentation (Clerk, OpenAI, E2B, Inngest)
- Review Next.js documentation at https://nextjs.org
