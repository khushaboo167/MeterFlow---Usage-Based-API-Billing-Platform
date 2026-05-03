const mongoose = require('mongoose');

const billingPlanSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  label: { type: String, required: true },
  ratePerRequest: { type: Number, required: true },
  freeTier: { type: Number, default: 1000 },
  description: { type: String }
});

module.exports = mongoose.model('BillingPlan', billingPlanSchema);
