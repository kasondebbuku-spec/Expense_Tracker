import api from './client';

export const getWeeklyReport = (date) =>
  api.get('/reports/weekly', { params: date ? { date } : {} }).then((r) => r.data.data);

export const getMonthlyReport = (year, month) =>
  api.get('/reports/monthly', { params: { year, month } }).then((r) => r.data.data);
