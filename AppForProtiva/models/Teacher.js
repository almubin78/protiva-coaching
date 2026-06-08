const mongoose = require('mongoose');

const teacherSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  subjects: [{
    type: String,
    required: true
  }],
  qualification: {
    type: String,
    required: true
  },
  experience: {
    type: Number,
    required: true,
    min: 0
  },
  specialization: {
    type: String,
    required: true
  },
  batches: [{
    type: String,
    default: ['SSC-26']
  }],
  schedule: [{
    day: String,
    time: String,
    subject: String,
    batch: String,
    room: String
  }],
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  studentsTaught: {
    type: Number,
    default: 0
  },
  bio: {
    type: String
  },
  isActive: {
    type: Boolean,
    default: true
  }
});

module.exports = mongoose.model('Teacher', teacherSchema);