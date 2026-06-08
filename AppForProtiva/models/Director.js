const mongoose = require('mongoose');

const directorSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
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
  responsibilities: [{
    type: String
  }],
  bio: {
    type: String
  },
  office: {
    type: String
  },
  officeHours: {
    type: String
  },
  isActive: {
    type: Boolean,
    default: true
  }
});

module.exports = mongoose.model('Director', directorSchema);