const router = require('express').Router();
const authenticate = require('../middleware/authMiddleware');
const { getSummary, getInvoices } = require('../controllers/billingController');

router.use(authenticate);
router.get('/summary', getSummary);
router.get('/invoices', getInvoices);

module.exports = router;
