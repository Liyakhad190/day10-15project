const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    rollNumber: { type: String, required: true, unique: true, trim: true },
    course: { type: String, required: true, trim: true },
    year: { type: Number, required: true, min: 1, max: 5 },
    status: { type: String, enum: ['active', 'graduated', 'inactive'], default: 'active' }
  },
  { timestamps: true }
);

studentSchema.index({ name: 'text', email: 'text', rollNumber: 'text' });

module.exports = mongoose.model('Student', studentSchema);
