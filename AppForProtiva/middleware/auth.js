const jwt = require('jsonwebtoken');

// Authentication middleware
exports.authenticate = (roles = []) => {
  return async (req, res, next) => {
    try {
      const token = req.headers.authorization?.split(' ')[1];
      
      if (!token) {
        return res.status(401).json({
          success: false,
          error: 'No token provided'
        });
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
      req.userId = decoded.userId;
      req.userRole = decoded.role;

      // Check if role is allowed
      if (roles.length && !roles.includes(decoded.role)) {
        return res.status(403).json({
          success: false,
          error: 'Access denied'
        });
      }

      next();
    } catch (error) {
      return res.status(401).json({
        success: false,
        error: 'Invalid token'
      });
    }
  };
};

// Director only middleware
exports.authenticateDirector = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({
        success: false,
        error: 'No token provided'
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    
    if (decoded.role !== 'director') {
      return res.status(403).json({
        success: false,
        error: 'Access denied. Director only.'
      });
    }

    req.userId = decoded.userId;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
        error: 'Invalid token'
      });
    }
  };