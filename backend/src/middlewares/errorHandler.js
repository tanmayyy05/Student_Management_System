const { HTTP_STATUS } = require('../constants/httpStatus');

const getDatabaseError = (error) => {
  if (error.code === '23505') {
    return {
      statusCode: HTTP_STATUS.CONFLICT,
      message: 'A record with the same unique value already exists'
    };
  }

  if (error.code === '23503') {
    return {
      statusCode: HTTP_STATUS.BAD_REQUEST,
      message: 'Referenced record does not exist'
    };
  }

  if (error.code === '23514') {
    return {
      statusCode: HTTP_STATUS.BAD_REQUEST,
      message: 'Database constraint violation'
    };
  }

  return null;
};

const errorHandler = (error, _req, res, _next) => {
  const databaseError = getDatabaseError(error);
  const statusCode = databaseError?.statusCode || error.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR;
  const message = databaseError?.message || error.message || 'Internal server error';

  res.status(statusCode).json({
    success: false,
    message,
    errors: error.details || [],
    stack: process.env.NODE_ENV === 'production' ? undefined : error.stack
  });
};

module.exports = { errorHandler };
