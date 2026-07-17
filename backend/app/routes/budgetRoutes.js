const router = require('express').Router();
const budgetController = require('../controllers/budgetController');
const { authenticate }  = require('../middleware/authMiddleware');
const { validate, validateQuery } = require('../middleware/validate');
const { setBudgetSchema, budgetQuerySchema } = require('../schemas/budgetSchema');

router.use(authenticate);

router.post('/', validate(setBudgetSchema), budgetController.set);
router.get('/', validateQuery(budgetQuerySchema), budgetController.list);
router.get('/status', validateQuery(budgetQuerySchema), budgetController.status);
router.delete('/:id', budgetController.remove);

module.exports = router;
