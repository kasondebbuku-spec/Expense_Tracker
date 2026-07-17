const Joi = require('joi');
const { CATEGORIES } = require('./expenseSchema');

const BUDGET_CATEGORIES = [...CATEGORIES, 'Overall'];

const setBudgetSchema = Joi.object({
  category: Joi.string().valid(...BUDGET_CATEGORIES).required(),
  year:     Joi.number().integer().min(2000).max(2100).required(),
  month:    Joi.number().integer().min(1).max(12).required(),
  amount:   Joi.number().positive().precision(2).required(),
});

const budgetQuerySchema = Joi.object({
  year:  Joi.number().integer().min(2000).max(2100).required(),
  month: Joi.number().integer().min(1).max(12).required(),
});

module.exports = { BUDGET_CATEGORIES, setBudgetSchema, budgetQuerySchema };
