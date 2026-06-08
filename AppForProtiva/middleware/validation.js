// Validation middleware for different routes
exports.validateRegistration = (req, res, next) => {
  const { name, phone, password, batch, institution } = req.body;
  
  const errors = [];
  
  if (!name || name.trim().length < 3) {
    errors.push('Name must be at least 3 characters long');
  }
  
  if (!phone || !/^0[0-9]{10}$/.test(phone)) {
    errors.push('Phone must start with 0 and have 11 digits');
  }
  
  if (!password || password.length < 6) {
    errors.push('Password must be at least 6 characters long');
  }
  
  if (!batch) {
    errors.push('Batch is required');
  }
  
  if (!institution || institution.trim().length < 3) {
    errors.push('Institution name is required');
  }
  
  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      errors
    });
  }
  
  next();
};

exports.validateLogin = (req, res, next) => {
  const { phone, password } = req.body;
  
  if (!phone || !password) {
    return res.status(400).json({
      success: false,
      error: 'Phone and password are required'
    });
  }
  
  next();
};