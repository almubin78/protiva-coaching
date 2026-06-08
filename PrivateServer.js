const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const connectDB = require('./AppForStudentsStatus/db/db');
const studentRouter = require('./AppForStudentsStatus/routes/studentRoutes');
const testimonialRouter = require('./AppForStudentsStatus/routes/testimonialRoutes');
const authRouter = require('./AppForStudentsStatus/routes/authRoutes');
const errorHandler = require('./AppForStudentsStatus/middleware/errorHandler');

dotenv.config();

const app = express();

// Connect DB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/students', studentRouter);
app.use('/api/testimonials', testimonialRouter);
app.use('/api/auth', authRouter);

// Root route
app.get('/', (req, res) => {
  res.json({ status: 'OK' });
});

// Error handler
app.use(errorHandler);

// IMPORTANT: Export app for Vercel
module.exports = app;