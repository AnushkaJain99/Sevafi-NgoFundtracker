import express from 'express';
import User from '../models/User.js';
import NGO from '../models/NGO.js';

const router = express.Router();

/**
 * @route   POST /api/users/register
 * @desc    Register a user with wallet address and role
 * @access  Public
 */
router.post('/register', async (req, res) => {
  try {
    const { walletAddress, role, ngoName, ngoDescription } = req.body;

    if (!walletAddress) {
      return res.status(400).json({ error: 'Wallet address is required' });
    }

    // Check if user already exists
    let user = await User.findOne({ walletAddress: walletAddress.toLowerCase() });

    if (user) {
      return res.json({ 
        message: 'User already exists',
        user 
      });
    }

    // Create user
    user = new User({
      walletAddress: walletAddress.toLowerCase(),
      role: role || 'donor'
    });

    // If role is NGO, create NGO profile
    if (role === 'ngo' && ngoName) {
      const ngo = new NGO({
        name: ngoName,
        walletAddress: walletAddress.toLowerCase(),
        description: ngoDescription || ''
      });
      await ngo.save();
      user.ngoId = ngo._id;
    }

    await user.save();

    // Populate ngoId if exists
    if (user.ngoId) {
      await user.populate('ngoId');
    }

    res.status(201).json({
      message: 'User registered successfully',
      user
    });
  } catch (error) {
    console.error('User registration error:', error);
    res.status(500).json({ error: 'Failed to register user', message: error.message });
  }
});

/**
 * @route   GET /api/users/:walletAddress
 * @desc    Get user by wallet address
 * @access  Public
 */
router.get('/:walletAddress', async (req, res) => {
  try {
    const { walletAddress } = req.params;
    const user = await User.findOne({ walletAddress: walletAddress.toLowerCase() })
      .populate('ngoId');

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ user });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ error: 'Failed to get user', message: error.message });
  }
});

/**
 * @route   PUT /api/users/:walletAddress/role
 * @desc    Update user role (admin only in production)
 * @access  Public (for demo)
 */
router.put('/:walletAddress/role', async (req, res) => {
  try {
    const { walletAddress } = req.params;
    const { role } = req.body;

    if (!role || !['donor', 'ngo', 'validator', 'admin'].includes(role)) {
      return res.status(400).json({ error: 'Invalid role' });
    }

    const user = await User.findOne({ walletAddress: walletAddress.toLowerCase() });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    user.role = role;
    await user.save();

    res.json({ message: 'Role updated successfully', user });
  } catch (error) {
    console.error('Update role error:', error);
    res.status(500).json({ error: 'Failed to update role', message: error.message });
  }
});

/**
 * @route   GET /api/users
 * @desc    Get all users
 * @access  Public (for demo)
 */
router.get('/', async (req, res) => {
  try {
    const users = await User.find().populate('ngoId');
    res.json({ users, count: users.length });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ error: 'Failed to get users', message: error.message });
  }
});

export default router;

