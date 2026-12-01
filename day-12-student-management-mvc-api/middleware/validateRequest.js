const validateStudentBody = (req, res, next) => {
  const { name, email, rollNumber, course, year } = req.body;
  const missing = [];

  if (!name) missing.push('name');
  if (!email) missing.push('email');
  if (!rollNumber) missing.push('rollNumber');
  if (!course) missing.push('course');
  if (year === undefined) missing.push('year');

  if (missing.length > 0 && req.method === 'POST') {
    const err = new Error(`Missing required fields: ${missing.join(', ')}`);
    err.statusCode = 400;
    return next(err);
  }

  if (year !== undefined && (typeof Number(year) !== 'number' || Number.isNaN(Number(year)))) {
    const err = new Error('Year must be a valid number');
    err.statusCode = 400;
    return next(err);
  }

  next();
};

module.exports = { validateStudentBody };
