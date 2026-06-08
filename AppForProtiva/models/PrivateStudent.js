// server/models/Student.js
const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  level: {
    type: String,
    required: true,
    enum: ['Level-1 (3 months)', 'Level-2 (4 months)', 'Level-3 (3 months)']
  },
  gender: {
    type: String,
    required: true,
    enum: ['Male', 'Female', 'Other']
  },
  institutionName: {
    type: String,
    required: true,
    trim: true
  },
  section: {
    type: String,
    required: true,
    enum: ['Combine', 'Physics']
  },
  fullName: {
    type: String,
    required: true,
    trim: true
  },
  class: {
    type: String,
    required: true,
    enum: ['Class 9', 'Class 10', 'Class 11', 'Class 12']
  },
  image: {
    type: String, // URL or file path
    required: true
  },
  guardianPhone: {
    type: String,
    required: true,
    trim: true
  },
  relationWithGuardian: {
    type: String,
    required: true,
    trim: true
  },
  studentPhone: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  termsAccepted: {
    type: Boolean,
    required: true,
    default: false
  }
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);