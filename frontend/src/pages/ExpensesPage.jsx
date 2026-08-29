import { useEffect, useState } from 'react';
import * as expensesApi from '../api/expenses';
import { CATEGORIES } from '../lib/categories';
import ExpenseForm from '../components/ExpenseForm';
import ExpenseList from '../components/ExpenseList';

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState([]);
  const [meta, setMeta] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({ from: '', to: '', category: '', q: '' });
  const [showForm, setShowForm] = useState(false);

  const load = () => {
    setLoading(true);
    setError('');
    const cleanFilters = Object.fromEntries(
      Object.entries(filters).filter(([, v]) => v)
    );
    return expensesApi.listExpenses(cleanFilters)
      .then((result) => {
        setExpenses(result.items);
        setMeta(result.meta);
      })
      .catch(() => setError('Could not load expenses.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [filters]);

  const handleCreate = async (data) => {
    await expensesApi.createExpense(data);
    setShowForm(false);
    await load();
  };

  const handleUpdate = async (id, data) => {
    await expensesApi.updateExpense(id, data);
    await load();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this expense?')) return;
    await expensesApi.deleteExpense(id);
    await load();
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <p className="eyebrow">Activity</p>
          <h1>Expenses</h1>
          <p>Filter by date, category, or description. Amounts are in Kwacha.</p>
        </div>
        <button onClick={() => setShowForm((v) => !v)}>
          {showForm ? 'Close' : 'Add expense'}
        </button>
      </div>

      {showForm && (
        <div className="card">
          <h2>New expense</h2>
          <ExpenseForm onSubmit={handleCreate} onCancel={() => setShowForm(false)} />
        </div>
      )}

      <div className="card">
        <div className="filters-row">
          <label>
            From
            <input
              type="date"
              value={filters.from}
              onChange={(e) => setFilters({ ...filters, from: e.target.value })}
            />
          </label>
          <label>
            To
            <input
              type="date"
              value={filters.to}
              onChange={(e) => setFilters({ ...filters, to: e.target.value })}
            />
          </label>
          <label>
            Category
            <select
              value={filters.category}
              onChange={(e) => setFilters({ ...filters, category: e.target.value })}
            >
              <option value="">All categories</option>
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </label>
          <label>
            Search
            <input
              type="search"
              value={filters.q}
              onChange={(e) => setFilters({ ...filters, q: e.target.value })}
              placeholder="Description"
            />
          </label>
          {(filters.from || filters.to || filters.category || filters.q) && (
            <button className="secondary" onClick={() => setFilters({ from: '', to: '', category: '', q: '' })}>
              Clear filters
            </button>
          )}
        </div>

        {error && <div className="form-error">{error}</div>}

        {loading ? (
          <p className="empty-state">Loading...</p>
        ) : (
          <>
            <ExpenseList expenses={expenses} onUpdate={handleUpdate} onDelete={handleDelete} />
            {meta && (
              <div className="meta-row">
                <span>{meta.total} {meta.total === 1 ? 'expense' : 'expenses'}</span>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
