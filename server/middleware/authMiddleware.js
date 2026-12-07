import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import User from '../models/User.js';

// Authentication Middleware
export const protect = async (req, res, next) => {
  const authorization = req.headers.authorization;

  if (
    !authorization ||
    !/^Bearer\s+\S+$/i.test(authorization)
  ) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized, no valid token provided',
    });
  }

  const token = authorization.split(/\s+/)[1];

  let decoded;

  // Verify JWT Token
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ['HS256'],
    });

    if (
      typeof decoded.id !== 'string' ||
      !mongoose.isValidObjectId(decoded.id)
    ) {
      return res.status(401).json({
        success: false,
        message: 'Invalid authentication token',
      });
    }
  } catch (error) {
    return res.status(401).json({
      success: false,
      message:
        error.name === 'TokenExpiredError'
          ? 'Session expired. Please log in again'
          : 'Not authorized, invalid token',
    });
  }

  // Retrieve Authenticated User
  try {
    const user = await User.findById(decoded.id)
      .select('-password');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'User account no longer exists',
      });
    }

    req.user = user;
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Server error during authentication',
    });
  }

  next();
};