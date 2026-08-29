# Expense Tracker — Frontend (Ledger)

React (Vite) client for weekly and monthly student spending.

## Stack
- React 19 + Vite
- react-router-dom
- axios
- Vitest + Testing Library

## Setup
1. Make sure the backend is running (see `../backend/README.md`).
2. Copy the env file:
   ```
   cp .env.example .env
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. Start the dev server:
   ```
   npm run dev
   ```

The app runs at `http://localhost:5173` and talks to `VITE_API_URL` (defaults to `http://localhost:3000/api`).

## Structure
```
src/
  api/         axios client + per-resource helpers
  lib/         shared formatters and category constants
  context/     AuthContext (JWT in localStorage)
  components/  forms, tables, charts, nav, route guards
  pages/       Login, Register, Dashboard, Expenses, Budgets, 404
```

## Design
The UI follows the Ledger design system in `../docs/DESIGN_SYSTEM.md`: forest sidebar, paper surfaces, Fraunces + DM Sans.

## Tests
```
npm test
```
