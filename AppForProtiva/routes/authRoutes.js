const express = require('express');
const authRoutes = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Student = require('../models/Student');
const Teacher = require('../models/Teacher');
const Director = require('../models/Director');

// Helper function to generate JWT
const generateToken = (userId, role) => {
  return jwt.sign(
    { userId, role },
    process.env.JWT_SECRET || 'your-secret-key',
    { expiresIn: '7d' }
  );
};

// Student Registration
authRoutes.post('/register/student', async (req, res) => {
  try {
    const { name, phone, password, email, batch, institution, fatherName, motherName, address } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ phone });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        error: 'Phone number already registered'
      });
    }

    // Generate student ID
    const studentCount = await Student.countDocuments();
    const userId = `STU${String(studentCount + 1).padStart(3, '0')}`;

    // Create user
    const user = new User({
      userId,
      name,
      phone,
      email,
      password,
      role: 'student',
      profileImage: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`
    });

    await user.save();

    // Create student profile
    const student = new Student({
      user: user._id,
      batch: batch || 'SSC-26',
      institution,
      fatherName,
      motherName,
      address,
      subjects: ['Mathematics', 'Physics', 'Chemistry', 'English', 'Bangla', 'ICT', 'Biology']
    });

    await student.save();

    // Generate token
    const token = generateToken(user._id, user.role);

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    res.status(201).json({
      success: true,
      message: 'Registration successful',
      token,
      user: {
        id: user._id,
        userId: user.userId,
        name: user.name,
        phone: user.phone,
        email: user.email,
        role: user.role,
        profileImage: user.profileImage,
        profile: {
          batch: student.batch,
          institution: student.institution,
          progress: student.progress
        }
      }
    });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      success: false,
      error: 'Registration failed',
      message: error.message
    });
  }
});

// Login for all roles
authRoutes.post('/login', async (req, res) => {
  try {
    const { phone, password } = req.body;

    // Find user
    const user = await User.findOne({ phone });
    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'Invalid credentials'
      });
    }

    // Check password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        error: 'Invalid credentials'
      });
    }

    // Check if user is active
    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        error: 'Account is deactivated'
      });
    }

    // Get additional profile data based on role
    let profile = {};
    if (user.role === 'student') {
      const student = await Student.findOne({ user: user._id });
      profile = student ? {
        batch: student.batch,
        institution: student.institution,
        progress: student.progress,
        fees: student.fees
      } : {};
    } else if (user.role === 'teacher') {
      const teacher = await Teacher.findOne({ user: user._id });
      profile = teacher ? {
        subjects: teacher.subjects,
        qualification: teacher.qualification,
        experience: teacher.experience,
        specialization: teacher.specialization
      } : {};
    } else if (user.role === 'director') {
      const director = await Director.findOne({ user: user._id });
      profile = director ? {
        qualification: director.qualification,
        experience: director.experience,
        specialization: director.specialization,
        responsibilities: director.responsibilities
      } : {};
    }

    // Generate token
    const token = generateToken(user._id, user.role);

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        userId: user.userId,
        name: user.name,
        phone: user.phone,
        email: user.email,
        role: user.role,
        profileImage: user.profileImage,
        profile
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      error: 'Login failed',
      message: error.message
    });
  }
});

// Get current user profile
authRoutes.get('/me', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({
        success: false,
        error: 'No token provided'
      });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    
    // Find user
    const user = await User.findById(decoded.userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    // Get profile based on role
    let profile = {};
    if (user.role === 'student') {
      const student = await Student.findOne({ user: user._id });
      profile = student ? {
        batch: student.batch,
        institution: student.institution,
        progress: student.progress,
        fees: student.fees,
        performance: student.performance
      } : {};
    } else if (user.role === 'teacher') {
      const teacher = await Teacher.findOne({ user: user._id });
      profile = teacher ? {
        subjects: teacher.subjects,
        qualification: teacher.qualification,
        experience: teacher.experience,
        specialization: teacher.specialization,
        schedule: teacher.schedule
      } : {};
    } else if (user.role === 'director') {
      const director = await Director.findOne({ user: user._id });
      profile = director ? {
        qualification: director.qualification,
        experience: director.experience,
        specialization: director.specialization,
        responsibilities: director.responsibilities
      } : {};
    }

    res.json({
      success: true,
      user: {
        id: user._id,
        userId: user.userId,
        name: user.name,
        phone: user.phone,
        email: user.email,
        role: user.role,
        profileImage: user.profileImage,
        profile
      }
    });

  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get profile',
      message: error.message
    });
  }
});

// Logout (client-side only, just returns success)
authRoutes.post('/logout', (req, res) => {
  res.json({
    success: true,
    message: 'Logged out successfully'
  });
});



module.exports = authRoutes;
