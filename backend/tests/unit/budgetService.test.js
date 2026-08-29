jest.mock('../../app/models/budgetModel');
jest.mock('../../app/services/reportService');

const budgetModel   = require('../../app/models/budgetModel');
const reportService = require('../../app/services/reportService');
const budgetService = require('../../app/services/budgetService');

const budget = (overrides = {}) => ({
  budget_id: 1,
  user_id: 1,
  category: 'Food',
  year: 2026,
  month: 7,
  amount: '50.00',
  ...overrides,
});

beforeEach(() => {
  jest.clearAllMocks();
});

describe('budgetService.setBudget', () => {
  it('upserts a budget for the given user', async () => {
    budgetModel.upsert.mockResolvedValue({ rows: [budget()] });

    const result = await budgetService.setBudget(1, {
      category: 'Food', year: 2026, month: 7, amount: 50,
    });

    expect(budgetModel.upsert).toHaveBeenCalledWith({
      user_id: 1, category: 'Food', year: 2026, month: 7, amount: 50,
    });
    expect(result).toEqual(budget());
  });
});

describe('budgetService.deleteBudget', () => {
  it('rejects when the budget does not exist', async () => {
    budgetModel.findById.mockResolvedValue({ rows: [] });

    await expect(budgetService.deleteBudget(1, 1)).rejects.toMatchObject({ statusCode: 404 });
    expect(budgetModel.remove).not.toHaveBeenCalled();
  });

  it('rejects when the budget belongs to a different user', async () => {
    budgetModel.findById.mockResolvedValue({ rows: [budget({ user_id: 2 })] });

    await expect(budgetService.deleteBudget(1, 1)).rejects.toMatchObject({ statusCode: 404 });
    expect(budgetModel.remove).not.toHaveBeenCalled();
  });

  it('deletes the budget when owned by the requesting user', async () => {
    budgetModel.findById.mockResolvedValue({ rows: [budget()] });
    budgetModel.remove.mockResolvedValue({ rows: [budget()] });

    const result = await budgetService.deleteBudget(1, 1);

    expect(budgetModel.remove).toHaveBeenCalledWith(1);
    expect(result).toEqual(budget());
  });
});

describe('budgetService.copyPreviousMonth', () => {
  it('copies budgets from the previous calendar month', async () => {
    budgetModel.copyFromMonth.mockResolvedValue({ rows: [budget()] });

    const result = await budgetService.copyPreviousMonth(1, 2026, 8);

    expect(budgetModel.copyFromMonth).toHaveBeenCalledWith(1, 2026, 7, 2026, 8);
    expect(result.copied).toBe(1);
    expect(result.from).toEqual({ year: 2026, month: 7 });
  });

  it('wraps January back to December of the previous year', async () => {
    budgetModel.copyFromMonth.mockResolvedValue({ rows: [] });

    const result = await budgetService.copyPreviousMonth(1, 2026, 1);

    expect(budgetModel.copyFromMonth).toHaveBeenCalledWith(1, 2025, 12, 2026, 1);
    expect(result.copied).toBe(0);
  });
});

describe('budgetService.getBudgetStatus', () => {
  const summary = (overrides = {}) => ({
    total: '30.00',
    by_category: [{ category: 'Food', total: '30.00' }],
    ...overrides,
  });

  it('merges a category budget with actual spend', async () => {
    reportService.getMonthlySummary.mockResolvedValue(summary());
    budgetModel.findByUser.mockResolvedValue({
      rows: [budget({ category: 'Food', amount: '50.00' })],
    });

    const result = await budgetService.getBudgetStatus(1, 2026, 7);

    expect(result.overall).toBeNull();
    expect(result.by_category).toEqual([
      { category: 'Food', budget: 50, spent: 30, remaining: 20, percent: 60 },
    ]);
  });

  it('reports a category with spend but no budget as budget: null', async () => {
    reportService.getMonthlySummary.mockResolvedValue(summary());
    budgetModel.findByUser.mockResolvedValue({ rows: [] });

    const result = await budgetService.getBudgetStatus(1, 2026, 7);

    expect(result.by_category).toEqual([
      { category: 'Food', budget: null, spent: 30, remaining: null, percent: null },
    ]);
  });

  it('reports a budgeted category with no spend yet as spent: 0', async () => {
    reportService.getMonthlySummary.mockResolvedValue(summary({ total: '0', by_category: [] }));
    budgetModel.findByUser.mockResolvedValue({
      rows: [budget({ category: 'Transport', amount: '40.00' })],
    });

    const result = await budgetService.getBudgetStatus(1, 2026, 7);

    expect(result.by_category).toEqual([
      { category: 'Transport', budget: 40, spent: 0, remaining: 40, percent: 0 },
    ]);
  });

  it('builds the overall status from the Overall budget row and the month total', async () => {
    reportService.getMonthlySummary.mockResolvedValue(summary({ total: '65.00' }));
    budgetModel.findByUser.mockResolvedValue({
      rows: [budget({ category: 'Overall', amount: '50.00' })],
    });

    const result = await budgetService.getBudgetStatus(1, 2026, 7);

    expect(result.overall).toEqual({ budget: 50, spent: 65, remaining: -15, percent: 130 });
  });
});
