jest.mock('../../config/db', () => ({
  query: jest.fn(),
}));

const pool = require('../../config/db');
const reportService = require('../../app/services/reportService');

beforeEach(() => {
  jest.clearAllMocks();
});

describe('reportService.getWeeklySummary', () => {
  it('resolves the Mon-Sun week containing the given date and aggregates totals', async () => {
    pool.query
      .mockResolvedValueOnce({ rows: [{ total: '50.00', count: 2 }] })
      .mockResolvedValueOnce({ rows: [
        { day: '2026-07-13', total: '0' },
        { day: '2026-07-14', total: '50.00' },
      ] })
      .mockResolvedValueOnce({ rows: [{ category: 'Food', total: '50.00' }] });

    // 2026-07-14 is a Tuesday -> week runs Mon 2026-07-13 to Sun 2026-07-19
    const result = await reportService.getWeeklySummary(1, '2026-07-14');

    expect(result.week_start).toBe('2026-07-13');
    expect(result.week_end).toBe('2026-07-19');
    expect(result.total).toBe('50.00');
    expect(result.by_category).toEqual([{ category: 'Food', total: '50.00' }]);
    expect(pool.query).toHaveBeenCalledTimes(3);
    expect(pool.query.mock.calls[0][1]).toEqual([1, '2026-07-13', '2026-07-19']);
  });
});

describe('reportService.getMonthlySummary', () => {
  it('resolves the full calendar month and aggregates totals', async () => {
    pool.query
      .mockResolvedValueOnce({ rows: [{ total: '200.00', count: 5 }] })
      .mockResolvedValueOnce({ rows: [{ week_start: '2026-06-29', total: '200.00' }] })
      .mockResolvedValueOnce({ rows: [{ category: 'Rent', total: '200.00' }] });

    const result = await reportService.getMonthlySummary(1, 2026, 7);

    expect(result.month_start).toBe('2026-07-01');
    expect(result.month_end).toBe('2026-07-31');
    expect(result.total).toBe('200.00');
    expect(result.by_week).toEqual([{ week_start: '2026-06-29', total: '200.00' }]);
    expect(pool.query.mock.calls[0][1]).toEqual([1, '2026-07-01', '2026-07-31']);
  });
});
