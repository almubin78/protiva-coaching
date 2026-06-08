const Director = require('../models/Director');
const User = require('../models/User');
const Teacher = require('../models/Teacher');
const Student = require('../models/Student');

// Get director profile
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    const director = await Director.findOne({ user: user._id })
      .populate('user', 'userId name phone email profileImage');
    
    if (!director) {
      return res.status(404).json({
        success: false,
        error: 'Director profile not found'
      });
    }

    res.json({
      success: true,
      director
    });
  } catch (error) {
    console.error('Get director profile error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch profile'
    });
  }
};

// Update director profile
exports.updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    const director = await Director.findOne({ user: user._id });
    
    if (!director) {
      return res.status(404).json({
        success: false,
        error: 'Director profile not found'
      });
    }

    const updateData = req.body;
    const updatedDirector = await Director.findByIdAndUpdate(
      director._id,
      updateData,
      { new: true, runValidators: true }
    ).populate('user', 'userId name phone email profileImage');

    res.json({
      success: true,
      message: 'Profile updated successfully',
      director: updatedDirector
    });
  } catch (error) {
    console.error('Update director error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update profile'
    });
  }
};

// Get dashboard statistics
exports.getDashboardStats = async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments({ isActive: true });
    const totalTeachers = await Teacher.countDocuments({ isActive: true });
    const totalDirectors = await Director.countDocuments({ isActive: true });
    
    // Calculate fees collection
    const students = await Student.find({ isActive: true });
    const totalFees = students.reduce((sum, student) => sum + student.fees.total, 0);
    const collectedFees = students.reduce((sum, student) => sum + student.fees.paid, 0);
    const dueFees = students.reduce((sum, student) => sum + student.fees.due, 0);
    
    // Calculate averages
    const avgAttendance = students.length > 0 
      ? Math.round(students.reduce((sum, student) => sum + student.progress.attendance, 0) / students.length)
      : 0;
    
    const avgScore = students.length > 0
      ? Math.round(students.reduce((sum, student) => sum + student.progress.averageScore, 0) / students.length)
      : 0;

    // Recent registrations (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    
    const recentRegistrations = await Student.countDocuments({
      registrationDate: { $gte: sevenDaysAgo }
    });

    res.json({
      success: true,
      stats: {
        totalStudents,
        totalTeachers,
        totalDirectors,
        fees: {
          total: totalFees,
          collected: collectedFees,
          due: dueFees,
          collectionRate: totalFees > 0 ? Math.round((collectedFees / totalFees) * 100) : 0
        },
        performance: {
          avgAttendance,
          avgScore
        },
        recentRegistrations
      }
    });
  } catch (error) {
    console.error('Get dashboard stats error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch dashboard statistics'
    });
  }
};

// Get all users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select('-password -__v')
      .sort({ createdAt: -1 });

    // Get additional details for each user
    const usersWithDetails = await Promise.all(users.map(async (user) => {
      let details = {};
      
      if (user.role === 'student') {
        const student = await Student.findOne({ user: user._id });
        details = student ? {
          batch: student.batch,
          institution: student.institution,
          progress: student.progress,
          fees: student.fees
        } : {};
      } else if (user.role === 'teacher') {
        const teacher = await Teacher.findOne({ user: user._id });
        details = teacher ? {
          subjects: teacher.subjects,
          qualification: teacher.qualification,
          experience: teacher.experience,
          specialization: teacher.specialization
        } : {};
      } else if (user.role === 'director') {
        const director = await Director.findOne({ user: user._id });
        details = director ? {
          qualification: director.qualification,
          experience: director.experience,
          specialization: director.specialization
        } : {};
      }

      return {
        ...user.toObject(),
        details
      };
    }));

    res.json({
      success: true,
      count: usersWithDetails.length,
      users: usersWithDetails
    });
  } catch (error) {
    console.error('Get all users error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch users'
    });
  }
};