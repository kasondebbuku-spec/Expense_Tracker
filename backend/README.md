# Expense Tracker — Backend

An API that helps students track their expenses weekly and monthly.

## Stack
- Node.js / Express
- PostgreSQL (`pg`)
- JWT auth (`jsonwebtoken` + `bcrypt`)
- Joi validation
- Jest for unit tests

## Folder structure
```
backend/
  config/db.js          Postgres pool + withTransaction helper
  Database/schema.sql    Table definitions
  docs/swagger.yaml       API docs (served at /docs)
  app/
    controllers/          Receive request, call services, return response
    services/              Business logic, calls models
    models/                 DB access (pool.query)
    routes/                 Route -> middleware -> controller wiring
    schemas/                Joi validation schemas
    middleware/             auth, validation, error handling
  tests/unit/              Jest unit tests
```

## Setup
1. Create a Postgres database:
   ```
   createdb expense_tracker
   ```
2. Run the schema:
   ```
   psql -d expense_tracker -f Database/schema.sql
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
- `POST /api/auth/login` — get a JWT
- `GET /api/auth/me` — current user (requires `Authorization: Bearer <token>`)
- `POST /api/expenses` / `GET /api/expenses` / `PUT /api/expenses/:id` / `DELETE /api/expenses/:id`
- `GET /api/reports/weekly?date=YYYY-MM-DD` — spending for the Mon–Sun week containing `date`
- `GET /api/reports/monthly?year=&month=` — spending for a calendar month

## Tests
```
npm test
```
