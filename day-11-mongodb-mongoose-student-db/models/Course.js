const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: [true, 'Course code is required'],
      unique: true,
      uppercase: true,
      trim: true
    },
    title: {
      type: String,
      required: [true, 'Course title is required'],
      trim: true
    },
    credits: {
      type: Number,
      required: true,
      min: [1, 'Credits must be at least 1'],
      max: [10, 'Credits cannot exceed 10']
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Course', courseSchema);
