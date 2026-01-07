import express from 'express';
import NGO from '../models/NGO.js';
import Milestone from '../models/Milestone.js';

const router = express.Router();

/**
 * @route   GET /api/ngos
 * @desc    Get all NGOs
 * @access  Public
 */
router.get('/', async (req, res) => {
  try {
    const ngos = await NGO.find().sort({ trustScore: -1, createdAt: -1 });
    res.json({ ngos, count: ngos.length });
  } catch (error) {
    console.error('Get NGOs error:', error);
    res.status(500).json({ error: 'Failed to get NGOs', message: error.message });
  }
});

/**
 * @route   GET /api/ngos/:walletAddress
 * @desc    Get NGO by wallet address
 * @access  Public
 */
router.get('/:walletAddress', async (req, res) => {
  try {
    const { walletAddress } = req.params;
    const ngo = await NGO.findOne({ walletAddress: walletAddress.toLowerCase() });

    if (!ngo) {
      return res.status(404).json({ error: 'NGO not found' });
    }

    // Get milestones for this NGO
    const milestones = await Milestone.find({ ngoAddress: walletAddress.toLowerCase() })
      .sort({ createdAt: -1 });

    res.json({ 
      ngo,
      milestones,
      stats: {
        totalMilestones: milestones.length,
        pending: milestones.filter(m => m.status === 'pending').length,
        approved: milestones.filter(m => m.status === 'approved').length,
        rejected: milestones.filter(m => m.status === 'rejected').length,
        frozen: milestones.filter(m => m.status === 'frozen').length
      }
    });
  } catch (error) {
    console.error('Get NGO error:', error);
    res.status(500).json({ error: 'Failed to get NGO', message: error.message });
  }
});

/**
 * @route   PUT /api/ngos/:walletAddress/trust-score
 * @desc    Update NGO trust score (usually called after milestone verification)
 * @access  Public (for demo)
 */
router.put('/:walletAddress/trust-score', async (req, res) => {
  try {
    const { walletAddress } = req.params;
    const ngo = await NGO.findOne({ walletAddress: walletAddress.toLowerCase() });

    if (!ngo) {
      return res.status(404).json({ error: 'NGO not found' });
    }

    // Recalculate trust score based on milestones
    const milestones = await Milestone.find({ ngoAddress: walletAddress.toLowerCase() });
    ngo.milestonesCount = milestones.length;
    ngo.approvedMilestones = milestones.filter(m => m.status === 'approved').length;
    ngo.rejectedMilestones = milestones.filter(m => m.status === 'rejected' || m.status === 'frozen').length;
    
    ngo.calculateTrustScore();
    await ngo.save();

    res.json({ message: 'Trust score updated', ngo });
  } catch (error) {
    console.error('Update trust score error:', error);
    res.status(500).json({ error: 'Failed to update trust score', message: error.message });
  }
});

export default router;

