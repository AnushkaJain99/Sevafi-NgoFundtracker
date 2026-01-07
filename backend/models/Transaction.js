import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema({
  transactionHash: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    index: true
  },
  blockNumber: {
    type: Number,
    required: true
  },
  from: {
    type: String,
    required: true,
    lowercase: true,
    trim: true
  },
  to: {
    type: String,
    required: true,
    lowercase: true,
    trim: true
  },
  value: {
    type: String, // Store as string to handle large numbers
    required: true
  },
  valueInEth: {
    type: Number,
    required: true
  },
  type: {
    type: String,
    enum: ['donation', 'milestone_created', 'milestone_approved', 'milestone_rejected', 'funds_released', 'funds_frozen'],
    required: true
  },
  milestoneId: {
    type: Number,
    default: null
  },
  timestamp: {
    type: Date,
    required: true
  },
  gasUsed: {
    type: Number,
    default: null
  },
  gasPrice: {
    type: String,
    default: null
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'failed'],
    default: 'pending'
  }
});

transactionSchema.index({ from: 1, timestamp: -1 });
transactionSchema.index({ to: 1, timestamp: -1 });
transactionSchema.index({ type: 1, timestamp: -1 });

const Transaction = mongoose.model('Transaction', transactionSchema);

export default Transaction;

