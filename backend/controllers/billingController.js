const { getInvoice } = require('../services/billingService');
const Invoice = require('../models/Invoice');
const ApiKey = require('../models/ApiKey');

async function getSummary(req, res, next) {
  try {
    const apiKeyString = req.query.apiKey;
    if (!apiKeyString) {
      return res.status(400).json({ message: 'apiKey query parameter is required' });
    }

    const apiKey = await ApiKey.findOne({ key: apiKeyString, active: true });
    if (!apiKey) {
      return res.status(404).json({ message: 'API key not found' });
    }

    const invoice = await getInvoice(apiKey._id);
    res.json(invoice);
  } catch (err) {
    next(err);
  }
}

async function getInvoices(req, res, next) {
  try {
    const invoices = await Invoice.find().sort({ updatedAt: -1 }).limit(20);
    res.json(invoices);
  } catch (err) {
    next(err);
  }
}

module.exports = { getSummary, getInvoices };
