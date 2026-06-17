const { body, param, query } = require('express-validator');

const phonePattern = /^[0-9+\-\s()]{7,20}$/;
const genders = ['Male', 'Female', 'Other'];

const idParam = [
  param('id').isInt({ min: 1 }).withMessage('ID must be a positive integer')
];

const listStudents = [
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
  query('search').optional().trim().isLength({ max: 100 }).withMessage('Search can be at most 100 characters'),
  query('sortBy').optional().isIn(['full_name', 'email', 'age', 'created_at']).withMessage('Invalid sort field'),
  query('sortOrder').optional().isIn(['asc', 'desc']).withMessage('Sort order must be asc or desc')
];

const createStudent = [
  body('full_name').trim().notEmpty().withMessage('Full name is required').isLength({ min: 2, max: 120 }).withMessage('Full name must be 2 to 120 characters'),
  body('email').trim().isEmail().withMessage('A valid email is required').normalizeEmail(),
  body('phone').trim().matches(phonePattern).withMessage('Phone number must be 7 to 20 valid phone characters'),
  body('age').isInt({ min: 5, max: 100 }).withMessage('Age must be between 5 and 100'),
  body('gender').isIn(genders).withMessage('Gender must be Male, Female, or Other')
];

const updateStudent = [
  ...idParam,
  ...createStudent
];

module.exports = { idParam, listStudents, createStudent, updateStudent };
