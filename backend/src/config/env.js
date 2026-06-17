require('dotenv').config();

const env = {
  port: Number(process.env.PORT || 5000),
  nodeEnv: process.env.NODE_ENV || 'development',
  databaseUrl: process.env.DATABASE_URL || 'postgres://postgres:postgres@localhost:5432/student_management',
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173'
};

module.exports = { env };
