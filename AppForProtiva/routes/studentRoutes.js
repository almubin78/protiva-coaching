const express = require('express');
const studentRoutes = express.Router();
const studentController = require('../controllers/studentController');
const auth = require('../middleware/auth');

// Get all students (teachers and directors only)
studentRoutes.get('/', auth.authenticate(['teacher', 'director']), studentController.getAllStudents);

// Get student statistics
studentRoutes.get('/stats/overview', auth.authenticate(['teacher', 'director']), studentController.getStatistics);

// Get current student profile
studentRoutes.get('/profile/me', auth.authenticate(['student']), studentController.getMyProfile);

// Get student by ID
studentRoutes.get('/:id', auth.authenticate(['student', 'teacher', 'director']), studentController.getStudentById);

// Update student profile
studentRoutes.put('/:id', auth.authenticate(['student', 'director']), studentController.updateStudent);

// Update student performance (teachers and directors only)
studentRoutes.put('/:id/performance', auth.authenticate(['teacher', 'director']), studentController.updatePerformance);

// Update student attendance (teachers and directors only)
studentRoutes.put('/:id/attendance', auth.authenticate(['teacher', 'director']), studentController.updateAttendance);

// Update student fees (director only)
studentRoutes.put('/:id/fees', auth.authenticate(['director']), studentController.updateFees);

// Delete student (director only - soft delete)
studentRoutes.delete('/:id', auth.authenticate(['director']), studentController.deleteStudent);

module.exports = studentRoutes;