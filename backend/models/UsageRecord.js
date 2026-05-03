const mongoose = require('mongoose');

const usageRecordSchema = new mongoose.Schema({
  apiKey: { type: mongoose.Schema.Types.ObjectId, ref: 'ApiKey', required: true },
  endpoint: { type: String, required: true },
  method: { type: String, required: true },
  status: { type: String, default: 'success' },
  cost: { type: Number, default: 0.01 },
  ip: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('UsageRecord', usageRecordSchema);
