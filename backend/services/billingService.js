const { getQueue } = require('../config/bull');
const BillingPlan = require('../models/BillingPlan');
const Invoice = require('../models/Invoice');

async function getPlan(planName = 'standard') {
  let plan = await BillingPlan.findOne({ name: planName });
  if (!plan) {
    plan = await BillingPlan.create({
      name: 'standard',
      label: 'Standard Plan',
      ratePerRequest: 0.025,
      freeTier: 1000,
      description: 'Usage-based billing with a low per-request fee.'
    });
  }
  return plan;
}

async function queueBilling(apiKeyId, usageCount) {
  const plan = await getPlan();
  const amount = usageCount * plan.ratePerRequest;
  const queue = getQueue();
  await queue.add('billing-charge', { apiKeyId, amount });
}

async function getInvoice(apiKeyId) {
  const invoice = await Invoice.findOne({ apiKey: apiKeyId, status: 'pending' });
  return invoice || { amountDue: 0, status: 'pending' };
}

module.exports = { getPlan, queueBilling, getInvoice };
