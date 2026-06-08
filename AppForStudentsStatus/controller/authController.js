

// @desc    Register a new student with image upload

const Student = require("../models/Student");

// @route   POST /api/auth/register
exports.registerStudent = async (req, res, next) => {
  try {
    const {
      level, gender, institutionName, section, fullName,
      class: studentClass, guardianPhone, relationWithGuardian,
      studentPhone, termsAccepted
    } = req.body;

    // Check if student phone already exists
    const existingStudent = await Student.findOne({ studentPhone });
    if (existingStudent) {
      return res.status(400).json({ message: 'Student phone number already registered' });
    }

    // Validate terms accepted
    if (termsAccepted !== 'true' && termsAccepted !== true) {
      return res.status(400).json({ message: 'You must accept the terms and conditions' });
    }

    // Handle image upload
    if (!req.file) {
      return res.status(400).json({ message: 'Image is required' });
    }
    const imagePath = `/uploads/${req.file.filename}`;

    const student = new Student({
      level,
      gender,
      institutionName,
      section,
      fullName,
      class: studentClass,
      image: imagePath,
      guardianPhone,
      relationWithGuardian,
      studentPhone,
      termsAccepted: termsAccepted === 'true' || termsAccepted === true
    });

    await student.save();
    res.status(201).json({ message: 'Student registered successfully', student });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Student phone number already exists' });
    }
    next(error);
  }
};