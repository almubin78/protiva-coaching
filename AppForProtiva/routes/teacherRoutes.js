const express = require('express');
const teacherRoutes = express.Router();
const teacherController = require('../controllers/teacherController');
const auth = require('../middleware/auth');

// Public routes
teacherRoutes.get('/', teacherController.getAllTeachers);
teacherRoutes.get('/:id', teacherController.getTeacherById);

// Protected routes
teacherRoutes.get('/profile/me', auth.authenticate(['teacher']), teacherController.getMyProfile);
teacherRoutes.get('/:id/students', auth.authenticate(['teacher', 'director']), teacherController.getTeacherStudents);

// Director only routes
teacherRoutes.post('/', auth.authenticate(['director']), teacherController.createTeacher);
teacherRoutes.put('/:id', auth.authenticate(['teacher', 'director']), teacherController.updateTeacher);
teacherRoutes.put('/:id/schedule', auth.authenticate(['teacher', 'director']), teacherController.updateSchedule);
teacherRoutes.delete('/:id', auth.authenticate(['director']), teacherController.deleteTeacher);

module.exports = teacherRoutes;