const authService = require('../services/authService');

const authController = {
  async register(req, res, next) {
    try {
      const user = await authService.register(req.body);
      res.status(201).json({ success: true, data: user });
    } catch (err) { next(err); }
  },

  async login(req, res, next) {
    try {
      const result = await authService.login(req.body);
      res.json({ success: true, data: result });
    } catch (err) { next(err); }
  },

  async getMe(req, res, next) {
    try {
      const user = await authService.getMe(req.user.user_id);
      res.json({ success: true, data: user });
    } catch (err) { next(err); }
  },
};

module.exports = authController;
