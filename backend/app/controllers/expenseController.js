const expenseService = require('../services/expenseService');

const expenseController = {
  async create(req, res, next) {
    try {
      const expense = await expenseService.createExpense(req.user.user_id, req.body);
      res.status(201).json({ success: true, data: expense });
    } catch (err) { next(err); }
  },

  async list(req, res, next) {
    try {
      const expenses = await expenseService.listExpenses(req.user.user_id, req.query);
      res.json({ success: true, data: expenses });
    } catch (err) { next(err); }
  },

  async update(req, res, next) {
    try {
      const expense = await expenseService.updateExpense(
        req.params.id, req.user.user_id, req.body
      );
      res.json({ success: true, data: expense });
    } catch (err) { next(err); }
  },

  async remove(req, res, next) {
    try {
      await expenseService.deleteExpense(req.params.id, req.user.user_id);
      res.json({ success: true, data: null });
    } catch (err) { next(err); }
  },
};

module.exports = expenseController;
