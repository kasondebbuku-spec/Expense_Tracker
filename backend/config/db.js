const { Pool, types } = require('pg');
require('dotenv').config();

// Postgres DATE (OID 1082) is parsed into a JS Date by default, which then
// serializes through JSON in UTC and can drift a day in non-UTC timezones.
// Keep it as the raw 'YYYY-MM-DD' string Postgres already returns.
types.setTypeParser(1082, (val) => val);

// NUMERIC (OID 1700) arrives as a string. Coerce so API consumers get numbers.
types.setTypeParser(1700, (val) => parseFloat(val));

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD
});

// Unit of Work: acquires a client, runs fn inside BEGIN/COMMIT, and
// guarantees ROLLBACK + release on failure.
pool.withTransaction = async (fn) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const result = await fn(client);
    await client.query('COMMIT');
    return result;
  } catch (err) {
    try {
      await client.query('ROLLBACK');
    } catch (rollbackErr) {
      console.error('[ROLLBACK FAILED]', rollbackErr);
    }
    throw err;
  } finally {
    client.release();
  }
};

module.exports = pool;
