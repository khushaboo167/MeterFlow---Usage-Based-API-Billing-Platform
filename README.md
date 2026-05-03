# MeterFlow — Usage-Based API Billing

A full-stack MERN project scaffold for API key management, usage tracking, rate limiting, and billing.

## Structure

- `backend/` — Express API server, MongoDB models, Redis rate limiter, BullMQ billing queue
- `frontend/` — Vite + React + Tailwind + React Query application

## Run locally

1. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```
2. Install frontend dependencies:
   ```bash
   cd ../frontend
   npm install
   ```
3. Copy env files:
   ```bash
   cp backend/.env.example backend/.env
   cp frontend/.env.example frontend/.env
   ```
4. Start MongoDB and Redis.
5. Seed backend data:
   ```bash
   cd backend
   npm run seed
   ```
6. Run backend:
   ```bash
   npm run dev
   ```
7. Run frontend:
   ```bash
   cd ../frontend
   npm run dev
   ```

## Notes

- Use `admin@meterflow.local` / `Password123!` to log in after seeding.
- Frontend requests backend at `http://localhost:4000` by default.
