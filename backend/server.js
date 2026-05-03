const express = require('express');
const http = require('http');
const cors = require('cors');
const morgan = require('morgan');
const socketIo = require('socket.io');
const dotenv = require('dotenv');
const connectDatabase = require('./config/db');
const { createRedisClient } = require('./config/redis');
const billingQueue = require('./config/bull');
const authRoutes = require('./routes/auth');
const apiRoutes = require('./routes/api');
const usageRoutes = require('./routes/usage');
const billingRoutes = require('./routes/billing');
const errorHandler = require('./middleware/errorHandler');

dotenv.config();
const app = express();
const server = http.createServer(app);
const io = new socketIo.Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    methods: ['GET', 'POST']
  }
});

app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/auth', authRoutes);
app.use('/api/keys', apiRoutes);
app.use('/api/usage', usageRoutes(io));
app.use('/api/billing', billingRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 4000;

async function start() {
  await connectDatabase();
  await createRedisClient();
  billingQueue.init();

  io.on('connection', (socket) => {
    console.log('Socket connected:', socket.id);
  });

  server.listen(PORT, () => {
    console.log(`MeterFlow backend running on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
