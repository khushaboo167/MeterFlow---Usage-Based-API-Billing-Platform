const { createApiKey, listKeys } = require('../services/apiKeyService');
const ApiKey = require('../models/ApiKey');

async function createKey(req, res) {
  const ownerId = req.user.id;
  const { label } = req.body;
  const apiKey = await createApiKey(ownerId, label || 'Default API Key');
  res.json(apiKey);
}

async function getKeys(req, res) {
  const ownerId = req.user.id;
  const keys = await listKeys(ownerId);
  res.json(keys);
}

async function deleteKey(req, res) {
  const { id } = req.params;
  const key = await ApiKey.findOneAndUpdate({ _id: id, owner: req.user.id }, { active: false }, { new: true });
  if (!key) {
    return res.status(404).json({ message: 'API key not found' });
  }
  res.json({ message: 'API key deactivated', key });
}

module.exports = { createKey, getKeys, deleteKey };
