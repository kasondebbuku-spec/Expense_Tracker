const router = require('express').Router();
const authController          = require('../controllers/authController');
const { authenticate }        = require('../middleware/authMiddleware');
const { validate }            = require('../middleware/validate');
const { createRateLimiter }   = require('../middleware/rateLimit');
const { loginSchema, registerSchema } = require('../schemas/authSchema');

const authLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: 'Too many login attempts, please try again in a few minutes',
});

router.post('/register', authLimiter, validate(registerSchema), authController.register);
router.post('/login',    authLimiter, validate(loginSchema),    authController.login);

router.get('/me', authenticate, authController.getMe);

module.exports = router;
