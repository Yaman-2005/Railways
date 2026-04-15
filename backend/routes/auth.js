import express from 'express';
import { loginUser, logoutUser, authMiddleware } from '../middleware/auth.js';
import { createUser, getUser } from '../models/User.js';

const router = express.Router();

// Register new user
router.post('/register', async (req, res) => {
  try {
    const { username, password, email, role } = req.body;

    if (!username || !password || !email || !role) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    if (!['passenger', 'train_official', 'crm_official'].includes(role)) {
      return res.status(400).json({ message: 'Invalid role' });
    }

    const result = await createUser(username, password, email, role);
    if (result.success) {
      res.status(201).json({ message: 'User registered successfully', userId: result.userId });
    } else {
      res.status(400).json({ message: result.message });
    }
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Login user
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password required' });
    }

    const result = await loginUser(username, password);
    if (result.success) {
      res.status(200).json({
        message: 'Login successful',
        sessionId: result.sessionId,
        user: result.user
      });
    } else {
      res.status(401).json({ message: result.message });
    }
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Logout user
router.post('/logout', authMiddleware, async (req, res) => {
  try {
    const sessionId = req.headers['x-session-id'];
    await logoutUser(sessionId);
    res.json({ message: 'Logout successful' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Get current user
router.get('/me', authMiddleware, async (req, res) => {
  try {
    const user = await getUser(req.user.userId);
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

export default router;
