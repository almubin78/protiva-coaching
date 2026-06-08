const Testimonial = require("../models/Testimonial");


// @route   GET /api/testimonials
exports.getTestimonials = async (req, res, next) => {
  try {
    const testimonials = await Testimonial.find();
    res.json(testimonials);
  } catch (error) {
    next(error);
  }
};