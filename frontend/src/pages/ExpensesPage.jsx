import { useEffect, useState } from 'react';
import * as expensesApi from '../api/expenses';
import { CATEGORIES } from '../api/expenses';
import ExpenseForm from '../components/ExpenseForm';
import ExpenseList from '../components/ExpenseList';

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ from: '', to: '', category: '' });
  const [showForm, setShowForm] = useState(false);

  const load = () => {
    setLoading(true);
    const cleanFilters = Object.fromEntries(
      Object.entries(filters).filter(([, v]) => v)
    );
    return expensesApi.listExpenses(cleanFilters)
      .then(setExpenses)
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
      <div className="card-header">
        <h1>Expenses</h1>
        <button onClick={() => setShowForm((v) => !v)}>
          {showForm ? 'Close' : 'Add expense'}
        </button>
      </div>

      {showForm && (
        <div className="card">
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
          {(filters.from || filters.to || filters.category) && (
            <button className="secondary" onClick={() => setFilters({ from: '', to: '', category: '' })}>
              Clear filters
            </button>
          )}
        </div>

        {loading ? (
          <p className="empty-state">Loading...</p>
        ) : (
          <ExpenseList expenses={expenses} onUpdate={handleUpdate} onDelete={handleDelete} />
        )}
      </div>
    </div>
  );
}
