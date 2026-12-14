const http = require('http');
const app = require('./app');
const config = require('./config/env'); // Nodemon restart trigger
const connectDB = require('./config/db');
const logger = require('./utils/logger');
const ensureDefaultUsers = require('./utils/ensureDefaultUsers');
const initSocket = require('./config/socket');

const server = http.createServer(app);

// Initialize Socket.io
try {
  const io = initSocket(server);
  app.set('io', io);
  global.io = io;
} catch (socketErr) {
  logger.warn('Socket initialization notice: ' + socketErr.message);
}

// Connect to MongoDB, start cron jobs, and start server
connectDB().then(async () => {
  // Ensure default admin and demo users exist in the database
  await ensureDefaultUsers();

  // Initialize scheduled cron jobs (hourly inventory threshold check)
  require('./jobs/cronJobs');

  server.listen(config.port, () => {
    logger.info(`Server listening on port ${config.port} in ${config.env} mode`);
  });
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  logger.error('UNCAUGHT EXCEPTION! 💥', { message: err.message, stack: err.stack });
  if (config.env === 'production') {
    process.exit(1);
  }
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  logger.error('UNHANDLED REJECTION! 💥', { message: err?.message || err, stack: err?.stack });
  if (config.env === 'production') {
    server.close(() => {
      process.exit(1);
    });
  }
});

// Graceful shutdown on SIGTERM
process.on('SIGTERM', () => {
  logger.info('👋 SIGTERM RECEIVED. Shutting down gracefully');
  server.close(() => {
    logger.info('💥 Process terminated!');
  });
});
