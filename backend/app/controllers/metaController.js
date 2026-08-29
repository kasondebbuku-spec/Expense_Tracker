const { EXPENSE_CATEGORIES, BUDGET_CATEGORIES } = require('../constants/categories');

const metaController = {
  categories(_req, res) {
    res.json({
      success: true,
      data: {
        expenses: EXPENSE_CATEGORIES,
        budgets: BUDGET_CATEGORIES,
      },
    });
  },
};

module.exports = metaController;
