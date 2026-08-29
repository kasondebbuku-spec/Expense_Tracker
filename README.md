# Expense Tracker (Ledger)

A student expense tracker: log spending, see weekly and monthly reports, and hold a monthly budget. The product UI is **Ledger** — forest sidebar, paper surfaces, Kwacha amounts.

```
┌────────────┐     JWT      ┌────────────┐     SQL     ┌────────────┐
│  React app │ ───────────► │ Express API│ ──────────► │ PostgreSQL │
│  :5173     │              │  :3000     │             │            │
└────────────┘              └────────────┘             └────────────┘
```

## Features

- Register / login with JWT
- Create, edit, filter, and search expenses
- Weekly (Mon–Sun) and monthly reports
- Per-category and overall monthly budgets
- Copy last month’s budgets forward
- Budget status: on track, near limit, over budget

## Repository

| Path | What it is |
| --- | --- |
| `backend/` | Express API, Postgres schema, Swagger, Jest tests |
| `frontend/` | React (Vite) client, Vitest tests |
| `docs/` | Architecture, design system, contributing |
| `.github/workflows/ci.yml` | Backend tests + frontend tests and build |

## Quick start

### Backend

```bash
cd backend
cp .env.example .env          # set DB_* and JWT_SECRET
createdb expense_tracker
psql -d expense_tracker -f Database/schema.sql
npm install
npm run dev                   # http://localhost:3000
```

Existing databases only need the additive migration:

```bash
psql -d expense_tracker -f Database/migrations/001_indexes.sql
```

API docs: [http://localhost:3000/docs](http://localhost:3000/docs)

### Frontend

```bash
cd frontend
cp .env.example .env          # VITE_API_URL=http://localhost:3000/api
npm install
npm run dev                   # http://localhost:5173
```

## Tests

```bash
cd backend && npm test
cd frontend && npm test && npm run build
```

## Branches

Task work lives on focused branches off `main`:

| Branch | Purpose |
| --- | --- |
| `feat/backend-hardening` | API factory, pagination, search, rate limits, copy-previous budgets |
| `feat/ui-redesign` | Ledger design system and app shell |
| `docs/project-documentation` | Architecture, design system, contributing (this line of work) |

Merge in that order (backend → UI → docs) if you promote the work to `main`.

## Documentation

- [Architecture and design principles](docs/ARCHITECTURE.md)
- [Ledger design system](docs/DESIGN_SYSTEM.md)
- [Contributing](CONTRIBUTING.md)
- [Backend README](backend/README.md)
- [Frontend README](frontend/README.md)

## License

ISC (see package files).
