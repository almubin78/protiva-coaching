const express = require('express');
const upload = require('../middleware/upload');
const { registerStudent } = require('../controller/authController');
const authRouter = express.Router();

authRouter.post('/register', upload.single('image'), registerStudent);

module.exports = authRouter;