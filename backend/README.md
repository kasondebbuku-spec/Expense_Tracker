# Expense Tracker — Backend

API for students to track weekly and monthly spending, with monthly budgets.

## Stack
- Node.js / Express (application factory in `app.js`)
- PostgreSQL (`pg`)
- JWT auth (`jsonwebtoken` + `bcrypt`)
- Joi validation
- Jest for unit tests

## Architecture
Requests flow **route → middleware → controller → service → model**.

| Layer | Responsibility |
| --- | --- |
| Routes | URL + HTTP verb + middleware wiring |
| Middleware | Auth, validation, rate limits, request IDs |
| Controllers | Map HTTP to service calls; return `{ success, data, meta? }` |
| Services | Business rules (ownership, budget status, date windows) |
| Models | Parameterized SQL only |

See `../docs/ARCHITECTURE.md` for principles and invariants.

## Folder structure
```
backend/
  app.js                 createApp() factory (no listen)
  index.js               boots the server when run directly
  config/db.js           Postgres pool + withTransaction
  Database/schema.sql    Table definitions
  Database/migrations/   Additive SQL for existing databases
  docs/swagger.yaml      API docs (served at /docs)
  app/
    constants/           Shared domain values (categories)
    controllers/
    services/
    models/
    routes/
    schemas/
    middleware/
  tests/unit/
```

## Setup
1. Create a Postgres database:
   ```
   createdb expense_tracker
   ```
2. Run the schema (new database) or the latest migration (existing database):
   ```
   psql -d expense_tracker -f Database/schema.sql
   psql -d expense_tracker -f Database/migrations/001_indexes.sql
   ```
3. Copy the env file and fill in your local values:
   ```
   cp .env.example .env
   ```
4. Install dependencies:
   ```
   npm install
   ```
5. Start the dev server:
   ```
   npm run dev
   ```

The API runs at `http://localhost:3000` by default. Swagger docs are at `http://localhost:3000/docs`.

## API overview
- `POST /api/auth/register` — create an account
- `POST /api/auth/login` — get a JWT (rate-limited)
- `GET /api/auth/me` — current user (`Authorization: Bearer <token>`)
- `GET /api/meta/categories` — canonical category lists
- `POST|GET /api/expenses` — create or list (filters: `from`, `to`, `category`, `q`, `page`, `limit`)
- `GET|PUT|DELETE /api/expenses/:id`
- `GET /api/reports/weekly?date=YYYY-MM-DD` — Mon–Sun week containing `date`
- `GET /api/reports/monthly?year=&month=`
- `POST|GET /api/budgets` — set or list budgets for a month
- `POST /api/budgets/copy-previous` — copy last month's budgets
- `GET /api/budgets/status` — budget vs actual
- `DELETE /api/budgets/:id`

Successful responses use `{ success: true, data, meta? }`. Errors use `{ success: false, message, request_id }`.

## Tests
```
npm test
```
