const Teacher = require('../models/Teacher');
const User = require('../models/User');
const Student = require('../models/Student');

// Get all teachers
exports.getAllTeachers = async (req, res) => {
  try {
    const teachers = await Teacher.find({ isActive: true })
      .populate('user', 'userId name phone email profileImage')
      .select('-__v');

    res.json({
      success: true,
      count: teachers.length,
      teachers
    });
  } catch (error) {
    console.error('Get teachers error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch teachers'
    });
  }
};

// Get teacher by ID
exports.getTeacherById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const teacher = await Teacher.findById(id)
      .populate('user', 'userId name phone email profileImage');
    
    if (!teacher) {
      return res.status(404).json({
        success: false,
        error: 'Teacher not found'
      });
    }

    res.json({
      success: true,
      teacher
    });
  } catch (error) {
    console.error('Get teacher error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch teacher'
    });
  }
};

// Get current teacher profile
exports.getMyProfile = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    const teacher = await Teacher.findOne({ user: user._id })
      .populate('user', 'userId name phone email profileImage');
    
    if (!teacher) {
      return res.status(404).json({
        success: false,
        error: 'Teacher profile not found'
      });
    }

    res.json({
      success: true,
      teacher
    });
  } catch (error) {
    console.error('Get teacher profile error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch profile'
    });
  }
};

// Create new teacher
exports.createTeacher = async (req, res) => {
  try {
    const { name, phone, password, email, subjects, qualification, experience, specialization, schedule } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ phone });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        error: 'Phone number already registered'
      });
    }

    // Generate teacher ID
    const teacherCount = await Teacher.countDocuments();
    const userId = `TCH${String(teacherCount + 1).padStart(3, '0')}`;

    // Create user
    const user = new User({
      userId,
      name,
      phone,
      email,
      password,
      role: 'teacher',
      profileImage: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`
    });

    await user.save();

    // Create teacher profile
    const teacher = new Teacher({
      user: user._id,
      subjects,
      qualification,
      experience,
      specialization,
      schedule: schedule || [],
      batches: ['SSC-26']
    });

    await teacher.save();

    res.status(201).json({
      success: true,
      message: 'Teacher created successfully',
      teacher: {
        ...teacher.toObject(),
        user: {
          userId: user.userId,
          name: user.name,
          phone: user.phone,
          email: user.email,
          profileImage: user.profileImage
        }
      }
    });
  } catch (error) {
    console.error('Create teacher error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create teacher'
    });
  }
};

// Update teacher profile
exports.updateTeacher = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const teacher = await Teacher.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    ).populate('user', 'userId name phone email profileImage');

    if (!teacher) {
      return res.status(404).json({
        success: false,
        error: 'Teacher not found'
      });
    }

    res.json({
      success: true,
      message: 'Teacher updated successfully',
      teacher
    });
  } catch (error) {
    console.error('Update teacher error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update teacher'
    });
  }
};

// Update teacher schedule
exports.updateSchedule = async (req, res) => {
  try {
    const { id } = req.params;
    const { schedule } = req.body;

    const teacher = await Teacher.findById(id);
    if (!teacher) {
      return res.status(404).json({
        success: false,
        error: 'Teacher not found'
      });
    }

    teacher.schedule = schedule;
    await teacher.save();

    res.json({
      success: true,
      message: 'Schedule updated successfully',
      teacher
    });
  } catch (error) {
    console.error('Update schedule error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update schedule'
    });
  }
};

// Get teacher's students
exports.getTeacherStudents = async (req, res) => {
  try {
    const { id } = req.params;
    
    const teacher = await Teacher.findById(id);
    if (!teacher) {
      return res.status(404).json({
        success: false,
        error: 'Teacher not found'
      });
    }

    // Get students based on teacher's subjects
    const students = await Student.find({
      isActive: true,
      'performance.teacher': teacher.user.name
    })
    .populate('user', 'userId name phone email profileImage')
    .select('-__v');

    res.json({
      success: true,
      count: students.length,
      students
    });
  } catch (error) {
    console.error('Get teacher students error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch students'
    });
  }
};

// Deactivate teacher
exports.deleteTeacher = async (req, res) => {
  try {
    const { id } = req.params;

    const teacher = await Teacher.findById(id);
    if (!teacher) {
      return res.status(404).json({
        success: false,
        error: 'Teacher not found'
      });
    }

    // Soft delete
    teacher.isActive = false;
    await teacher.save();

    // Deactivate user account
    const user = await User.findById(teacher.user);
    if (user) {
      user.isActive = false;
      await user.save();
    }

    res.json({
      success: true,
      message: 'Teacher deactivated successfully'
    });
  } catch (error) {
    console.error('Delete teacher error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete teacher'
    });
  }
};