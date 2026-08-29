jest.mock('../../app/models/expenseModel');

const expenseModel   = require('../../app/models/expenseModel');
const expenseService = require('../../app/services/expenseService');

const expense = (overrides = {}) => ({
  expense_id: 1,
  user_id: 1,
  amount: '25.50',
  category: 'Food',
  description: 'Lunch',
  expense_date: '2026-07-14',
  ...overrides,
});

beforeEach(() => {
  jest.clearAllMocks();
});

describe('expenseService.createExpense', () => {
  it('inserts an expense for the given user', async () => {
    expenseModel.insert.mockResolvedValue({ rows: [expense()] });

    const result = await expenseService.createExpense(1, {
      amount: 25.5,
      category: 'Food',
      description: 'Lunch',
      expense_date: '2026-07-14',
    });

    expect(expenseModel.insert).toHaveBeenCalledWith({
      user_id: 1,
      amount: 25.5,
      category: 'Food',
      description: 'Lunch',
      expense_date: '2026-07-14',
    });
    expect(result).toEqual(expense());
  });
});

describe('expenseService.updateExpense', () => {
  it('rejects when the expense does not exist', async () => {
    expenseModel.findById.mockResolvedValue({ rows: [] });

    await expect(
      expenseService.updateExpense(1, 1, { amount: 10 })
    ).rejects.toMatchObject({ statusCode: 404 });

    expect(expenseModel.update).not.toHaveBeenCalled();
  });

  it('rejects when the expense belongs to a different user', async () => {
    expenseModel.findById.mockResolvedValue({ rows: [expense({ user_id: 2 })] });

    await expect(
      expenseService.updateExpense(1, 1, { amount: 10 })
    ).rejects.toMatchObject({ statusCode: 404 });

    expect(expenseModel.update).not.toHaveBeenCalled();
  });

  it('updates the expense when owned by the requesting user', async () => {
    expenseModel.findById.mockResolvedValue({ rows: [expense()] });
    expenseModel.update.mockResolvedValue({ rows: [expense({ amount: '10.00' })] });

    const result = await expenseService.updateExpense(1, 1, { amount: 10 });

    expect(expenseModel.update).toHaveBeenCalledWith(1, { amount: 10 });
    expect(result.amount).toBe('10.00');
  });
});

describe('expenseService.getExpense', () => {
  it('rejects when the expense belongs to a different user', async () => {
    expenseModel.findById.mockResolvedValue({ rows: [expense({ user_id: 2 })] });

    await expect(expenseService.getExpense(1, 1)).rejects.toMatchObject({ statusCode: 404 });
  });

  it('returns the expense when owned by the requesting user', async () => {
    expenseModel.findById.mockResolvedValue({ rows: [expense()] });

    const result = await expenseService.getExpense(1, 1);

    expect(result).toEqual(expense());
  });
});

describe('expenseService.listExpenses', () => {
  it('returns items plus pagination meta', async () => {
    expenseModel.findByUser.mockResolvedValue({ rows: [expense()], total: 1 });

    const result = await expenseService.listExpenses(1, { page: 1, limit: 20 });

    expect(expenseModel.findByUser).toHaveBeenCalledWith(1, { page: 1, limit: 20 });
    expect(result.items).toEqual([expense()]);
    expect(result.meta).toEqual({ total: 1, page: 1, limit: 20, pages: 1 });
  });
});

describe('expenseService.deleteExpense', () => {
  it('rejects when the expense belongs to a different user', async () => {
    expenseModel.findById.mockResolvedValue({ rows: [expense({ user_id: 2 })] });

    await expect(
      expenseService.deleteExpense(1, 1)
    ).rejects.toMatchObject({ statusCode: 404 });

    expect(expenseModel.remove).not.toHaveBeenCalled();
  });

  it('deletes the expense when owned by the requesting user', async () => {
    expenseModel.findById.mockResolvedValue({ rows: [expense()] });
    expenseModel.remove.mockResolvedValue({ rows: [expense()] });

    const result = await expenseService.deleteExpense(1, 1);

    expect(expenseModel.remove).toHaveBeenCalledWith(1);
    expect(result).toEqual(expense());
  });
});
