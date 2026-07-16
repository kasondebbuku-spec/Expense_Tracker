# Expense Tracker — Frontend

React (Vite) app for tracking student expenses weekly and monthly.

## Stack
- React 19 + Vite
- react-router-dom
- axios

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

The app runs at `http://localhost:5173` and expects the API at `VITE_API_URL` (defaults to `http://localhost:3001/api`).

## Structure
```
src/
  api/         axios client + per-resource request helpers
  context/     AuthContext (JWT stored in localStorage)
  components/  reusable UI (forms, tables, charts, nav, route guard)
  pages/       Login, Register, Dashboard, Expenses
```
