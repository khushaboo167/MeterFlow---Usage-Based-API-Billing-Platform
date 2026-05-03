const { Queue, Worker, QueueScheduler } = require('bullmq');
const { getRedisClient } = require('./redis');
const Invoice = require('../models/Invoice');

const QUEUE_NAME = 'billing-queue';
let queue;

async function init() {
  const client = getRedisClient();
  const scheduler = new QueueScheduler(QUEUE_NAME, { connection: client });
  queue = new Queue(QUEUE_NAME, { connection: client });

  new Worker(
    QUEUE_NAME,
    async (job) => {
      const { apiKeyId, amount } = job.data;
      const invoice = await Invoice.findOneAndUpdate(
        { apiKey: apiKeyId, status: 'pending' },
        {
          $inc: { amountDue: amount },
          $set: { updatedAt: new Date() }
        },
        { upsert: true, new: true }
      );

      return invoice;
    },
    { connection: client }
  );

  console.log('Billing queue initialized');
}

function getQueue() {
  if (!queue) {
    throw new Error('Billing queue not initialized');
  }
  return queue;
}

module.exports = { init, getQueue };
