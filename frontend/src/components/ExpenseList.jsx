import { useState } from 'react';
import ExpenseForm from './ExpenseForm';

const formatAmount = (amount) => `K${Number(amount).toFixed(2)}`;

export default function ExpenseList({ expenses, onUpdate, onDelete }) {
  const [editingId, setEditingId] = useState(null);

  if (!expenses.length) {
    return <p className="empty-state">No expenses recorded for this filter yet.</p>;
  }

  return (
    <table className="expense-table">
      <thead>
        <tr>
          <th>Date</th>
          <th>Category</th>
          <th>Description</th>
          <th>Amount</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {expenses.map((expense) => (
          editingId === expense.expense_id ? (
            <tr key={expense.expense_id}>
              <td colSpan={5}>
                <ExpenseForm
                  initialValue={{
                    amount: expense.amount,
                    category: expense.category,
                    description: expense.description || '',
                    expense_date: expense.expense_date,
                  }}
                  onSubmit={async (data) => {
                    await onUpdate(expense.expense_id, data);
                    setEditingId(null);
                  }}
                  onCancel={() => setEditingId(null)}
                />
              </td>
            </tr>
          ) : (
            <tr key={expense.expense_id}>
              <td>{expense.expense_date}</td>
              <td><span className="category-pill">{expense.category}</span></td>
              <td>{expense.description || '—'}</td>
              <td className="amount-cell">{formatAmount(expense.amount)}</td>
              <td className="row-actions">
                <button onClick={() => setEditingId(expense.expense_id)}>Edit</button>
                <button className="danger" onClick={() => onDelete(expense.expense_id)}>Delete</button>
              </td>
            </tr>
          )
        ))}
      </tbody>
    </table>
  );
}
