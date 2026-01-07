import { auth } from '../config/firebase.js';

export const verifyToken = async (req, res, next) => {
  try {
    if (!auth) {
      return res.status(503).json({ error: 'Firebase authentication not configured' });
    }

    const token = req.headers.authorization?.split('Bearer ')[1];
    
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const decodedToken = await auth.verifyIdToken(token);
    req.user = decodedToken;
    next();
  } catch (error) {
    console.error('Token verification error:', error);
    res.status(401).json({ error: 'Invalid or expired token' });
  }
};

export const optionalAuth = async (req, res, next) => {
  try {
    if (!auth) {
      next();
      return;
    }

    const token = req.headers.authorization?.split('Bearer ')[1];
    
    if (token) {
      const decodedToken = await auth.verifyIdToken(token);
      req.user = decodedToken;
    }
    next();
  } catch (error) {
    console.error('Optional auth error:', error);
    next();
  }
};
