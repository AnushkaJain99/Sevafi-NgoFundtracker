import mongoose from 'mongoose';

const ngoSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  walletAddress: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    index: true
  },
  description: {
    type: String,
    default: ''
  },
  trustScore: {
    type: Number,
    default: 100,
    min: 0,
    max: 100
  },
  totalDonations: {
    type: Number,
    default: 0
  },
  totalReleased: {
    type: Number,
    default: 0
  },
  totalFrozen: {
    type: Number,
    default: 0
  },
  milestonesCount: {
    type: Number,
    default: 0
  },
  approvedMilestones: {
    type: Number,
    default: 0
  },
  rejectedMilestones: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Calculate trust score based on performance
ngoSchema.methods.calculateTrustScore = function() {
  if (this.milestonesCount === 0) {
    this.trustScore = 100;
    return;
  }
  
  const approvalRate = this.approvedMilestones / this.milestonesCount;
  this.trustScore = Math.round(approvalRate * 100);
};

ngoSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  this.calculateTrustScore();
  next();
});

const NGO = mongoose.model('NGO', ngoSchema);

export default NGO;

