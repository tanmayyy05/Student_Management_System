const markService = require('../services/markService');
const { HTTP_STATUS } = require('../constants/httpStatus');
const { successResponse } = require('../utils/apiResponse');

const createMark = async (req, res, next) => {
  try {
    const mark = await markService.createMark(req.body);
    successResponse(res, HTTP_STATUS.CREATED, 'Mark created successfully', mark);
  } catch (error) {
    next(error);
  }
};

const updateMark = async (req, res, next) => {
  try {
    const mark = await markService.updateMark(req.params.id, req.body);
    successResponse(res, HTTP_STATUS.OK, 'Mark updated successfully', mark);
  } catch (error) {
    next(error);
  }
};

const deleteMark = async (req, res, next) => {
  try {
    await markService.deleteMark(req.params.id);
    successResponse(res, HTTP_STATUS.OK, 'Mark deleted successfully', { id: Number(req.params.id) });
  } catch (error) {
    next(error);
  }
};

module.exports = { createMark, updateMark, deleteMark };
