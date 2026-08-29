const { AppError } = require('./errorHandler');

// In-memory sliding window. Fine for a single-process student API.
// Swap for Redis if the service is ever horizontally scaled.

const createRateLimiter = ({
  windowMs = 15 * 60 * 1000,
  max = 10,
  message = 'Too many requests, please try again later',
} = {}) => {
  const hits = new Map();

  return (req, _res, next) => {
    const key = req.ip || req.headers['x-forwarded-for'] || 'unknown';
    const now = Date.now();
    const recent = (hits.get(key) || []).filter((t) => now - t < windowMs);

    if (recent.length >= max) {
      return next(new AppError(message, 429));
    }

    recent.push(now);
    hits.set(key, recent);
    next();
  };
};

module.exports = { createRateLimiter };
