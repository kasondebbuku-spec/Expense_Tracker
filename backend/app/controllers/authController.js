const authService = require('../services/authService');
const { asyncHandler } = require('../middleware/asyncHandler');

const authController = {
  register: asyncHandler(async (req, res) => {
    const user = await authService.register(req.body);
    res.status(201).json({ success: true, data: user });
  }),

  login: asyncHandler(async (req, res) => {
    const result = await authService.login(req.body);
    res.json({ success: true, data: result });
  }),

  getMe: asyncHandler(async (req, res) => {
    const user = await authService.getMe(req.user.user_id);
    res.json({ success: true, data: user });
  }),
};

module.exports = authController;
