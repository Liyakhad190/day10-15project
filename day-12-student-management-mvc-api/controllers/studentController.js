const Student = require('../models/Student');

// GET /api/students?search=&course=&year=&status=&page=1&limit=10&sort=-createdAt
const getStudents = async (req, res, next) => {
  try {
    const {
      search,
      course,
      year,
      status,
      page = 1,
      limit = 10,
      sort = '-createdAt'
    } = req.query;

    const filter = {};
    if (course) filter.course = new RegExp(`^${course}$`, 'i');
    if (year) filter.year = Number(year);
    if (status) filter.status = status;

    if (search) {
      const regex = new RegExp(search, 'i');
      filter.$or = [{ name: regex }, { email: regex }, { rollNumber: regex }];
    }

    const pageNum = Math.max(1, Number(page) || 1);
    const limitNum = Math.min(100, Math.max(1, Number(limit) || 10));
    const skip = (pageNum - 1) * limitNum;

    const [students, total] = await Promise.all([
      Student.find(filter).sort(sort).skip(skip).limit(limitNum),
      Student.countDocuments(filter)
    ]);

    res.status(200).json({
      total,
      page: pageNum,
      totalPages: Math.ceil(total / limitNum),
      count: students.length,
      data: students
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/students/:id
const getStudentById = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      const err = new Error('Student not found');
      err.statusCode = 404;
      return next(err);
    }
    res.status(200).json({ data: student });
  } catch (err) {
    next(err);
  }
};

// POST /api/students
const createStudent = async (req, res, next) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json({ message: 'Student created', data: student });
  } catch (err) {
    next(err);
  }
};

// PUT /api/students/:id
const updateStudent = async (req, res, next) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!student) {
      const err = new Error('Student not found');
      err.statusCode = 404;
      return next(err);
    }
    res.status(200).json({ message: 'Student updated', data: student });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/students/:id
const deleteStudent = async (req, res, next) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      const err = new Error('Student not found');
      err.statusCode = 404;
      return next(err);
    }
    res.status(200).json({ message: 'Student deleted', data: student });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent
};
