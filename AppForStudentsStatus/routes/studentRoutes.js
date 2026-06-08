const express = require('express');
const { getStudents } = require('../controller/studentController');
const studentRouter = express.Router();

studentRouter.get('/', getStudents);

module.exports = studentRouter;