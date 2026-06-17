const markRepository = require('../repositories/markRepository');
const studentRepository = require('../repositories/studentRepository');
const { HTTP_STATUS } = require('../constants/httpStatus');
const { ApiError } = require('../utils/ApiError');

const ensureStudentExists = async (studentId) => {
  const student = await studentRepository.findById(studentId);

  if (!student) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Student was not found');
  }
};

const getMarkById = async (id) => {
  const mark = await markRepository.findById(id);

  if (!mark) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Mark record was not found');
  }

  return mark;
};

const createMark = async (mark) => {
  await ensureStudentExists(mark.student_id);
  return markRepository.create(mark);
};

const updateMark = async (id, mark) => {
  await getMarkById(id);
  return markRepository.update(id, mark);
};

const deleteMark = async (id) => {
  await getMarkById(id);
  await markRepository.remove(id);
};

module.exports = { createMark, updateMark, deleteMark };
