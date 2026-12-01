const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Built-in middleware to parse JSON request bodies
app.use(express.json());

// Custom request logger middleware
const requestLogger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);
  next();
};
app.use(requestLogger);

// In-memory data store for students
let students = [
  { id: 1, name: 'Aarav Sharma', email: 'aarav@example.com', course: 'Computer Science', year: 3 },
  { id: 2, name: 'Priya Nair', email: 'priya@example.com', course: 'Electronics', year: 2 },
  { id: 3, name: 'Rohan Verma', email: 'rohan@example.com', course: 'Computer Science', year: 4 }
];
let nextId = 4;

// Custom validation middleware for student payload
const validateStudent = (req, res, next) => {
  const { name, email, course, year } = req.body;
  if (!name || !email || !course || year === undefined) {
    const err = new Error('Fields name, email, course, and year are required.');
    err.statusCode = 400;
    return next(err);
  }
  if (typeof year !== 'number' || year < 1 || year > 5) {
    const err = new Error('Year must be a number between 1 and 5.');
    err.statusCode = 400;
    return next(err);
  }
  next();
};

// Health check route
app.get('/', (req, res) => {
  res.json({ message: 'Student REST API is running' });
});

// GET /api/students - Get all students (supports ?course=... & ?year=... query params)
app.get('/api/students', (req, res) => {
  let result = [...students];
  const { course, year } = req.query;

  if (course) {
    result = result.filter(
      (s) => s.course.toLowerCase() === String(course).toLowerCase()
    );
  }
  if (year) {
    result = result.filter((s) => s.year === Number(year));
  }

  res.status(200).json({ count: result.length, data: result });
});

// GET /api/students/:id - Get a single student by route parameter
app.get('/api/students/:id', (req, res, next) => {
  const id = Number(req.params.id);
  const student = students.find((s) => s.id === id);

  if (!student) {
    const err = new Error(`Student with ID ${id} not found.`);
    err.statusCode = 404;
    return next(err);
  }

  res.status(200).json({ data: student });
});

// POST /api/students - Create a new student
app.post('/api/students', validateStudent, (req, res) => {
  const { name, email, course, year } = req.body;
  const newStudent = {
    id: nextId++,
    name,
    email,
    course,
    year
  };
  students.push(newStudent);
  res.status(201).json({ message: 'Student created', data: newStudent });
});

// PUT /api/students/:id - Update an existing student
app.put('/api/students/:id', validateStudent, (req, res, next) => {
  const id = Number(req.params.id);
  const index = students.findIndex((s) => s.id === id);

  if (index === -1) {
    const err = new Error(`Student with ID ${id} not found.`);
    err.statusCode = 404;
    return next(err);
  }

  const { name, email, course, year } = req.body;
  students[index] = { id, name, email, course, year };

  res.status(200).json({ message: 'Student updated', data: students[index] });
});

// DELETE /api/students/:id - Delete a student
app.delete('/api/students/:id', (req, res, next) => {
  const id = Number(req.params.id);
  const index = students.findIndex((s) => s.id === id);

  if (index === -1) {
    const err = new Error(`Student with ID ${id} not found.`);
    err.statusCode = 404;
    return next(err);
  }

  const deleted = students.splice(index, 1)[0];
  res.status(200).json({ message: 'Student deleted', data: deleted });
});

// 404 handler for unmatched routes
app.use((req, res, next) => {
  const err = new Error(`Route ${req.originalUrl} not found`);
  err.statusCode = 404;
  next(err);
});

// Centralized error-handling middleware
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    error: err.message || 'Internal Server Error'
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
