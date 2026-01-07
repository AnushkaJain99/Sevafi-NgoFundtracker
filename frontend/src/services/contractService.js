import { ethers } from 'ethers';

// Contract ABI (simplified - in production, import from compiled contract)
const CONTRACT_ABI = [
  "function donate() payable",
  "function createMilestone(uint256 _amount, string memory _description)",
  "function submitExpenseProof(uint256 _milestoneId, string memory _ipfsHash)",
  "function approveMilestone(uint256 _milestoneId)",
  "function rejectMilestone(uint256 _milestoneId, string memory _reason)",
  "function getMilestone(uint256 _milestoneId) view returns (uint256 id, uint256 amount, string memory description, string memory ipfsHash, uint8 status, address ngoAddress, uint256 createdAt, uint256 verifiedAt)",
  "function getContractStats() view returns (uint256 _totalDonations, uint256 _totalReleased, uint256 _totalFrozen, uint256 _contractBalance, uint256 _milestoneCount)",
  "function getNGOMilestones(address _ngo) view returns (uint256[] memory)",
  "function getDonations() view returns (tuple(address donor, uint256 amount, uint256 timestamp, bool isActive)[] memory)",
  "event DonationReceived(address indexed donor, uint256 amount, uint256 timestamp)",
  "event MilestoneCreated(uint256 indexed milestoneId, address indexed ngo, uint256 amount, string description)",
  "event ExpenseProofSubmitted(uint256 indexed milestoneId, string ipfsHash)",
  "event MilestoneApproved(uint256 indexed milestoneId, address indexed validator)",
  "event MilestoneRejected(uint256 indexed milestoneId, address indexed validator, string reason)",
  "event FundsReleased(uint256 indexed milestoneId, address indexed ngo, uint256 amount)",
  "event FundsFrozen(uint256 indexed milestoneId, address indexed ngo, uint256 amount)"
];

const CONTRACT_ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS || '';

export const getContract = (signer) => {
  if (!CONTRACT_ADDRESS) {
    throw new Error('Contract address not configured');
  }
  return new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
};

export const getContractWithProvider = (provider) => {
  if (!CONTRACT_ADDRESS) {
    throw new Error('Contract address not configured');
  }
  return new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);
};

export const donate = async (signer, amount) => {
  const contract = getContract(signer);
  const tx = await contract.donate({ value: ethers.parseEther(amount.toString()) });
  const receipt = await tx.wait();
  return { tx, receipt };
};

export const createMilestone = async (signer, amount, description) => {
  const contract = getContract(signer);
  const tx = await contract.createMilestone(
    ethers.parseEther(amount.toString()),
    description
  );
  const receipt = await tx.wait();
  return { tx, receipt };
};

export const submitExpenseProof = async (signer, milestoneId, ipfsHash) => {
  const contract = getContract(signer);
  const tx = await contract.submitExpenseProof(milestoneId, ipfsHash);
  const receipt = await tx.wait();
  return { tx, receipt };
};

export const approveMilestone = async (signer, milestoneId) => {
  const contract = getContract(signer);
  const tx = await contract.approveMilestone(milestoneId);
  const receipt = await tx.wait();
  return { tx, receipt };
};

export const rejectMilestone = async (signer, milestoneId, reason) => {
  const contract = getContract(signer);
  const tx = await contract.rejectMilestone(milestoneId, reason);
  const receipt = await tx.wait();
  return { tx, receipt };
};

export const getMilestone = async (provider, milestoneId) => {
  const contract = getContractWithProvider(provider);
  const milestone = await contract.getMilestone(milestoneId);
  return {
    id: milestone[0].toString(),
    amount: ethers.formatEther(milestone[1]),
    description: milestone[2],
    ipfsHash: milestone[3],
    status: milestone[4],
    ngoAddress: milestone[5],
    createdAt: milestone[6].toString(),
    verifiedAt: milestone[7].toString()
  };
};

export const getContractStats = async (provider) => {
  const contract = getContractWithProvider(provider);
  const stats = await contract.getContractStats();
  return {
    totalDonations: ethers.formatEther(stats[0]),
    totalReleased: ethers.formatEther(stats[1]),
    totalFrozen: ethers.formatEther(stats[2]),
    contractBalance: ethers.formatEther(stats[3]),
    milestoneCount: stats[4].toString()
  };
};

export const getNGOMilestones = async (provider, ngoAddress) => {
  const contract = getContractWithProvider(provider);
  const milestoneIds = await contract.getNGOMilestones(ngoAddress);
  return milestoneIds.map(id => id.toString());
};

export const getDonations = async (provider) => {
  const contract = getContractWithProvider(provider);
  const donations = await contract.getDonations();
  return donations.map(donation => ({
    donor: donation.donor,
    amount: ethers.formatEther(donation.amount),
    timestamp: donation.timestamp.toString(),
    isActive: donation.isActive
  }));
};

