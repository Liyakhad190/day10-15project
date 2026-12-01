const Student = require('../models/Student');

const getStudents = async (req, res, next) => {
  try {
    const students = await Student.find().sort('-createdAt');
    res.status(200).json({ count: students.length, data: students });
  } catch (err) {
    next(err);
  }
};

const createStudent = async (req, res, next) => {
  try {
    const student = await Student.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json({ data: student });
  } catch (err) {
    next(err);
  }
};

const deleteStudent = async (req, res, next) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.status(200).json({ message: 'Student deleted', data: student });
  } catch (err) {
    next(err);
  }
};

module.exports = { getStudents, createStudent, deleteStudent };
