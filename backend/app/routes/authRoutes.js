const router = require('express').Router();
const authController          = require('../controllers/authController');
const { authenticate }        = require('../middleware/authMiddleware');
const { validate }            = require('../middleware/validate');
const { loginSchema, registerSchema } = require('../schemas/authSchema');

router.post('/register', validate(registerSchema), authController.register);
router.post('/login',    validate(loginSchema),    authController.login);

router.get('/me', authenticate, authController.getMe);

module.exports = router;
