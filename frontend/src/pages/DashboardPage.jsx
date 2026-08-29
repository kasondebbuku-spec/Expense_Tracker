import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getWeeklyReport, getMonthlyReport } from '../api/reports';
import { getBudgetStatus } from '../api/budgets';
import CategoryBreakdown from '../components/CategoryBreakdown';
import TrendChart from '../components/TrendChart';
import BudgetProgress from '../components/BudgetProgress';
import { formatAmount, MONTH_NAMES, shiftMonth } from '../lib/format';

const toISODate = (d) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

export default function DashboardPage() {
  const [weekAnchor, setWeekAnchor] = useState(() => new Date());
  const [weekly, setWeekly] = useState(null);
  const [weeklyLoading, setWeeklyLoading] = useState(true);
  const [weeklyError, setWeeklyError] = useState('');

  const [monthCursor, setMonthCursor] = useState(() => {
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() + 1 };
  });
  const [monthly, setMonthly] = useState(null);
  const [monthlyLoading, setMonthlyLoading] = useState(true);
  const [monthlyError, setMonthlyError] = useState('');

  const [budgetStatus, setBudgetStatus] = useState(null);
  const [budgetLoading, setBudgetLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setWeeklyLoading(true);
    setWeeklyError('');
    getWeeklyReport(toISODate(weekAnchor))
      .then((data) => { if (!cancelled) setWeekly(data); })
      .catch(() => { if (!cancelled) setWeeklyError('Could not load the weekly report.'); })
      .finally(() => { if (!cancelled) setWeeklyLoading(false); });
    return () => { cancelled = true; };
  }, [weekAnchor]);

  useEffect(() => {
    let cancelled = false;
    setMonthlyLoading(true);
    setMonthlyError('');
    getMonthlyReport(monthCursor.year, monthCursor.month)
      .then((data) => { if (!cancelled) setMonthly(data); })
      .catch(() => { if (!cancelled) setMonthlyError('Could not load the monthly report.'); })
      .finally(() => { if (!cancelled) setMonthlyLoading(false); });
    return () => { cancelled = true; };
  }, [monthCursor]);

  useEffect(() => {
    let cancelled = false;
    setBudgetLoading(true);
    getBudgetStatus(monthCursor.year, monthCursor.month)
      .then((data) => { if (!cancelled) setBudgetStatus(data); })
      .catch(() => { if (!cancelled) setBudgetStatus(null); })
      .finally(() => { if (!cancelled) setBudgetLoading(false); });
    return () => { cancelled = true; };
  }, [monthCursor]);

  const shiftWeek = (days) => {
    const next = new Date(weekAnchor);
    next.setDate(next.getDate() + days);
    setWeekAnchor(next);
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <p className="eyebrow">Overview</p>
          <h1>Dashboard</h1>
          <p>Weekly spend, monthly trends, and whether your budgets are still on track.</p>
        </div>
        <Link to="/expenses" className="button-link" style={{ marginTop: 0 }}>Add expense</Link>
      </div>

      <div className="dashboard-grid two-col">
        <div className="card">
          <div className="card-header">
            <h2>This week</h2>
            <div className="date-nav">
              <button className="secondary" onClick={() => shiftWeek(-7)} aria-label="Previous week">‹</button>
              <span>
                {weekly ? `${weekly.week_start} – ${weekly.week_end}` : '...'}
              </span>
              <button className="secondary" onClick={() => shiftWeek(7)} aria-label="Next week">›</button>
            </div>
          </div>

          {weeklyLoading || !weekly ? (
            <p className="empty-state">{weeklyError || 'Loading...'}</p>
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
              <button className="secondary" onClick={() => setMonthCursor((c) => shiftMonth(c, -1))} aria-label="Previous month">‹</button>
              <span>{MONTH_NAMES[monthCursor.month - 1]} {monthCursor.year}</span>
              <button className="secondary" onClick={() => setMonthCursor((c) => shiftMonth(c, 1))} aria-label="Next month">›</button>
            </div>
          </div>

          {monthlyLoading || !monthly ? (
            <p className="empty-state">{monthlyError || 'Loading...'}</p>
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
