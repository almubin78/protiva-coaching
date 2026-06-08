const express = require('express');
const router = express.Router();
const directorController = require('../controllers/directorController');
const auth = require('../middleware/auth');

// All routes are protected for directors only
router.get('/profile', auth.authenticateDirector, directorController.getProfile);
router.put('/profile', auth.authenticateDirector, directorController.updateProfile);
router.get('/dashboard/stats', auth.authenticateDirector, directorController.getDashboardStats);
router.get('/users/all', auth.authenticateDirector, directorController.getAllUsers);

module.exports = router;