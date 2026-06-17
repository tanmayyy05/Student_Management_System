const { validationResult } = require('express-validator');
const { HTTP_STATUS } = require('../constants/httpStatus');
const { ApiError } = require('../utils/ApiError');

const validateRequest = (req, _res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const details = errors.array().map((error) => ({
      field: error.path,
      message: error.msg,
      value: error.value
    }));

    return next(new ApiError(HTTP_STATUS.UNPROCESSABLE_ENTITY, 'Validation failed', details));
  }

  next();
};

module.exports = { validateRequest };
