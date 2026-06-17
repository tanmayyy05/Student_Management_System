const studentService = require('../services/studentService');
const { HTTP_STATUS } = require('../constants/httpStatus');
const { successResponse } = require('../utils/apiResponse');
const { getPagination } = require('../utils/pagination');

const listStudents = async (req, res, next) => {
  try {
    const paginationInput = getPagination(req.query);
    const { students, pagination } = await studentService.getStudents(paginationInput, {
      search: req.query.search,
      sortBy: req.query.sortBy,
      sortOrder: req.query.sortOrder
    });

    successResponse(res, HTTP_STATUS.OK, 'Students fetched successfully', students, { pagination });
  } catch (error) {
    next(error);
  }
};

const getStudent = async (req, res, next) => {
  try {
    const student = await studentService.getStudentById(req.params.id);
    successResponse(res, HTTP_STATUS.OK, 'Student fetched successfully', student);
  } catch (error) {
    next(error);
  }
};

const createStudent = async (req, res, next) => {
  try {
    const student = await studentService.createStudent(req.body);
    successResponse(res, HTTP_STATUS.CREATED, 'Student created successfully', student);
  } catch (error) {
    next(error);
  }
};

const updateStudent = async (req, res, next) => {
  try {
    const student = await studentService.updateStudent(req.params.id, req.body);
    successResponse(res, HTTP_STATUS.OK, 'Student updated successfully', student);
  } catch (error) {
    next(error);
  }
};

const deleteStudent = async (req, res, next) => {
  try {
    await studentService.deleteStudent(req.params.id);
    successResponse(res, HTTP_STATUS.OK, 'Student deleted successfully', { id: Number(req.params.id) });
  } catch (error) {
    next(error);
  }
};

module.exports = { listStudents, getStudent, createStudent, updateStudent, deleteStudent };
