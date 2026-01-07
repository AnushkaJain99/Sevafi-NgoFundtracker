# Smart Contract - NGO Fund Tracker

## Overview
Solidity smart contract for transparent NGO fund utilization tracking with automated accountability.

## Features
- Donation management with fund locking
- Milestone creation and tracking
- IPFS-based expense proof submission
- Validator verification system
- Automated fund release on approval
- Automated fund freeze on rejection

## Contract Functions

### Admin Functions
- `addValidator(address)` - Add a validator
- `removeValidator(address)` - Remove a validator
- `registerNGO(address)` - Register an NGO address

### Donor Functions
- `donate()` - Donate ETH to the contract (payable)

### NGO Functions
- `createMilestone(uint256 amount, string description)` - Create a new milestone
- `submitExpenseProof(uint256 milestoneId, string ipfsHash)` - Submit expense proof with IPFS hash

### Validator Functions
- `approveMilestone(uint256 milestoneId)` - Approve milestone and release funds
- `rejectMilestone(uint256 milestoneId, string reason)` - Reject milestone and freeze funds

### View Functions
- `getMilestone(uint256)` - Get milestone details
- `getContractStats()` - Get contract statistics
- `getNGOMilestones(address)` - Get milestones for an NGO
- `getDonations()` - Get all donations

## Deployment Notes
- This is a scaffold contract for development
- Deploy to a test network (Sepolia, Mumbai, etc.) for testing
- Ensure proper access control and security audits before mainnet deployment
- Use OpenZeppelin libraries for production (Ownable, ReentrancyGuard, etc.)

## Compilation
```bash
# Using Hardhat or Foundry
npx hardhat compile
# or
forge build
```

