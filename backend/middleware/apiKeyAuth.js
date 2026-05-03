const ApiKey = require('../models/ApiKey');

async function apiKeyAuth(req, res, next) {
  const apiKey = req.header('x-api-key') || req.query.apiKey;
  if (!apiKey) {
    return res.status(401).json({ message: 'API key is required' });
  }

  const key = await ApiKey.findOne({ key: apiKey, active: true });
  if (!key) {
    return res.status(401).json({ message: 'Invalid or inactive API key' });
  }

  req.apiKey = key;
  next();
}

module.exports = apiKeyAuth;
