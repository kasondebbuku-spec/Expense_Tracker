const pool = require('../../config/db');

const budgetModel = {
  upsert: ({ user_id, category, year, month, amount }) =>
    pool.query(
      `INSERT INTO budgets (user_id, category, year, month, amount)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (user_id, category, year, month)
       DO UPDATE SET amount = EXCLUDED.amount
       RETURNING *`,
      [user_id, category, year, month, amount]
    ),

  findById: (budget_id) =>
    pool.query(
      `SELECT * FROM budgets WHERE budget_id = $1`,
      [budget_id]
    ),

  findByUser: (user_id, year, month) =>
    pool.query(
      `SELECT * FROM budgets WHERE user_id = $1 AND year = $2 AND month = $3
       ORDER BY category`,
      [user_id, year, month]
    ),

  copyFromMonth: (user_id, fromYear, fromMonth, toYear, toMonth) =>
    pool.query(
      `INSERT INTO budgets (user_id, category, year, month, amount)
       SELECT user_id, category, $4, $5, amount
       FROM budgets
       WHERE user_id = $1 AND year = $2 AND month = $3
       ON CONFLICT (user_id, category, year, month) DO NOTHING
       RETURNING *`,
      [user_id, fromYear, fromMonth, toYear, toMonth]
    ),

  remove: (budget_id) =>
    pool.query(
      `DELETE FROM budgets WHERE budget_id = $1 RETURNING *`,
      [budget_id]
    ),
};

module.exports = budgetModel;
