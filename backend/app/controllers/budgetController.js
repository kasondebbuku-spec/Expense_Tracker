const budgetService = require('../services/budgetService');
const { asyncHandler } = require('../middleware/asyncHandler');

const budgetController = {
  set: asyncHandler(async (req, res) => {
    const budget = await budgetService.setBudget(req.user.user_id, req.body);
    res.status(201).json({ success: true, data: budget });
  }),

  list: asyncHandler(async (req, res) => {
    const { year, month } = req.query;
    const budgets = await budgetService.listBudgets(req.user.user_id, year, month);
    res.json({ success: true, data: budgets });
  }),

  status: asyncHandler(async (req, res) => {
    const { year, month } = req.query;
    const status = await budgetService.getBudgetStatus(req.user.user_id, year, month);
    res.json({ success: true, data: status });
  }),

  copyPrevious: asyncHandler(async (req, res) => {
    const { year, month } = req.body;
    const result = await budgetService.copyPreviousMonth(req.user.user_id, year, month);
    res.status(201).json({ success: true, data: result });
  }),

  remove: asyncHandler(async (req, res) => {
    await budgetService.deleteBudget(req.params.id, req.user.user_id);
    res.json({ success: true, data: null });
  }),
};

module.exports = budgetController;
