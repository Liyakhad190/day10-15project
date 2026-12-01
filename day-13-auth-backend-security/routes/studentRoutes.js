const express = require('express');
const { getStudents, createStudent, deleteStudent } = require('../controllers/studentController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

// All student routes require authentication
router.use(protect);

router.get('/', getStudents);
router.post('/', authorizeRoles('admin'), createStudent);
router.delete('/:id', authorizeRoles('admin'), deleteStudent);

module.exports = router;
