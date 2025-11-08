# Backend - Quick Start

## Start Backend

```bash
cd backend
npm run dev
```

## Fix Port Already in Use

```bash
lsof -ti:5000 | xargs kill -9
```

## Database Setup

1. Make sure PostgreSQL is running
2. Database password is in `.env` file: `DB_PASSWORD=postgres`
3. Run migrations: `npm run migrate`

## Backend URL

http://localhost:5000

Health check: http://localhost:5000/api/health

