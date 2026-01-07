import express from 'express';
import Milestone from '../models/Milestone.js';
import NGO from '../models/NGO.js';

const router = express.Router();

/**
 * @route   POST /api/milestones
 * @desc    Create a new milestone
 * @access  Public
 */
router.post('/', async (req, res) => {
  try {
    const { milestoneId, ngoAddress, amount, description } = req.body;

    if (!milestoneId || !ngoAddress || !amount || !description) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Check if NGO exists
    const ngo = await NGO.findOne({ walletAddress: ngoAddress.toLowerCase() });
    if (!ngo) {
      return res.status(404).json({ error: 'NGO not found' });
    }

    const milestone = new Milestone({
      milestoneId,
      ngoId: ngo._id,
      ngoAddress: ngoAddress.toLowerCase(),
      amount,
      description,
      status: 'pending'
    });

    await milestone.save();

    // Update NGO stats
    ngo.milestonesCount += 1;
    await ngo.save();

    res.status(201).json({
      message: 'Milestone created successfully',
      milestone
    });
  } catch (error) {
    console.error('Create milestone error:', error);
    res.status(500).json({ error: 'Failed to create milestone', message: error.message });
  }
});

/**
 * @route   GET /api/milestones
 * @desc    Get all milestones
 * @access  Public
 */
router.get('/', async (req, res) => {
  try {
    const { status, ngoAddress } = req.query;
    const query = {};

    if (status) {
      query.status = status;
    }
    if (ngoAddress) {
      query.ngoAddress = ngoAddress.toLowerCase();
    }

    const milestones = await Milestone.find(query)
      .populate('ngoId')
      .sort({ createdAt: -1 });

    res.json({ milestones, count: milestones.length });
  } catch (error) {
    console.error('Get milestones error:', error);
    res.status(500).json({ error: 'Failed to get milestones', message: error.message });
  }
});

/**
 * @route   GET /api/milestones/:milestoneId
 * @desc    Get milestone by ID
 * @access  Public
 */
router.get('/:milestoneId', async (req, res) => {
  try {
    const { milestoneId } = req.params;
    const milestone = await Milestone.findOne({ milestoneId: parseInt(milestoneId) })
      .populate('ngoId');

    if (!milestone) {
      return res.status(404).json({ error: 'Milestone not found' });
    }

    res.json({ milestone });
  } catch (error) {
    console.error('Get milestone error:', error);
    res.status(500).json({ error: 'Failed to get milestone', message: error.message });
  }
});

/**
 * @route   PUT /api/milestones/:milestoneId/submit-proof
 * @desc    Submit expense proof (IPFS hash) for a milestone
 * @access  Public
 */
router.put('/:milestoneId/submit-proof', async (req, res) => {
  try {
    const { milestoneId } = req.params;
    const { ipfsHash } = req.body;

    if (!ipfsHash) {
      return res.status(400).json({ error: 'IPFS hash is required' });
    }

    const milestone = await Milestone.findOne({ milestoneId: parseInt(milestoneId) });

    if (!milestone) {
      return res.status(404).json({ error: 'Milestone not found' });
    }

    if (milestone.status !== 'pending') {
      return res.status(400).json({ error: 'Milestone is not in pending status' });
    }

    milestone.ipfsHash = ipfsHash;
    await milestone.save();

    res.json({
      message: 'Expense proof submitted successfully',
      milestone
    });
  } catch (error) {
    console.error('Submit proof error:', error);
    res.status(500).json({ error: 'Failed to submit proof', message: error.message });
  }
});

/**
 * @route   PUT /api/milestones/:milestoneId/verify
 * @desc    Verify milestone (approve or reject)
 * @access  Public
 */
router.put('/:milestoneId/verify', async (req, res) => {
  try {
    const { milestoneId } = req.params;
    const { action, validatorAddress, rejectionReason, transactionHash, blockNumber } = req.body;

    if (!action || !['approve', 'reject'].includes(action)) {
      return res.status(400).json({ error: 'Invalid action. Must be "approve" or "reject"' });
    }

    const milestone = await Milestone.findOne({ milestoneId: parseInt(milestoneId) })
      .populate('ngoId');

    if (!milestone) {
      return res.status(404).json({ error: 'Milestone not found' });
    }

    if (milestone.status !== 'pending') {
      return res.status(400).json({ error: 'Milestone is not in pending status' });
    }

    milestone.validatorAddress = validatorAddress?.toLowerCase() || null;
    milestone.verifiedAt = new Date();
    milestone.transactionHash = transactionHash || '';
    milestone.blockNumber = blockNumber || null;

    if (action === 'approve') {
      milestone.status = 'approved';
      
      // Update NGO stats
      if (milestone.ngoId) {
        const ngo = await NGO.findById(milestone.ngoId);
        if (ngo) {
          ngo.approvedMilestones += 1;
          ngo.totalReleased += milestone.amount;
          ngo.calculateTrustScore();
          await ngo.save();
        }
      }
    } else {
      milestone.status = 'rejected';
      milestone.rejectionReason = rejectionReason || 'No reason provided';
      
      // Update NGO stats
      if (milestone.ngoId) {
        const ngo = await NGO.findById(milestone.ngoId);
        if (ngo) {
          ngo.rejectedMilestones += 1;
          ngo.totalFrozen += milestone.amount;
          ngo.calculateTrustScore();
          await ngo.save();
        }
      }
    }

    await milestone.save();

    res.json({
      message: `Milestone ${action}d successfully`,
      milestone
    });
  } catch (error) {
    console.error('Verify milestone error:', error);
    res.status(500).json({ error: 'Failed to verify milestone', message: error.message });
  }
});

export default router;

