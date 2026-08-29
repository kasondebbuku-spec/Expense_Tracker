const expenseModel = require('../models/expenseModel');
const { AppError } = require('../middleware/errorHandler');

const getOwnedExpense = async (expense_id, user_id) => {
  const { rows } = await expenseModel.findById(expense_id);
  if (!rows.length) throw new AppError('Expense not found', 404);
  if (rows[0].user_id !== user_id) throw new AppError('Expense not found', 404);
  return rows[0];
};

const expenseService = {
  async createExpense(user_id, data) {
    const { rows: [expense] } = await expenseModel.insert({ user_id, ...data });
    return expense;
  },

  async listExpenses(user_id, filters) {
    const page = filters.page || 1;
    const limit = filters.limit || 100;
    const { rows, total } = await expenseModel.findByUser(user_id, filters);
    return {
      items: rows,
      meta: {
        total,
        page,
        limit,
        pages: Math.max(1, Math.ceil(total / limit)),
      },
    };
  },

  async getExpense(expense_id, user_id) {
    return getOwnedExpense(expense_id, user_id);
  },

  async updateExpense(expense_id, user_id, fields) {
    await getOwnedExpense(expense_id, user_id);
    const { rows: [expense] } = await expenseModel.update(expense_id, fields);
    return expense;
  },

  async deleteExpense(expense_id, user_id) {
    await getOwnedExpense(expense_id, user_id);
    const { rows: [expense] } = await expenseModel.remove(expense_id);
    return expense;
  },
};

module.exports = expenseService;
