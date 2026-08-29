// Single source of truth for spend categories.
// Schemas, services, and the public /api/meta/categories endpoint all read from here.

const EXPENSE_CATEGORIES = [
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

const OVERALL_BUDGET = 'Overall';

const BUDGET_CATEGORIES = [...EXPENSE_CATEGORIES, OVERALL_BUDGET];

module.exports = {
  EXPENSE_CATEGORIES,
  BUDGET_CATEGORIES,
  OVERALL_BUDGET,
};
