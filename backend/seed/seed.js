const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const connectDatabase = require('../config/db');
const User = require('../models/User');
const BillingPlan = require('../models/BillingPlan');

dotenv.config();

async function seed() {
  await connectDatabase();

  const adminEmail = 'admin@meterflow.local';
  const existing = await User.findOne({ email: adminEmail });
  if (!existing) {
    const passwordHash = await bcrypt.hash('Password123!', 10);
    await User.create({ name: 'MeterFlow Admin', email: adminEmail, passwordHash, role: 'admin' });
    console.log('Created admin user:', adminEmail, 'password: Password123!');
  }

  const planExists = await BillingPlan.findOne({ name: 'standard' });
  if (!planExists) {
    await BillingPlan.create({
      name: 'standard',
      label: 'Standard Plan',
      ratePerRequest: 0.025,
      freeTier: 1000,
      description: 'Usage-based billing with a small per-request fee.'
    });
    console.log('Created standard billing plan');
  }

  console.log('Seed complete');
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
