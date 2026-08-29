const router = require('express').Router();
const expenseController = require('../controllers/expenseController');
const { authenticate }  = require('../middleware/authMiddleware');
const { validate, validateQuery, validateParams } = require('../middleware/validate');
const {
  createExpenseSchema,
  updateExpenseSchema,
  listExpenseQuerySchema,
} = require('../schemas/expenseSchema');
const { idParamSchema } = require('../schemas/paramsSchema');

router.use(authenticate);

router.post('/', validate(createExpenseSchema), expenseController.create);
router.get('/',  validateQuery(listExpenseQuerySchema), expenseController.list);
router.get('/:id', validateParams(idParamSchema), expenseController.getOne);
router.put('/:id', validateParams(idParamSchema), validate(updateExpenseSchema), expenseController.update);
router.delete('/:id', validateParams(idParamSchema), expenseController.remove);

module.exports = router;
