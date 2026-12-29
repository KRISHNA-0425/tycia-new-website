import jwt from 'jsonwebtoken';
import HrUser from '../models/HrUser.js';

/**
 * Verify JWT bearer token and attach authenticated HR user to req.hrUser.
 */
export async function requireHrAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    if (!authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Authentication required. Missing Bearer token.' });
    }

    const token = authHeader.slice(7).trim();
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const hrUser = await HrUser.findById(decoded.sub);
    if (!hrUser || !hrUser.isActive) {
      return res.status(401).json({ message: 'Invalid or inactive HR account.' });
    }

    req.hrUser = hrUser;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired authentication token.' });
  }
}
