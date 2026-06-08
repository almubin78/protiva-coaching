const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
// const path = require('path');

// Import routes



const authRoutes = require('./routes/authRoutes');
const studentRoutes = require('./routes/studentRoutes');
const contactRoute = require('./routes/contactRoutes');
const teacherRoutes = require('./routes/teacherRoutes');
const connectDB = require('./config/database');
const { PORT } = require('./secret');
const { seedDatabase } = require('./seedServer');


// Import database connection
// const connectDB = require('./config/database');
const app = express();

// Connect to database


// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'))
// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/teachers', teacherRoutes);
// app.use('/api/directors', directorRoutes);
app.use('/api/contact', contactRoute);

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ 
    status: 'Server is running',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});
app.get('/seed', (req, res) => {
  seedDatabase()
});



// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    error: 'Something went wrong!',
    message:  err.message 
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found'
  });
});

app.listen(PORT, () => {
  // console.log(`Server running on port `);
  console.log(`Server running on port ${PORT}`);
  connectDB();
  // console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});