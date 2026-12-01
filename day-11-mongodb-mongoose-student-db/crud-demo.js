require('dotenv').config();
const { connectDB, disconnectDB } = require('./db');
const Course = require('./models/Course');
const Student = require('./models/Student');

async function runCrudDemo() {
  try {
    await connectDB(process.env.MONGODB_URI);

    // Clean previous demo records if re-running
    await Student.deleteMany({ email: { $in: ['aarav@example.com', 'priya@example.com'] } });
    await Course.deleteMany({ code: { $in: ['CS101', 'EC101'] } });

    // 1. CREATE courses and students
    const csCourse = await Course.create({
      code: 'CS101',
      title: 'Computer Science & Engineering',
      credits: 4
    });

    const ecCourse = await Course.create({
      code: 'EC101',
      title: 'Electronics & Communication',
      credits: 4
    });

    const createdStudents = await Student.insertMany([
      {
        name: 'Aarav Sharma',
        email: 'aarav@example.com',
        rollNumber: 'CS-2026-01',
        year: 3,
        gpa: 8.7,
        course: csCourse._id
      },
      {
        name: 'Priya Nair',
        email: 'priya@example.com',
        rollNumber: 'EC-2026-02',
        year: 2,
        gpa: 9.1,
        course: ecCourse._id
      }
    ]);
    console.log('Created Students:', createdStudents.length);

    // 2. READ with populate() to resolve Course references
    const populatedStudents = await Student.find().populate('course', 'code title credits');
    console.log('Populated Students:', JSON.stringify(populatedStudents, null, 2));

    // 3. UPDATE a student
    const updated = await Student.findOneAndUpdate(
      { rollNumber: 'CS-2026-01' },
      { $set: { gpa: 9.0 } },
      { new: true, runValidators: true }
    );
    console.log('Updated Student GPA:', updated.name, updated.gpa);

    // 4. DELETE a student
    const deleted = await Student.findOneAndDelete({ rollNumber: 'EC-2026-02' });
    console.log('Deleted Student:', deleted.name);

    // 5. List indexes on Student collection
    const indexes = await Student.collection.getIndexes();
    console.log('Student Indexes:', Object.keys(indexes));
  } catch (err) {
    console.error('CRUD Demo Error:', err.message);
  } finally {
    await disconnectDB();
  }
}

runCrudDemo();
