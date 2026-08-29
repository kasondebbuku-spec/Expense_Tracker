import api from './client';
import { CATEGORIES } from '../lib/categories';

export { CATEGORIES };

export const listExpenses = (filters = {}) =>
  api.get('/expenses', { params: filters }).then((r) => ({
    items: r.data.data,
    meta: r.data.meta || {
      total: r.data.data?.length ?? 0,
      page: 1,
      limit: r.data.data?.length ?? 0,
      pages: 1,
    },
  }));

export const getExpense = (id) =>
  api.get(`/expenses/${id}`).then((r) => r.data.data);

export const createExpense = (data) =>
  api.post('/expenses', data).then((r) => r.data.data);

export const updateExpense = (id, data) =>
  api.put(`/expenses/${id}`, data).then((r) => r.data.data);

export const deleteExpense = (id) =>
  api.delete(`/expenses/${id}`).then((r) => r.data.data);
