const mongoose = require('mongoose');

const invoiceSchema = new mongoose.Schema({
  apiKey: { type: mongoose.Schema.Types.ObjectId, ref: 'ApiKey', required: true },
  amountDue: { type: Number, default: 0 },
  periodStart: { type: Date, default: () => new Date() },
  periodEnd: { type: Date, default: () => new Date(Date.now() + 1000 * 60 * 60 * 24 * 30) },
  status: { type: String, enum: ['pending', 'paid', 'overdue'], default: 'pending' },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Invoice', invoiceSchema);
