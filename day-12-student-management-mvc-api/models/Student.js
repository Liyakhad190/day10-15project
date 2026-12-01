const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters']
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Invalid email format']
    },
    rollNumber: {
      type: String,
      required: [true, 'Roll number is required'],
      unique: true,
      trim: true
    },
    course: {
      type: String,
      required: [true, 'Course is required'],
      trim: true
    },
    year: {
      type: Number,
      required: [true, 'Year is required'],
      min: [1, 'Year must be between 1 and 5'],
      max: [5, 'Year must be between 1 and 5']
    },
    status: {
      type: String,
      enum: ['active', 'graduated', 'inactive'],
      default: 'active'
    }
  },
  { timestamps: true }
);

studentSchema.index({ name: 'text', email: 'text', rollNumber: 'text' });

module.exports = mongoose.model('Student', studentSchema);
