const { Router } = require('express');
const studentController = require('../controllers/studentController');
const studentValidation = require('../validations/studentValidation');
const { validateRequest } = require('../middlewares/validateRequest');

const router = Router();

router.get('/', studentValidation.listStudents, validateRequest, studentController.listStudents);
router.get('/:id', studentValidation.idParam, validateRequest, studentController.getStudent);
router.post('/', studentValidation.createStudent, validateRequest, studentController.createStudent);
router.put('/:id', studentValidation.updateStudent, validateRequest, studentController.updateStudent);
router.delete('/:id', studentValidation.idParam, validateRequest, studentController.deleteStudent);

module.exports = router;
