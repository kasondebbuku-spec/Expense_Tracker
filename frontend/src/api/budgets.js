import api from './client';
import { BUDGET_CATEGORIES } from '../lib/categories';

export { BUDGET_CATEGORIES };

export const listBudgets = (year, month) =>
  api.get('/budgets', { params: { year, month } }).then((r) => r.data.data);

export const setBudget = (data) =>
  api.post('/budgets', data).then((r) => r.data.data);

export const copyPreviousBudgets = (year, month) =>
  api.post('/budgets/copy-previous', { year, month }).then((r) => r.data.data);

export const deleteBudget = (id) =>
  api.delete(`/budgets/${id}`).then((r) => r.data.data);

export const getBudgetStatus = (year, month) =>
  api.get('/budgets/status', { params: { year, month } }).then((r) => r.data.data);
