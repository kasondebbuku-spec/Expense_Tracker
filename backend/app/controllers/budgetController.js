const budgetService = require('../services/budgetService');

const budgetController = {
  async set(req, res, next) {
    try {
      const budget = await budgetService.setBudget(req.user.user_id, req.body);
      res.status(201).json({ success: true, data: budget });
    } catch (err) { next(err); }
  },

  async list(req, res, next) {
    try {
      const { year, month } = req.query;
      const budgets = await budgetService.listBudgets(req.user.user_id, year, month);
      res.json({ success: true, data: budgets });
    } catch (err) { next(err); }
  },

  async status(req, res, next) {
    try {
      const { year, month } = req.query;
      const status = await budgetService.getBudgetStatus(req.user.user_id, year, month);
      res.json({ success: true, data: status });
    } catch (err) { next(err); }
  },

  async remove(req, res, next) {
    try {
      await budgetService.deleteBudget(req.params.id, req.user.user_id);
      res.json({ success: true, data: null });
    } catch (err) { next(err); }
  },
};

module.exports = budgetController;
