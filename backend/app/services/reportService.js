const pool = require('../../config/db');

const startOfWeek = (date) => {
  const d = new Date(date);
  const day = d.getUTCDay(); // 0 = Sun ... 6 = Sat
  const diff = (day === 0 ? -6 : 1) - day; // shift back to Monday
  d.setUTCDate(d.getUTCDate() + diff);
  d.setUTCHours(0, 0, 0, 0);
  return d;
};

const toISODate = (d) => d.toISOString().slice(0, 10);

const reportService = {
  async getWeeklySummary(user_id, dateStr) {
    const base = dateStr ? new Date(dateStr) : new Date();
    const weekStart = startOfWeek(base);
    const weekEnd = new Date(weekStart);
    weekEnd.setUTCDate(weekEnd.getUTCDate() + 6);

    const from = toISODate(weekStart);
    const to = toISODate(weekEnd);

    const [{ rows: totalRows }, { rows: by_day }, { rows: by_category }] = await Promise.all([
      pool.query(
        `SELECT COALESCE(SUM(amount), 0) AS total, COUNT(*)::int AS count
         FROM expenses WHERE user_id = $1 AND expense_date BETWEEN $2 AND $3`,
        [user_id, from, to]
      ),
      pool.query(
        `SELECT d::date AS day, COALESCE(SUM(e.amount), 0) AS total
         FROM generate_series($2::date, $3::date, '1 day') AS d
         LEFT JOIN expenses e ON e.user_id = $1 AND e.expense_date = d::date
         GROUP BY d ORDER BY d`,
        [user_id, from, to]
      ),
      pool.query(
        `SELECT category, COALESCE(SUM(amount), 0) AS total
         FROM expenses WHERE user_id = $1 AND expense_date BETWEEN $2 AND $3
         GROUP BY category ORDER BY total DESC`,
        [user_id, from, to]
      ),
    ]);

    return {
      week_start: from,
      week_end: to,
      total: totalRows[0].total,
      count: totalRows[0].count,
      by_day,
      by_category,
    };
  },

  async getMonthlySummary(user_id, year, month) {
    const y = year || new Date().getUTCFullYear();
    const m = month || (new Date().getUTCMonth() + 1);

    const monthStart = new Date(Date.UTC(y, m - 1, 1));
    const monthEnd = new Date(Date.UTC(y, m, 0)); // last day of month

    const from = toISODate(monthStart);
    const to = toISODate(monthEnd);

    const [{ rows: totalRows }, { rows: by_week }, { rows: by_category }] = await Promise.all([
      pool.query(
        `SELECT COALESCE(SUM(amount), 0) AS total, COUNT(*)::int AS count
         FROM expenses WHERE user_id = $1 AND expense_date BETWEEN $2 AND $3`,
        [user_id, from, to]
      ),
      pool.query(
        `SELECT w.week_start::date AS week_start, COALESCE(SUM(e.amount), 0) AS total
         FROM generate_series(
                DATE_TRUNC('week', $2::date)::date,
                DATE_TRUNC('week', $3::date)::date,
                '7 days'
              ) AS w(week_start)
         LEFT JOIN expenses e
           ON e.user_id = $1
           AND DATE_TRUNC('week', e.expense_date)::date = w.week_start::date
           AND e.expense_date BETWEEN $2 AND $3
         GROUP BY w.week_start ORDER BY w.week_start`,
        [user_id, from, to]
      ),
      pool.query(
        `SELECT category, COALESCE(SUM(amount), 0) AS total
         FROM expenses WHERE user_id = $1 AND expense_date BETWEEN $2 AND $3
         GROUP BY category ORDER BY total DESC`,
        [user_id, from, to]
      ),
    ]);

    return {
      month: m,
      year: y,
      month_start: from,
      month_end: to,
      total: totalRows[0].total,
      count: totalRows[0].count,
      by_week,
      by_category,
    };
  },
};

module.exports = reportService;
