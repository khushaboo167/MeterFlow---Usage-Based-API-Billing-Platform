const { getRedisClient } = require('../config/redis');

function rateLimiter(limitWindowSeconds = 60) {
  return async function (req, res, next) {
    const apiKey = req.apiKey;
    if (!apiKey) {
      return res.status(500).json({ message: 'Rate limiter needs API key middleware first' });
    }

    const redis = getRedisClient();
    const key = `rate:${apiKey.key}`;
    const total = await redis.incr(key);
    if (total === 1) {
      await redis.expire(key, limitWindowSeconds);
    }

    if (total > apiKey.rateLimit) {
      return res.status(429).json({ message: 'Rate limit exceeded' });
    }

    next();
  };
}

module.exports = rateLimiter;
