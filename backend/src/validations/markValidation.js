const { body, param } = require('express-validator');

const idParam = [
  param('id').isInt({ min: 1 }).withMessage('ID must be a positive integer')
];

const createMark = [
  body('student_id').isInt({ min: 1 }).withMessage('Student ID must be a positive integer'),
  body('subject_name').trim().notEmpty().withMessage('Subject is required').isLength({ min: 2, max: 100 }).withMessage('Subject must be 2 to 100 characters'),
  body('marks_obtained').isInt({ min: 0 }).withMessage('Marks obtained must be zero or higher'),
  body('total_marks').isInt({ min: 1, max: 1000 }).withMessage('Total marks must be between 1 and 1000'),
  body('marks_obtained').custom((value, { req }) => Number(value) <= Number(req.body.total_marks)).withMessage('Marks obtained cannot exceed total marks')
];

const updateMark = [
  ...idParam,
  body('subject_name').trim().notEmpty().withMessage('Subject is required').isLength({ min: 2, max: 100 }).withMessage('Subject must be 2 to 100 characters'),
  body('marks_obtained').isInt({ min: 0 }).withMessage('Marks obtained must be zero or higher'),
  body('total_marks').isInt({ min: 1, max: 1000 }).withMessage('Total marks must be between 1 and 1000'),
  body('marks_obtained').custom((value, { req }) => Number(value) <= Number(req.body.total_marks)).withMessage('Marks obtained cannot exceed total marks')
];

module.exports = { idParam, createMark, updateMark };
