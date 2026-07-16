const pool = require('../../config/db');

const userModel = {
  findByUsername: (username) =>
    pool.query(
      `SELECT * FROM users WHERE username = $1`,
      [username]
    ),

  findById: (user_id) =>
    pool.query(
      `SELECT user_id, username, full_name, created_at
       FROM users WHERE user_id = $1`,
      [user_id]
    ),

  insert: ({ username, password_hash, full_name }) =>
    pool.query(
      `INSERT INTO users (username, password_hash, full_name)
       VALUES ($1, $2, $3)
       RETURNING user_id, username, full_name, created_at`,
      [username, password_hash, full_name]
    ),
};

module.exports = userModel;
