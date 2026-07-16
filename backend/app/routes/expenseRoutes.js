const router = require('express').Router();
const expenseController = require('../controllers/expenseController');
const { authenticate }  = require('../middleware/authMiddleware');
const { validate, validateQuery } = require('../middleware/validate');
const {
  createExpenseSchema,
  updateExpenseSchema,
  listExpenseQuerySchema,
} = require('../schemas/expenseSchema');

router.use(authenticate);

router.post('/', validate(createExpenseSchema), expenseController.create);
router.get('/',  validateQuery(listExpenseQuerySchema), expenseController.list);
router.put('/:id', validate(updateExpenseSchema), expenseController.update);
router.delete('/:id', expenseController.remove);

module.exports = router;
