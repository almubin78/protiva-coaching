const express = require('express');
const { getTestimonials } = require('../controller/testimonialController');
const testimonialRouter = express.Router();

testimonialRouter.get('/', getTestimonials);

module.exports = testimonialRouter;