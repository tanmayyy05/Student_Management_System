# Deployment Guide

## Database: Neon PostgreSQL

1. Create a Neon project.
2. Copy the pooled PostgreSQL connection string.
3. Run `database/schema.sql`.
4. Run `database/seed.sql` if sample data is needed.
5. Keep the connection string ready for Render.

## Backend: Render

1. Create a new Web Service from the GitHub repository.
2. Set root directory to `backend`.
3. Set build command to `npm install`.
4. Set start command to `npm start`.
5. Add environment variables:

```env
NODE_ENV=production
PORT=5000
DATABASE_URL=<neon-postgresql-url>
FRONTEND_URL=<vercel-frontend-url>
```

6. Deploy and verify `/api/health`.
7. Open `/api/docs` to verify Swagger.

## Frontend: Vercel

1. Create a Vercel project from the GitHub repository.
2. Set root directory to `frontend`.
3. Set build command to `npm run build`.
4. Set output directory to `dist`.
5. Add environment variable:

```env
VITE_API_BASE_URL=<render-backend-url>/api
```

6. Deploy and verify dashboard, student list, and forms.

## Production Checks

- Confirm CORS `FRONTEND_URL` matches the Vercel domain.
- Confirm Render can connect to Neon.
- Confirm PostgreSQL schema exists before using the UI.
- Confirm Swagger is reachable for evaluator review.
