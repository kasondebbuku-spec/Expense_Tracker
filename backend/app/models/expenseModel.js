const pool = require('../../config/db');

const buildFilters = (user_id, { from, to, category, q } = {}) => {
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
  if (q) {
    params.push(`%${q}%`);
    conditions.push(`description ILIKE $${params.length}`);
  }

  return { where: conditions.join(' AND '), params };
};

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

  findByUser: async (user_id, filters = {}) => {
    const { page = 1, limit = 100 } = filters;
    const { where, params } = buildFilters(user_id, filters);
    const offset = (page - 1) * limit;

    const countResult = await pool.query(
      `SELECT COUNT(*)::int AS total FROM expenses WHERE ${where}`,
      params
    );

    const dataResult = await pool.query(
      `SELECT * FROM expenses
       WHERE ${where}
       ORDER BY expense_date DESC, created_at DESC
       LIMIT $${params.length + 1} OFFSET $${params.length + 2}`,
      [...params, limit, offset]
    );

    return { rows: dataResult.rows, total: countResult.rows[0].total };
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
