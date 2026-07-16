const pool = require('../../config/db');

const expenseModel = {
  insert: ({ user_id, amount, category, description, expense_date }) =>
    pool.query(
      `INSERT INTO expenses (user_id, amount, category, description, expense_date)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [user_id, amount, category, description || null, expense_date]
    ),

  findById: (expense_id) =>
    pool.query(
      `SELECT * FROM expenses WHERE expense_id = $1`,
      [expense_id]
    ),

  findByUser: (user_id, { from, to, category } = {}) => {
    const conditions = ['user_id = $1'];
    const params = [user_id];

    if (from) {
      params.push(from);
      conditions.push(`expense_date >= $${params.length}`);
    }
    if (to) {
      params.push(to);
      conditions.push(`expense_date <= $${params.length}`);
    }
    if (category) {
      params.push(category);
      conditions.push(`category = $${params.length}`);
    }

    return pool.query(
      `SELECT * FROM expenses
       WHERE ${conditions.join(' AND ')}
       ORDER BY expense_date DESC, created_at DESC`,
      params
    );
  },

  update: (expense_id, fields) => {
    const keys = Object.keys(fields);
    const setClause = keys.map((key, i) => `${key} = $${i + 2}`).join(', ');
    return pool.query(
      `UPDATE expenses SET ${setClause}
       WHERE expense_id = $1
       RETURNING *`,
      [expense_id, ...keys.map((k) => fields[k])]
    );
  },

  remove: (expense_id) =>
    pool.query(
      `DELETE FROM expenses WHERE expense_id = $1 RETURNING *`,
      [expense_id]
    ),
};

module.exports = expenseModel;
