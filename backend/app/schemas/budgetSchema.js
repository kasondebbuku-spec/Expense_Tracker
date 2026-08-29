const Joi = require('joi');
const { BUDGET_CATEGORIES } = require('../constants/categories');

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

const copyBudgetSchema = Joi.object({
  year:  Joi.number().integer().min(2000).max(2100).required(),
  month: Joi.number().integer().min(1).max(12).required(),
});

module.exports = {
  BUDGET_CATEGORIES,
  setBudgetSchema,
  budgetQuerySchema,
  copyBudgetSchema,
};
