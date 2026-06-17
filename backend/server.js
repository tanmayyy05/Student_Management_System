const app = require('./src/app');
const { env } = require('./src/config/env');
const { pool } = require('./src/config/database');

const server = app.listen(env.port, () => {
  console.log(`Student Management API running on port ${env.port}`);
});

const shutdown = async () => {
  console.log('Shutting down API server');
  server.close(async () => {
    await pool.end();
    process.exit(0);
  });
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
