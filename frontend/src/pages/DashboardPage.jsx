import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getWeeklyReport, getMonthlyReport } from '../api/reports';
import { getBudgetStatus } from '../api/budgets';
import CategoryBreakdown from '../components/CategoryBreakdown';
import TrendChart from '../components/TrendChart';
import BudgetProgress from '../components/BudgetProgress';

const formatAmount = (amount) => `K${Number(amount).toFixed(2)}`;
const toISODate = (d) => d.toISOString().slice(0, 10);

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export default function DashboardPage() {
  const [weekAnchor, setWeekAnchor] = useState(new Date());
  const [weekly, setWeekly] = useState(null);
  const [weeklyLoading, setWeeklyLoading] = useState(true);

  const [monthCursor, setMonthCursor] = useState(() => {
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() + 1 };
  });
  const [monthly, setMonthly] = useState(null);
  const [monthlyLoading, setMonthlyLoading] = useState(true);

  const [budgetStatus, setBudgetStatus] = useState(null);
  const [budgetLoading, setBudgetLoading] = useState(true);

  useEffect(() => {
    setWeeklyLoading(true);
    getWeeklyReport(toISODate(weekAnchor))
      .then(setWeekly)
      .finally(() => setWeeklyLoading(false));
  }, [weekAnchor]);

  useEffect(() => {
    setMonthlyLoading(true);
    getMonthlyReport(monthCursor.year, monthCursor.month)
      .then(setMonthly)
      .finally(() => setMonthlyLoading(false));
  }, [monthCursor]);

  useEffect(() => {
    setBudgetLoading(true);
    getBudgetStatus(monthCursor.year, monthCursor.month)
      .then(setBudgetStatus)
      .finally(() => setBudgetLoading(false));
  }, [monthCursor]);

  const shiftWeek = (days) => {
    const next = new Date(weekAnchor);
    next.setDate(next.getDate() + days);
    setWeekAnchor(next);
  };

  const shiftMonth = (delta) => {
    setMonthCursor(({ year, month }) => {
      let m = month + delta;
      let y = year;
      if (m > 12) { m = 1; y += 1; }
      if (m < 1) { m = 12; y -= 1; }
      return { year: y, month: m };
    });
  };

  return (
    <div className="page">
      <h1>Dashboard</h1>

      <div className="dashboard-grid two-col">
        <div className="card">
          <div className="card-header">
            <h2>This week</h2>
            <div className="date-nav">
              <button className="secondary" onClick={() => shiftWeek(-7)}>‹</button>
              <span>
                {weekly ? `${weekly.week_start} – ${weekly.week_end}` : '...'}
              </span>
              <button className="secondary" onClick={() => shiftWeek(7)}>›</button>
            </div>
          </div>

          {weeklyLoading || !weekly ? (
            <p className="empty-state">Loading...</p>
          ) : (
            <>
              <div className="summary-grid">
                <div className="stat-tile">
                  <span className="stat-label">Total spent</span>
                  <span className="stat-value">{formatAmount(weekly.total)}</span>
                </div>
                <div className="stat-tile">
                  <span className="stat-label">Expenses logged</span>
                  <span className="stat-value">{weekly.count}</span>
                </div>
              </div>
              <h3>Spending by day</h3>
              <TrendChart data={weekly.by_day} labelKey="day" />
              <h3>Spending by category</h3>
              <CategoryBreakdown data={weekly.by_category} />
            </>
          )}
        </div>

        <div className="card">
          <div className="card-header">
            <h2>Monthly overview</h2>
            <div className="date-nav">
              <button className="secondary" onClick={() => shiftMonth(-1)}>‹</button>
              <span>{MONTH_NAMES[monthCursor.month - 1]} {monthCursor.year}</span>
              <button className="secondary" onClick={() => shiftMonth(1)}>›</button>
            </div>
          </div>

          {monthlyLoading || !monthly ? (
            <p className="empty-state">Loading...</p>
          ) : (
            <>
              <div className="summary-grid">
                <div className="stat-tile">
                  <span className="stat-label">Total spent</span>
                  <span className="stat-value">{formatAmount(monthly.total)}</span>
                </div>
                <div className="stat-tile">
                  <span className="stat-label">Expenses logged</span>
                  <span className="stat-value">{monthly.count}</span>
                </div>
              </div>
              <h3>Spending by week</h3>
              <TrendChart data={monthly.by_week} labelKey="week_start" />
              <h3>Spending by category</h3>
              <CategoryBreakdown data={monthly.by_category} />
            </>
          )}
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2>Budget status — {MONTH_NAMES[monthCursor.month - 1]} {monthCursor.year}</h2>
          <Link to="/budgets" className="link">Manage budgets</Link>
        </div>

        {budgetLoading || !budgetStatus ? (
          <p className="empty-state">Loading...</p>
        ) : (
          <BudgetProgress overall={budgetStatus.overall} byCategory={budgetStatus.by_category} />
        )}
      </div>
    </div>
  );
}
