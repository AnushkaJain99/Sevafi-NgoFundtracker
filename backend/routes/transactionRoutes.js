import express from 'express';
import Transaction from '../models/Transaction.js';

const router = express.Router();

/**
 * @route   POST /api/transactions
 * @desc    Store a blockchain transaction
 * @access  Public
 */
router.post('/', async (req, res) => {
  try {
    const {
      transactionHash,
      blockNumber,
      from,
      to,
      value,
      valueInEth,
      type,
      milestoneId,
      timestamp,
      gasUsed,
      gasPrice,
      status
    } = req.body;

    if (!transactionHash || !blockNumber || !from || !to || !value || !type) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Check if transaction already exists
    let transaction = await Transaction.findOne({ transactionHash });

    if (transaction) {
      return res.json({
        message: 'Transaction already exists',
        transaction
      });
    }

    transaction = new Transaction({
      transactionHash,
      blockNumber,
      from: from.toLowerCase(),
      to: to.toLowerCase(),
      value,
      valueInEth: valueInEth || parseFloat(value) / 1e18,
      type,
      milestoneId: milestoneId || null,
      timestamp: timestamp ? new Date(timestamp * 1000) : new Date(),
      gasUsed: gasUsed || null,
      gasPrice: gasPrice || null,
      status: status || 'pending'
    });

    await transaction.save();

    res.status(201).json({
      message: 'Transaction stored successfully',
      transaction
    });
  } catch (error) {
    console.error('Store transaction error:', error);
    res.status(500).json({ error: 'Failed to store transaction', message: error.message });
  }
});

/**
 * @route   GET /api/transactions
 * @desc    Get all transactions with optional filters
 * @access  Public
 */
router.get('/', async (req, res) => {
  try {
    const { from, to, type, limit = 50 } = req.query;
    const query = {};

    if (from) {
      query.from = from.toLowerCase();
    }
    if (to) {
      query.to = to.toLowerCase();
    }
    if (type) {
      query.type = type;
    }

    const transactions = await Transaction.find(query)
      .sort({ timestamp: -1 })
      .limit(parseInt(limit));

    res.json({ transactions, count: transactions.length });
  } catch (error) {
    console.error('Get transactions error:', error);
    res.status(500).json({ error: 'Failed to get transactions', message: error.message });
  }
});

/**
 * @route   GET /api/transactions/:transactionHash
 * @desc    Get transaction by hash
 * @access  Public
 */
router.get('/:transactionHash', async (req, res) => {
  try {
    const { transactionHash } = req.params;
    const transaction = await Transaction.findOne({ transactionHash });

    if (!transaction) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    res.json({ transaction });
  } catch (error) {
    console.error('Get transaction error:', error);
    res.status(500).json({ error: 'Failed to get transaction', message: error.message });
  }
});

/**
 * @route   GET /api/transactions/user/:walletAddress
 * @desc    Get all transactions for a user (as sender or receiver)
 * @access  Public
 */
router.get('/user/:walletAddress', async (req, res) => {
  try {
    const { walletAddress } = req.params;
    const address = walletAddress.toLowerCase();

    const transactions = await Transaction.find({
      $or: [
        { from: address },
        { to: address }
      ]
    })
      .sort({ timestamp: -1 })
      .limit(100);

    res.json({ transactions, count: transactions.length });
  } catch (error) {
    console.error('Get user transactions error:', error);
    res.status(500).json({ error: 'Failed to get user transactions', message: error.message });
  }
});

export default router;

