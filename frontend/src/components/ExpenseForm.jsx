import { useState } from 'react';
import { CATEGORIES } from '../lib/categories';
import { todayISO } from '../lib/format';

const emptyForm = {
  amount: '',
  category: CATEGORIES[0],
  description: '',
  expense_date: todayISO(),
};

export default function ExpenseForm({ initialValue, onSubmit, onCancel }) {
  const [form, setForm] = useState(initialValue || emptyForm);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await onSubmit({ ...form, amount: Number(form.amount) });
      if (!initialValue) setForm({ ...emptyForm, expense_date: todayISO() });
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      {error && <div className="form-error">{error}</div>}
      <div className="form-row">
        <label>
          Amount
          <input
            type="number" name="amount" step="0.01" min="0.01"
            value={form.amount} onChange={handleChange} required
          />
        </label>
        <label>
          Category
          <select name="category" value={form.category} onChange={handleChange}>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </label>
        <label>
          Date
          <input
            type="date" name="expense_date"
            value={form.expense_date} onChange={handleChange} required
          />
        </label>
      </div>
      <label>
        Description
        <input
          type="text" name="description" maxLength={255}
          value={form.description || ''} onChange={handleChange}
          placeholder="Optional"
        />
      </label>
      <div className="form-actions">
        <button type="submit" disabled={submitting}>
          {initialValue ? 'Save changes' : 'Add expense'}
        </button>
        {onCancel && (
          <button type="button" className="secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
