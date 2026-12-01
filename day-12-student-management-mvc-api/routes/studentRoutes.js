const express = require('express');
const {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent
} = require('../controllers/studentController');
const { validateStudentBody } = require('../middleware/validateRequest');

const router = express.Router();

router.route('/').get(getStudents).post(validateStudentBody, createStudent);
router.route('/:id').get(getStudentById).put(validateStudentBody, updateStudent).delete(deleteStudent);

module.exports = router;
