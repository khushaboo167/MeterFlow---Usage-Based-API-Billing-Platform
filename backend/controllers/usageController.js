const axios = require('axios');
const apiKeyAuth = require('../middleware/apiKeyAuth');
const rateLimiter = require('../middleware/rateLimiter');
const { recordUsage } = require('../services/apiKeyService');
const { queueBilling, getPlan, getInvoice } = require('../services/billingService');

function usageRoutes(io) {
  const router = require('express').Router();

  router.use(apiKeyAuth);
  router.use(rateLimiter(60));

  router.post('/track', async (req, res, next) => {
    try {
      const { targetUrl, method = 'GET', payload } = req.body;
      const endpoint = targetUrl || '/api/usage/track';
      const plan = await getPlan(req.apiKey.billingPlan);
      const cost = plan.ratePerRequest;
      const response = targetUrl
        ? await axios({ url: targetUrl, method, data: payload, timeout: 10000 })
        : { data: { message: 'usage recorded' } };

      await recordUsage(req.apiKey, endpoint, method, cost, req.ip);
      await queueBilling(req.apiKey._id, 1);
      io.emit('usage:update', { apiKey: req.apiKey.key, endpoint, cost });

      res.json({ data: response.data, usage: { endpoint, cost } });
    } catch (error) {
      next(error);
    }
  });

  router.get('/statements', async (req, res, next) => {
    try {
      const invoice = await getInvoice(req.apiKey._id);
      res.json(invoice);
    } catch (error) {
      next(error);
    }
  });

  return router;
}

module.exports = usageRoutes;
