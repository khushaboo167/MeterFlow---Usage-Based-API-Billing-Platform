const router = require('express').Router();
const authenticate = require('../middleware/authMiddleware');
const { createKey, getKeys, deleteKey } = require('../controllers/apiController');

router.use(authenticate);
router.get('/', getKeys);
router.post('/', createKey);
router.delete('/:id', deleteKey);

module.exports = router;
