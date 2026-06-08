const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  level: { type: String, required: true },
  gender: { type: String, required: true },
  institutionName: { type: String, required: true },
  section: { type: String, required: true },
  fullName: { type: String, required: true },
  class: { type: String, required: true },
  image: { type: String, required: true },
  guardianPhone: { type: String, required: true },
  relationWithGuardian: { type: String, required: true },
  studentPhone: { type: String, required: true, unique: true },
  termsAccepted: { type: Boolean, required: true },
}, { timestamps: true });

const StudentCollectionModel = mongoose.model('Student', studentSchema);
module.exports = StudentCollectionModel