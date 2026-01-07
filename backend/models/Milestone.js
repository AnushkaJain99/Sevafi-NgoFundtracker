import mongoose from 'mongoose';

const milestoneSchema = new mongoose.Schema({
  milestoneId: {
    type: Number,
    required: true,
    unique: true
  },
  ngoId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'NGO',
    required: true
  },
  ngoAddress: {
    type: String,
    required: true,
    lowercase: true,
    trim: true
  },
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  ipfsHash: {
    type: String,
    default: '',
    trim: true
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'frozen'],
    default: 'pending'
  },
  validatorAddress: {
    type: String,
    default: null,
    lowercase: true,
    trim: true
  },
  rejectionReason: {
    type: String,
    default: ''
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  verifiedAt: {
    type: Date,
    default: null
  },
  transactionHash: {
    type: String,
    default: ''
  },
  blockNumber: {
    type: Number,
    default: null
  }
});

const Milestone = mongoose.model('Milestone', milestoneSchema);

export default Milestone;

