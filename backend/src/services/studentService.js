const studentRepository = require('../repositories/studentRepository');
const { HTTP_STATUS } = require('../constants/httpStatus');
const { ApiError } = require('../utils/ApiError');
const { buildPaginationMeta } = require('../utils/pagination');

const ensureUniqueEmail = async (email, currentStudentId = null) => {
  const existingStudent = await studentRepository.findByEmail(email);

  if (existingStudent && Number(existingStudent.id) !== Number(currentStudentId)) {
    throw new ApiError(HTTP_STATUS.CONFLICT, 'Email is already registered to another student');
  }
};

const getStudents = async (pagination, filters) => {
  const { students, totalRecords } = await studentRepository.findAll({
    ...pagination,
    ...filters
  });

  return {
    students,
    pagination: buildPaginationMeta({
      currentPage: pagination.currentPage,
      limit: pagination.limit,
      totalRecords
    })
  };
};

const getStudentById = async (id) => {
  const student = await studentRepository.findById(id);

  if (!student) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Student was not found');
  }

  return student;
};

const createStudent = async (student) => {
  await ensureUniqueEmail(student.email);
  return studentRepository.create(student);
};

const updateStudent = async (id, student) => {
  await getStudentById(id);
  await ensureUniqueEmail(student.email, id);

  return studentRepository.update(id, student);
};

const deleteStudent = async (id) => {
  await getStudentById(id);
  await studentRepository.remove(id);
};

module.exports = { getStudents, getStudentById, createStudent, updateStudent, deleteStudent };
