import api from './client';

export const listExpenses = (filters = {}) =>
  api.get('/expenses', { params: filters }).then((r) => r.data.data);

export const createExpense = (data) =>
  api.post('/expenses', data).then((r) => r.data.data);

export const updateExpense = (id, data) =>
  api.put(`/expenses/${id}`, data).then((r) => r.data.data);

export const deleteExpense = (id) =>
  api.delete(`/expenses/${id}`).then((r) => r.data.data);

export const CATEGORIES = [
  'Food',
  'Transport',
  'Rent',
  'Utilities',
  'Books & Supplies',
  'Entertainment',
  'Health',
  'Savings',
  'Other',
];
