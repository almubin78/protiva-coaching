const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  batch: {
    type: String,
    required: true,
    enum: ['SSC-26'],
    default: 'SSC-26'
  },
  institution: {
    type: String,
    required: true
  },
  fatherName: {
    type: String
  },
  motherName: {
    type: String
  },
  address: {
    type: String
  },
  registrationDate: {
    type: Date,
    default: Date.now
  },
  subjects: [{
    type: String,
    enum: ['Mathematics', 'Physics', 'Chemistry', 'English', 'Bangla', 'ICT', 'Biology']
  }],
  progress: {
    totalClasses: { type: Number, default: 0 },
    attendance: { type: Number, default: 0, min: 0, max: 100 },
    averageScore: { type: Number, default: 0, min: 0, max: 100 },
    completedAssignments: { type: Number, default: 0 },
    pendingAssignments: { type: Number, default: 0 },
    testsTaken: { type: Number, default: 0 },
    averageTestScore: { type: Number, default: 0 }
  },
  performance: [{
    subject: String,
    score: { type: Number, min: 0, max: 100 },
    grade: String,
    teacher: String
  }],
  attendance: {
    present: { type: Number, default: 0 },
    absent: { type: Number, default: 0 },
    late: { type: Number, default: 0 },
    percentage: { type: Number, default: 0, min: 0, max: 100 }
  },
  fees: {
    total: { type: Number, default: 0 },
    paid: { type: Number, default: 0 },
    due: { type: Number, default: 0 },
    lastPayment: Date,
    nextPayment: Date
  },
  isActive: {
    type: Boolean,
    default: true
  }
});

module.exports = mongoose.model('Student', studentSchema);