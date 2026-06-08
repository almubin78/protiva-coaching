const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema({
  name: { type: String, required: true },
  image: { type: String, required: true },
  quote: { type: String, required: true },
}, { timestamps: true });

const testimonialCollectionModel = mongoose.model('Testimonial', testimonialSchema);
module.exports = testimonialCollectionModel