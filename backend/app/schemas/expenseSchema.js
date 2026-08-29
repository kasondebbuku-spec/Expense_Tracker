const Joi = require('joi');
const { EXPENSE_CATEGORIES } = require('../constants/categories');

const createExpenseSchema = Joi.object({
  amount:       Joi.number().positive().precision(2).required(),
  category:     Joi.string().valid(...EXPENSE_CATEGORIES).required(),
  description:  Joi.string().max(255).allow('', null),
  expense_date: Joi.date().iso().required(),
});

const updateExpenseSchema = Joi.object({
  amount:       Joi.number().positive().precision(2),
  category:     Joi.string().valid(...EXPENSE_CATEGORIES),
  description:  Joi.string().max(255).allow('', null),
  expense_date: Joi.date().iso(),
}).min(1);

const listExpenseQuerySchema = Joi.object({
  from:     Joi.date().iso(),
  to:       Joi.date().iso(),
  category: Joi.string().valid(...EXPENSE_CATEGORIES),
  q:        Joi.string().max(100).allow(''),
  page:     Joi.number().integer().min(1).default(1),
  limit:    Joi.number().integer().min(1).max(100).default(100),
});

module.exports = {
  CATEGORIES: EXPENSE_CATEGORIES,
  createExpenseSchema,
  updateExpenseSchema,
  listExpenseQuerySchema,
};
