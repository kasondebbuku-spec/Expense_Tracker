const expenseService = require('../services/expenseService');
const { asyncHandler } = require('../middleware/asyncHandler');

const expenseController = {
  create: asyncHandler(async (req, res) => {
    const expense = await expenseService.createExpense(req.user.user_id, req.body);
    res.status(201).json({ success: true, data: expense });
  }),

  list: asyncHandler(async (req, res) => {
    const { items, meta } = await expenseService.listExpenses(req.user.user_id, req.query);
    res.json({ success: true, data: items, meta });
  }),

  getOne: asyncHandler(async (req, res) => {
    const expense = await expenseService.getExpense(req.params.id, req.user.user_id);
    res.json({ success: true, data: expense });
  }),

  update: asyncHandler(async (req, res) => {
    const expense = await expenseService.updateExpense(
      req.params.id, req.user.user_id, req.body
    );
    res.json({ success: true, data: expense });
  }),

  remove: asyncHandler(async (req, res) => {
    await expenseService.deleteExpense(req.params.id, req.user.user_id);
    res.json({ success: true, data: null });
  }),
};

module.exports = expenseController;
