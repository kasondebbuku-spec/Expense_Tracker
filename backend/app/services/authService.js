const bcrypt    = require('bcrypt');
const jwt       = require('jsonwebtoken');
const userModel = require('../models/userModel');
const { AppError } = require('../middleware/errorHandler');

const SALT_ROUNDS = 12;

const authService = {
  async register({ username, password, full_name }) {
    const { rows: existing } = await userModel.findByUsername(username);
    if (existing.length) throw new AppError('Username already taken', 409);

    const password_hash = await bcrypt.hash(password, SALT_ROUNDS);
    const { rows: [user] } = await userModel.insert({
      username, password_hash, full_name,
    });

    return user;
  },

  async login({ username, password }) {
    const { rows } = await userModel.findByUsername(username);
    if (!rows.length) throw new AppError('Invalid credentials', 401);

    const user = rows[0];
    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) throw new AppError('Invalid credentials', 401);

    const token = jwt.sign(
      { user_id: user.user_id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '8h' }
    );

    const { password_hash: _, ...safeUser } = user;
    return { user: safeUser, token };
  },

  async getMe(user_id) {
    const { rows } = await userModel.findById(user_id);
    if (!rows.length) throw new AppError('User not found', 404);
    return rows[0];
  },
};

module.exports = authService;
