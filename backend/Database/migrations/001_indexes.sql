-- Apply against an existing database created from an earlier schema.sql.
-- Safe to re-run: IF NOT EXISTS.

CREATE INDEX IF NOT EXISTS idx_expenses_user_category ON expenses(user_id, category);
CREATE INDEX IF NOT EXISTS idx_budgets_user_period ON budgets(user_id, year, month);
