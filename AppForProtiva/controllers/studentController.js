const Student = require('../models/Student');
const User = require('../models/User');

// Get all students
exports.getAllStudents = async (req, res) => {
  try {
    const students = await Student.find({ isActive: true })
      .populate('user', 'userId name phone email profileImage')
      .select('-__v');

    res.json({
      success: true,
      count: students.length,
      students
    });
  } catch (error) {
    console.error('Get students error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch students'
    });
  }
};

// Get student by ID
exports.getStudentById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const student = await Student.findById(id)
      .populate('user', 'userId name phone email profileImage');
    
    if (!student) {
      return res.status(404).json({
        success: false,
        error: 'Student not found'
      });
    }

    res.json({
      success: true,
      student
    });
  } catch (error) {
    console.error('Get student error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch student'
    });
  }
};

// Get current student profile
exports.getMyProfile = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    const student = await Student.findOne({ user: user._id })
      .populate('user', 'userId name phone email profileImage');
    
    if (!student) {
      return res.status(404).json({
        success: false,
        error: 'Student profile not found'
      });
    }

    res.json({
      success: true,
      student
    });
  } catch (error) {
    console.error('Get student profile error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch profile'
    });
  }
};

// Update student profile
exports.updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // Check if student exists
    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({
        success: false,
        error: 'Student not found'
      });
    }

    // Students can only update their own profile
    if (req.userRole === 'student') {
      const user = await User.findById(req.userId);
      const studentUser = await Student.findOne({ user: user._id });
      
      if (studentUser._id.toString() !== id) {
        return res.status(403).json({
          success: false,
          error: 'You can only update your own profile'
        });
      }
    }

    // Update student
    const updatedStudent = await Student.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    ).populate('user', 'userId name phone email profileImage');

    res.json({
      success: true,
      message: 'Student updated successfully',
      student: updatedStudent
    });
  } catch (error) {
    console.error('Update student error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update student'
    });
  }
};

// Update student performance
exports.updatePerformance = async (req, res) => {
  try {
    const { id } = req.params;
    const { performance } = req.body;

    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({
        success: false,
        error: 'Student not found'
      });
    }

    // Calculate average score
    if (performance && performance.length > 0) {
      const totalScore = performance.reduce((sum, subject) => sum + subject.score, 0);
      const averageScore = totalScore / performance.length;
      
      student.performance = performance;
      student.progress.averageScore = Math.round(averageScore);
      
      // Update grade based on score
      student.performance.forEach(subject => {
        if (subject.score >= 80) subject.grade = 'A+';
        else if (subject.score >= 70) subject.grade = 'A';
        else if (subject.score >= 60) subject.grade = 'A-';
        else if (subject.score >= 50) subject.grade = 'B';
        else if (subject.score >= 40) subject.grade = 'C';
        else subject.grade = 'F';
      });
    }

    await student.save();

    res.json({
      success: true,
      message: 'Performance updated successfully',
      student
    });
  } catch (error) {
    console.error('Update performance error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update performance'
    });
  }
};

// Update student attendance
exports.updateAttendance = async (req, res) => {
  try {
    const { id } = req.params;
    const { present, absent, late } = req.body;

    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({
        success: false,
        error: 'Student not found'
      });
    }

    // Update attendance
    if (present !== undefined) student.attendance.present = present;
    if (absent !== undefined) student.attendance.absent = absent;
    if (late !== undefined) student.attendance.late = late;

    // Calculate attendance percentage
    const totalClasses = student.attendance.present + student.attendance.absent;
    if (totalClasses > 0) {
      student.attendance.percentage = Math.round((student.attendance.present / totalClasses) * 100);
      student.progress.attendance = student.attendance.percentage;
    }

    await student.save();

    res.json({
      success: true,
      message: 'Attendance updated successfully',
      student
    });
  } catch (error) {
    console.error('Update attendance error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update attendance'
    });
  }
};

// Update student fees
exports.updateFees = async (req, res) => {
  try {
    const { id } = req.params;
    const { total, paid, due, lastPayment, nextPayment } = req.body;

    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({
        success: false,
        error: 'Student not found'
      });
    }

    // Update fees
    if (total !== undefined) student.fees.total = total;
    if (paid !== undefined) student.fees.paid = paid;
    if (due !== undefined) student.fees.due = due;
    if (lastPayment !== undefined) student.fees.lastPayment = lastPayment;
    if (nextPayment !== undefined) student.fees.nextPayment = nextPayment;

    await student.save();

    res.json({
      success: true,
      message: 'Fees updated successfully',
      student
    });
  } catch (error) {
    console.error('Update fees error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update fees'
    });
  }
};

// Delete student (soft delete)
exports.deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;

    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({
        success: false,
        error: 'Student not found'
      });
    }

    // Soft delete - mark as inactive
    student.isActive = false;
    await student.save();

    // Also deactivate user account
    const user = await User.findById(student.user);
    if (user) {
      user.isActive = false;
      await user.save();
    }

    res.json({
      success: true,
      message: 'Student deactivated successfully'
    });
  } catch (error) {
    console.error('Delete student error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete student'
    });
  }
};

// Get student statistics
exports.getStatistics = async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments({ isActive: true });
    const activeStudents = await Student.countDocuments({ isActive: true });
    
    const students = await Student.find({ isActive: true });
    
    // Calculate averages
    const totalAttendance = students.reduce((sum, student) => sum + student.progress.attendance, 0);
    const totalScore = students.reduce((sum, student) => sum + student.progress.averageScore, 0);
    
    const avgAttendance = totalStudents > 0 ? Math.round(totalAttendance / totalStudents) : 0;
    const avgScore = totalStudents > 0 ? Math.round(totalScore / totalStudents) : 0;
    
    // Count by institution
    const institutions = {};
    students.forEach(student => {
      const institution = student.institution;
      institutions[institution] = (institutions[institution] || 0) + 1;
    });

    res.json({
      success: true,
      stats: {
        totalStudents,
        activeStudents,
        avgAttendance,
        avgScore,
        institutions,
        batchDistribution: {
          'SSC-26': totalStudents
        }
      }
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch statistics'
    });
  }
};