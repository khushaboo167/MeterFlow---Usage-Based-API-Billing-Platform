const crypto = require('crypto');
const ApiKey = require('../models/ApiKey');
const UsageRecord = require('../models/UsageRecord');

function generateKey() {
  return crypto.randomBytes(24).toString('hex');
}

async function createApiKey(ownerId, label = 'Default API Key') {
  const key = generateKey();
  const apiKey = new ApiKey({ owner: ownerId, key, label });
  await apiKey.save();
  return apiKey;
}

async function listKeys(ownerId) {
  return ApiKey.find({ owner: ownerId }).sort({ createdAt: -1 });
}

async function recordUsage(apiKey, endpoint, method, cost, ip, status = 'success') {
  const record = new UsageRecord({
    apiKey: apiKey._id,
    endpoint,
    method,
    cost,
    ip,
    status
  });
  apiKey.usageCount += 1;
  await Promise.all([record.save(), apiKey.save()]);
  return record;
}

module.exports = { generateKey, createApiKey, listKeys, recordUsage };
