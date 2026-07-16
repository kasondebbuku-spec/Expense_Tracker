const Joi = require('joi');

const weeklyReportQuerySchema = Joi.object({
  date: Joi.date().iso(),
});

const monthlyReportQuerySchema = Joi.object({
  year:  Joi.number().integer().min(2000).max(2100),
  month: Joi.number().integer().min(1).max(12),
});

module.exports = { weeklyReportQuerySchema, monthlyReportQuerySchema };
