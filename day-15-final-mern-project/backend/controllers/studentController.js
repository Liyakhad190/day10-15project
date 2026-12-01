const Student = require('../models/Student');

const getStudents = async (req, res, next) => {
  try {
    const { search, course, status, page = 1, limit = 8 } = req.query;
    const filter = {};

    if (course) filter.course = new RegExp(course, 'i');
    if (status) filter.status = status;
    if (search) {
      const regex = new RegExp(search, 'i');
      filter.$or = [{ name: regex }, { email: regex }, { rollNumber: regex }];
    }

    const pageNum = Math.max(1, Number(page) || 1);
    const limitNum = Math.min(50, Math.max(1, Number(limit) || 8));
    const skip = (pageNum - 1) * limitNum;

    const [students, total] = await Promise.all([
      Student.find(filter).sort('-createdAt').skip(skip).limit(limitNum),
      Student.countDocuments(filter)
    ]);

    res.json({
      total,
      page: pageNum,
      totalPages: Math.max(1, Math.ceil(total / limitNum)),
      data: students
    });
  } catch (err) {
    next(err);
  }
};

const createStudent = async (req, res, next) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json({ data: student });
  } catch (err) {
    next(err);
  }
};

const updateStudent = async (req, res, next) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!student) return res.status(404).json({ error: 'Student not found' });
    res.json({ data: student });
  } catch (err) {
    next(err);
  }
};

const deleteStudent = async (req, res, next) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ error: 'Student not found' });
    res.json({ message: 'Student deleted' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getStudents, createStudent, updateStudent, deleteStudent };
