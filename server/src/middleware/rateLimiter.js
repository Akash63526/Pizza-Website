const rateLimit = require('express-rate-limit');
const config = require('../config/env');

const isDev = config.env === 'development';

const apiLimiter = rateLimit({
  windowMs: config.rateLimit.windowMs || 15 * 60 * 1000,
  max: isDev ? 10000 : (config.rateLimit.max || 2000),
  message: {
    success: false,
    statusCode: 429,
    message: 'Too many requests from this IP, please try again later.',
  },
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => {
    // In development mode or local testing, bypass rate limit blocks
    if (isDev) return true;
    const ip = req.ip || req.connection?.remoteAddress || '';
    return ip === '127.0.0.1' || ip === '::1' || ip === '::ffff:127.0.0.1';
  },
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: isDev ? 1000 : 50,
  message: {
    success: false,
    statusCode: 429,
    message: 'Too many authentication attempts from this IP, please try again after 15 minutes',
  },
  standardHeaders: true,
  legacyHeaders: false,
  skip: () => isDev,
});

module.exports = {
  apiLimiter,
  authLimiter,
};
