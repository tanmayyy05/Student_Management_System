const { HTTP_STATUS } = require('../constants/httpStatus');
const { ApiError } = require('../utils/ApiError');

const notFoundHandler = (req, _res, next) => {
  next(new ApiError(HTTP_STATUS.NOT_FOUND, `Route ${req.originalUrl} was not found`));
};

module.exports = { notFoundHandler };
