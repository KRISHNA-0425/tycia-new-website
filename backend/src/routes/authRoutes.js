import express from 'express';
import jwt from 'jsonwebtoken';
import HrUser from '../models/HrUser.js';
import { requireHrAuth } from '../middleware/auth.js';

const router = express.Router();

function signToken(user) {
  return jwt.sign(
    { sub: user._id.toString(), email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
}

/**
 * POST /api/auth/login
 * HR Portal login.
 */
router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const user = await HrUser.findOne({ email: String(email).toLowerCase().trim() }).select('+password');
    if (!user || !user.isActive) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const isMatch = await user.comparePassword(String(password));
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const token = signToken(user);
    return res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/auth/register
 * Register a new HR user (requires HR_INVITE_CODE unless no HR users exist yet).
 */
router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password, inviteCode } = req.body || {};
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required.' });
    }

    const existingCount = await HrUser.countDocuments();
    const expectedCode = process.env.HR_INVITE_CODE;
    if (existingCount > 0 && expectedCode && inviteCode !== expectedCode) {
      return res.status(403).json({ message: 'Invalid HR invite code.' });
    }

    const normalizedEmail = String(email).toLowerCase().trim();
    const duplicate = await HrUser.findOne({ email: normalizedEmail });
    if (duplicate) {
      return res.status(409).json({ message: 'An HR account with this email already exists.' });
    }

    const user = await HrUser.create({
      name: String(name).trim(),
      email: normalizedEmail,
      password: String(password),
      role: existingCount === 0 ? 'admin' : 'hr',
    });

    const token = signToken(user);
    return res.status(201).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/auth/me
 * Return current authenticated HR user profile.
 */
router.get('/me', requireHrAuth, (req, res) => {
  return res.json({
    user: {
      id: req.hrUser._id,
      name: req.hrUser.name,
      email: req.hrUser.email,
      role: req.hrUser.role,
    },
  });
});

export default router;
