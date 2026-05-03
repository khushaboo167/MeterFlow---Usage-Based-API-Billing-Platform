const mongoose = require('mongoose');

const apiKeySchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  label: { type: String, default: 'Default API Key' },
  key: { type: String, required: true, unique: true },
  active: { type: Boolean, default: true },
  rateLimit: { type: Number, default: 100 },
  billingPlan: { type: String, default: 'standard' },
  createdAt: { type: Date, default: Date.now },
  usageCount: { type: Number, default: 0 }
});

module.exports = mongoose.model('ApiKey', apiKeySchema);
