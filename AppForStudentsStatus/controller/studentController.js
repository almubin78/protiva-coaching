

// @desc    Get all students (optional class filter)

const StudentCollectionModel = require("../models/Student");

// @route   GET /api/students
exports.getStudents = async (req, res, next) => {
  try {
    const { class: className } = req.query;
    const filter = className ? { class: className } : {};
    const students = await StudentCollectionModel.find(filter).select('fullName image class studentPhone');
    res.json(students);
  } catch (error) {
    next(error);
  }
};