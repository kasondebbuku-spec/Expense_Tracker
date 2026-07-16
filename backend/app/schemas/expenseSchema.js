const Joi = require('joi');

const CATEGORIES = [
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

const createExpenseSchema = Joi.object({
  amount:       Joi.number().positive().precision(2).required(),
  category:     Joi.string().valid(...CATEGORIES).required(),
  description:  Joi.string().max(255).allow('', null),
  expense_date: Joi.date().iso().required(),
});

const updateExpenseSchema = Joi.object({
  amount:       Joi.number().positive().precision(2),
  category:     Joi.string().valid(...CATEGORIES),
  description:  Joi.string().max(255).allow('', null),
  expense_date: Joi.date().iso(),
}).min(1);

const listExpenseQuerySchema = Joi.object({
  from:     Joi.date().iso(),
  to:       Joi.date().iso(),
  category: Joi.string().valid(...CATEGORIES),
});

module.exports = {
  CATEGORIES,
  createExpenseSchema,
  updateExpenseSchema,
  listExpenseQuerySchema,
};
