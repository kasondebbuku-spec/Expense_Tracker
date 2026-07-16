const router = require('express').Router();
const reportController = require('../controllers/reportController');
const { authenticate }  = require('../middleware/authMiddleware');
const { validateQuery } = require('../middleware/validate');
const {
  weeklyReportQuerySchema,
  monthlyReportQuerySchema,
} = require('../schemas/reportSchema');

router.use(authenticate);

router.get('/weekly',  validateQuery(weeklyReportQuerySchema),  reportController.weekly);
router.get('/monthly', validateQuery(monthlyReportQuerySchema), reportController.monthly);

module.exports = router;
