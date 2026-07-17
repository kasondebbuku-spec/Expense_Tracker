import api from './client';
import { CATEGORIES } from './expenses';

export const BUDGET_CATEGORIES = [...CATEGORIES, 'Overall'];

export const listBudgets = (year, month) =>
  api.get('/budgets', { params: { year, month } }).then((r) => r.data.data);

export const setBudget = (data) =>
  api.post('/budgets', data).then((r) => r.data.data);

export const deleteBudget = (id) =>
  api.delete(`/budgets/${id}`).then((r) => r.data.data);

export const getBudgetStatus = (year, month) =>
  api.get('/budgets/status', { params: { year, month } }).then((r) => r.data.data);
