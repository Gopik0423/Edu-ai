const rateLimit = require('express-rate-limit');
const logger = require('../utils/logger');

const createLimiter = (windowMs, max, message) => {
  return rateLimit({
    windowMs,
    max,
    message: { success: false, message },
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res, next, options) => {
      logger.warn(`Rate limit exceeded for IP: ${req.ip} on ${req.originalUrl}`);
      res.status(429).json(options.message);
    },
  });
};

// General API rate limiter: 100 requests per 15 minutes
const globalLimiter = createLimiter(
  15 * 60 * 1000,
  100,
  'Too many requests from this IP. Please try again after 15 minutes.'
);

// Auth rate limiter: 10 attempts per 15 minutes
const authLimiter = createLimiter(
  15 * 60 * 1000,
  10,
  'Too many authentication attempts. Please try again after 15 minutes.'
);

// AI content generation: 20 per 15 minutes per user
const aiLimiter = createLimiter(
  15 * 60 * 1000,
  parseInt(process.env.AI_RATE_LIMIT_MAX) || 20,
  'AI generation limit reached. Please wait before generating more content.'
);

module.exports = { globalLimiter, authLimiter, aiLimiter };
