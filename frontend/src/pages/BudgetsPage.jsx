import { useEffect, useState } from 'react';
import * as budgetsApi from '../api/budgets';
import { BUDGET_CATEGORIES } from '../api/budgets';
import BudgetProgress from '../components/BudgetProgress';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const formatAmount = (amount) => `K${Number(amount).toFixed(2)}`;

export default function BudgetsPage() {
  const [cursor, setCursor] = useState(() => {
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() + 1 };
  });

  const [status, setStatus] = useState(null);
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({ category: BUDGET_CATEGORIES[BUDGET_CATEGORIES.length - 1], amount: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const load = () => {
    setLoading(true);
    return Promise.all([
      budgetsApi.getBudgetStatus(cursor.year, cursor.month),
      budgetsApi.listBudgets(cursor.year, cursor.month),
    ])
      .then(([statusData, budgetsData]) => {
        setStatus(statusData);
        setBudgets(budgetsData);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [cursor]);

  const shiftMonth = (delta) => {
    setCursor(({ year, month }) => {
      let m = month + delta;
      let y = year;
      if (m > 12) { m = 1; y += 1; }
      if (m < 1) { m = 12; y -= 1; }
      return { year: y, month: m };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await budgetsApi.setBudget({
        category: form.category,
        year: cursor.year,
        month: cursor.month,
        amount: Number(form.amount),
      });
      setForm({ ...form, amount: '' });
      await load();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save budget');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this budget?')) return;
    await budgetsApi.deleteBudget(id);
    await load();
  };

  return (
    <div className="page">
      <div className="card-header">
        <h1>Budgets</h1>
        <div className="date-nav">
          <button className="secondary" onClick={() => shiftMonth(-1)}>‹</button>
          <span>{MONTH_NAMES[cursor.month - 1]} {cursor.year}</span>
          <button className="secondary" onClick={() => shiftMonth(1)}>›</button>
        </div>
      </div>

      <div className="card">
        <h2>Set a budget</h2>
        {error && <div className="form-error">{error}</div>}
        <form className="budget-form" onSubmit={handleSubmit}>
          <label>
            Category
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              {BUDGET_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </label>
          <label>
            Monthly limit
            <input
              type="number" step="0.01" min="0.01"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              required
            />
          </label>
          <button type="submit" disabled={submitting}>Save budget</button>
        </form>
      </div>

      <div className="card">
        <h2>Progress this month</h2>
        {loading || !status ? (
          <p className="empty-state">Loading...</p>
        ) : (
          <BudgetProgress overall={status.overall} byCategory={status.by_category} />
        )}
      </div>

      <div className="card">
        <h2>Manage budgets</h2>
        {loading ? (
          <p className="empty-state">Loading...</p>
        ) : !budgets.length ? (
          <p className="empty-state">No budgets set for {MONTH_NAMES[cursor.month - 1]} {cursor.year} yet.</p>
        ) : (
          budgets.map((b) => (
            <div className="budget-list-row" key={b.budget_id}>
              <span>{b.category} — {formatAmount(b.amount)}</span>
              <button className="danger" onClick={() => handleDelete(b.budget_id)}>Delete</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
