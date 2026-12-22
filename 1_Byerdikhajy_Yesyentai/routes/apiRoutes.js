const express = require('express');
const assignmentController = require('../controllers/assignmentController');
const courseController = require('../controllers/courseController');
const infoController = require('../controllers/infoController');

const router = express.Router();

router.get('/assignments', assignmentController.getAll);
router.get('/assignments/:id', assignmentController.getOne);
router.post('/assignments', assignmentController.create);
router.put('/assignments/:id', assignmentController.update);
router.delete('/assignments/:id', assignmentController.remove);

router.get('/courses', courseController.getAll);
router.get('/info', infoController.showInfo);
router.get('/external', infoController.showHolidays);

module.exports = router;
