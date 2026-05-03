const jwt = require('jsonwebtoken');

function authenticate(req, res, next) {
  const authHeader = req.header('authorization');
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) {
    return res.status(401).json({ message: 'Authentication token required' });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'supersecretkey');
    req.user = payload;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid auth token' });
  }
}

module.exports = authenticate;
