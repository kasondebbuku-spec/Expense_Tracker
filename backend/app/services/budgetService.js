const budgetModel = require('../models/budgetModel');
const reportService = require('./reportService');
const { AppError } = require('../middleware/errorHandler');
const { OVERALL_BUDGET } = require('../constants/categories');

const previousMonth = (year, month) => {
  if (month === 1) return { year: year - 1, month: 12 };
  return { year, month: month - 1 };
};

const buildStatus = (budget, spent) => {
  if (budget == null) {
    return { budget: null, spent, remaining: null, percent: null };
  }
  return {
    budget,
    spent,
    remaining: Math.round((budget - spent) * 100) / 100,
    percent: Math.round((spent / budget) * 100),
  };
};

const budgetService = {
  async setBudget(user_id, data) {
    const { rows: [budget] } = await budgetModel.upsert({ user_id, ...data });
    return budget;
  },

  async listBudgets(user_id, year, month) {
    const { rows } = await budgetModel.findByUser(user_id, year, month);
    return rows;
  },

  async deleteBudget(budget_id, user_id) {
    const { rows } = await budgetModel.findById(budget_id);
    if (!rows.length) throw new AppError('Budget not found', 404);
    if (rows[0].user_id !== user_id) throw new AppError('Budget not found', 404);

    const { rows: [budget] } = await budgetModel.remove(budget_id);
    return budget;
  },

  async copyPreviousMonth(user_id, year, month) {
    const from = previousMonth(year, month);
    const { rows } = await budgetModel.copyFromMonth(
      user_id, from.year, from.month, year, month
    );
    return {
      copied: rows.length,
      from,
      budgets: rows,
    };
  },

  async getBudgetStatus(user_id, year, month) {
    const [summary, { rows: budgets }] = await Promise.all([
      reportService.getMonthlySummary(user_id, year, month),
      budgetModel.findByUser(user_id, year, month),
    ]);

    const spentByCategory = new Map(
      summary.by_category.map((row) => [row.category, Number(row.total)])
    );

    const overallBudget = budgets.find((b) => b.category === OVERALL_BUDGET);
    const overall = overallBudget
      ? buildStatus(Number(overallBudget.amount), Number(summary.total))
      : null;

    const categoryBudgets = new Map(
      budgets
        .filter((b) => b.category !== OVERALL_BUDGET)
        .map((b) => [b.category, Number(b.amount)])
    );

    const categories = new Set([...spentByCategory.keys(), ...categoryBudgets.keys()]);

    const by_category = [...categories]
      .map((category) => ({
        category,
        ...buildStatus(
          categoryBudgets.has(category) ? categoryBudgets.get(category) : null,
          spentByCategory.get(category) || 0
        ),
      }))
      .sort((a, b) => a.category.localeCompare(b.category));

    return { year, month, overall, by_category };
  },
};

module.exports = budgetService;
