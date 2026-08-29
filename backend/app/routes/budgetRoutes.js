const router = require('express').Router();
const budgetController = require('../controllers/budgetController');
const { authenticate }  = require('../middleware/authMiddleware');
const { validate, validateQuery, validateParams } = require('../middleware/validate');
const {
  setBudgetSchema,
  budgetQuerySchema,
  copyBudgetSchema,
} = require('../schemas/budgetSchema');
const { idParamSchema } = require('../schemas/paramsSchema');

router.use(authenticate);

router.post('/', validate(setBudgetSchema), budgetController.set);
router.post('/copy-previous', validate(copyBudgetSchema), budgetController.copyPrevious);
router.get('/', validateQuery(budgetQuerySchema), budgetController.list);
router.get('/status', validateQuery(budgetQuerySchema), budgetController.status);
router.delete('/:id', validateParams(idParamSchema), budgetController.remove);

module.exports = router;
