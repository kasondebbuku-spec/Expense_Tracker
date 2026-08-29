# Architecture

Expense Tracker is a two-package app: an Express API (`backend/`) and a React client (`frontend/`). Users are students tracking weekly and monthly spending against optional budgets.

## Principles

1. **Layered architecture** — HTTP never talks to SQL. Flow is route → middleware → controller → service → model.
2. **Single responsibility** — each file owns one concern (auth, expenses, reports, budgets).
3. **Fail closed** — a missing or foreign-owned record is `404`, never `403` with existence leakage.
4. **Validate at the edge** — Joi schemas strip unknown fields before they reach services.
5. **Keep money honest** — amounts are `NUMERIC(10,2)` with `CHECK (amount > 0)`; dates stay ISO strings (no UTC day-shift).
6. **Own your writes** — every mutation re-checks `user_id`.
7. **Envelope responses** — success is `{ success: true, data, meta? }`; failure is `{ success: false, message, request_id }`.
8. **Test the rules, not the framework** — unit tests mock models and assert service behavior.

## Backend layers

```
Request
  → requestId, helmet, cors, json
  → route + auth + Joi
  → controller (asyncHandler)
  → service (domain rules)
  → model (parameterized SQL)
  → PostgreSQL
```

| Module | Pattern |
| --- | --- |
| `createApp()` | Application factory — build the app without listening so tests can import it |
| `pool.withTransaction` | Unit of Work for multi-step writes |
| `AppError` | Operational errors vs unexpected 500s |
| `asyncHandler` | Promise rejections become `next(err)` |
| `createRateLimiter` | Sliding window on `/login` and `/register` |
| `EXPENSE_CATEGORIES` | Single source of truth shared by schemas and `/api/meta/categories` |

## Domain

- **User** — username, bcrypt hash, display name
- **Expense** — amount, category, optional description, calendar date
- **Budget** — monthly cap per category, or the literal `Overall`
- **Report** — derived only: Mon–Sun week or calendar month aggregates

Reports are not stored. Weekly windows start Monday (UTC date math). Monthly reports fill every ISO week that overlaps the month, including zero-spend weeks.

## Frontend layers

```
Page
  → api helper (axios)
  → AuthContext (JWT in localStorage)
  → presentational components
```

| Module | Pattern |
| --- | --- |
| `ProtectedRoute` / `GuestRoute` | Route guards |
| `lib/format.js` | Currency, dates, month cursor — no duplicated `K${...}` |
| `lib/categories.js` | Same category list the API validates |
| Layout route + `AppShell` | Sidebar once; pages render through `<Outlet />` |

## Invariants

- JWT is the only credential after login. It is sent as `Authorization: Bearer`.
- Categories are a closed enum. Do not accept free-text categories.
- Budget status thresholds: `< 80%` on track, `80–100%` near limit, `> 100%` over budget.
- Copy-previous-month uses `ON CONFLICT DO NOTHING` so existing limits are never overwritten.

## Local ports

| Process | Default |
| --- | --- |
| API | `http://localhost:3000` |
| Client | `http://localhost:5173` |
| Client → API | `VITE_API_URL=http://localhost:3000/api` |

## Further reading

- API contract: `backend/docs/swagger.yaml` (also `/docs` when the server is running)
- UI tokens: `docs/DESIGN_SYSTEM.md`
- Setup: root `README.md`
