# Contributing

## Workflow

1. Branch from `main` (or from the latest task branch if your work depends on it).
2. Name branches by intent: `feat/…`, `fix/…`, `docs/…`.
3. Keep commits small and explain **why**.
4. Run the tests that match what you touched.
5. Open a pull request against `main`.

## Commit style

Match the existing history: a short imperative subject, then a sentence of context.

```
Fix monthly report to include zero-spending weeks.

Postgres generate_series must start at the week that overlaps month start.
```

Do not commit `.env`, secrets, or `node_modules`.

## Backend rules

- New endpoints: route → Joi schema → controller → service → model.
- Never interpolate user input into SQL. Use `$1` parameters.
- Ownership checks live in the service, not the route.
- Add or extend a Jest test in `backend/tests/unit/` when you change a rule.
- If you add a table or index, update `Database/schema.sql` **and** drop a file in `Database/migrations/` for existing databases.
- Keep categories in `app/constants/categories.js` only.

```bash
cd backend
npm test
```

## Frontend rules

- Reuse `lib/format.js` and `lib/categories.js`. Do not invent a second currency helper.
- Preserve existing test contracts (labels, BudgetProgress copy, ProtectedRoute “Loading...”).
- New UI should use design tokens from `src/index.css` / `docs/DESIGN_SYSTEM.md`.
- After UI work: `npm test` and `npm run build`.

```bash
cd frontend
npm test
npm run build
```

## API contract

Clients read `data` from `{ success, data, meta? }`. Do not rename that envelope without updating the React helpers in `frontend/src/api/`.

Document new routes in `backend/docs/swagger.yaml`.
