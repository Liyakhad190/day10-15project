const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Student name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters']
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address']
    },
    rollNumber: {
      type: String,
      required: [true, 'Roll number is required'],
      unique: true,
      trim: true
    },
    year: {
      type: Number,
      required: true,
      min: [1, 'Year must be between 1 and 5'],
      max: [5, 'Year must be between 1 and 5']
    },
    gpa: {
      type: Number,
      default: 0,
      min: 0,
      max: 10
    },
    // Reference to Course collection
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: [true, 'Course reference is required']
    }
  },
  { timestamps: true }
);

// Compound and text indexes for faster queries
studentSchema.index({ course: 1, year: 1 });
studentSchema.index({ name: 'text' });

module.exports = mongoose.model('Student', studentSchema);
