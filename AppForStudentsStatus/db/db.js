const mongoose = require('mongoose');
const { MONGODB_URI } = require('../../secret');
const seedData = require('../utils/seedData');

const connectDB = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('MongoDB connected');

    // Seed initial data if collections are empty
    // await seedData();
  } catch (err) {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  }
};

module.exports = connectDB;