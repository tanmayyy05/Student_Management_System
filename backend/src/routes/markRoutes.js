const { Router } = require('express');
const markController = require('../controllers/markController');
const markValidation = require('../validations/markValidation');
const { validateRequest } = require('../middlewares/validateRequest');

const router = Router();

router.post('/', markValidation.createMark, validateRequest, markController.createMark);
router.put('/:id', markValidation.updateMark, validateRequest, markController.updateMark);
router.delete('/:id', markValidation.idParam, validateRequest, markController.deleteMark);

module.exports = router;
