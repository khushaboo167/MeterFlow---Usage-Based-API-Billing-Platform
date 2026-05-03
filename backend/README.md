# MeterFlow Backend

## Setup

1. Copy `.env.example` to `.env`
2. Install dependencies:
   ```bash
   cd backend
   npm install
   ```
3. Start MongoDB and Redis.
4. Seed a default user and plan:
   ```bash
   npm run seed
   ```
5. Start the server:
   ```bash
   npm run dev
   ```

## API Routes

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/keys`
- `POST /api/keys`
- `DELETE /api/keys/:id`
- `POST /api/usage/track`
- `GET /api/billing/summary?apiKey=...`
- `GET /api/billing/invoices`
