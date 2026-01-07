// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title NGOFundTracker
 * @dev Smart contract for transparent NGO fund utilization tracking
 * @notice This contract manages donations, milestones, and automated fund release/freeze
 */
contract NGOFundTracker {
    // ============ STRUCTS ============
    
    struct Milestone {
        uint256 id;
        uint256 amount;
        string description;
        string ipfsHash; // IPFS CID for expense proof
        Status status;
        address ngoAddress;
        uint256 createdAt;
        uint256 verifiedAt;
    }
    
    struct Donation {
        address donor;
        uint256 amount;
        uint256 timestamp;
        bool isActive;
    }
    
    enum Status {
        Pending,    // Milestone created, awaiting verification
        Approved,   // Validator approved, funds released
        Rejected,   // Validator rejected, funds frozen
        Frozen      // Funds frozen due to rejection
    }
    
    // ============ STATE VARIABLES ============
    
    address public admin;
    mapping(address => bool) public validators;
    mapping(address => bool) public ngoAddresses;
    
    uint256 public totalDonations;
    uint256 public totalReleased;
    uint256 public totalFrozen;
    
    Milestone[] public milestones;
    Donation[] public donations;
    
    mapping(address => uint256[]) public donorMilestones; // donor => milestone IDs
    mapping(address => uint256[]) public ngoMilestones;  // NGO => milestone IDs
    mapping(uint256 => address) public milestoneValidator; // milestone ID => validator
    
    // ============ EVENTS ============
    
    event DonationReceived(address indexed donor, uint256 amount, uint256 timestamp);
    event MilestoneCreated(uint256 indexed milestoneId, address indexed ngo, uint256 amount, string description);
    event ExpenseProofSubmitted(uint256 indexed milestoneId, string ipfsHash);
    event MilestoneApproved(uint256 indexed milestoneId, address indexed validator);
    event MilestoneRejected(uint256 indexed milestoneId, address indexed validator, string reason);
    event FundsReleased(uint256 indexed milestoneId, address indexed ngo, uint256 amount);
    event FundsFrozen(uint256 indexed milestoneId, address indexed ngo, uint256 amount);
    
    // ============ MODIFIERS ============
    
    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin can perform this action");
        _;
    }
    
    modifier onlyValidator() {
        require(validators[msg.sender], "Only validators can perform this action");
        _;
    }
    
    modifier onlyNGO() {
        require(ngoAddresses[msg.sender], "Only registered NGOs can perform this action");
        _;
    }
    
    modifier validMilestone(uint256 _milestoneId) {
        require(_milestoneId < milestones.length, "Invalid milestone ID");
        _;
    }
    
    // ============ CONSTRUCTOR ============
    
    constructor() {
        admin = msg.sender;
    }
    
    // ============ ADMIN FUNCTIONS ============
    
    /**
     * @dev Add a validator address
     */
    function addValidator(address _validator) external onlyAdmin {
        validators[_validator] = true;
    }
    
    /**
     * @dev Remove a validator address
     */
    function removeValidator(address _validator) external onlyAdmin {
        validators[_validator] = false;
    }
    
    /**
     * @dev Register an NGO address
     */
    function registerNGO(address _ngo) external onlyAdmin {
        ngoAddresses[_ngo] = true;
    }
    
    // ============ DONOR FUNCTIONS ============
    
    /**
     * @dev Donate funds to the contract
     * @notice Funds are locked in the contract until milestones are approved
     */
    function donate() external payable {
        require(msg.value > 0, "Donation amount must be greater than 0");
        
        donations.push(Donation({
            donor: msg.sender,
            amount: msg.value,
            timestamp: block.timestamp,
            isActive: true
        }));
        
        totalDonations += msg.value;
        
        emit DonationReceived(msg.sender, msg.value, block.timestamp);
    }
    
    // ============ NGO FUNCTIONS ============
    
    /**
     * @dev Create a new milestone for fund utilization
     * @param _amount Amount of funds requested for this milestone
     * @param _description Description of the milestone
     */
    function createMilestone(uint256 _amount, string memory _description) external onlyNGO {
        require(_amount > 0, "Milestone amount must be greater than 0");
        require(address(this).balance >= totalReleased + _amount, "Insufficient funds in contract");
        
        uint256 milestoneId = milestones.length;
        
        milestones.push(Milestone({
            id: milestoneId,
            amount: _amount,
            description: _description,
            ipfsHash: "",
            status: Status.Pending,
            ngoAddress: msg.sender,
            createdAt: block.timestamp,
            verifiedAt: 0
        }));
        
        ngoMilestones[msg.sender].push(milestoneId);
        
        emit MilestoneCreated(milestoneId, msg.sender, _amount, _description);
    }
    
    /**
     * @dev Submit expense proof (IPFS hash) for a milestone
     * @param _milestoneId ID of the milestone
     * @param _ipfsHash IPFS CID of the expense proof document
     */
    function submitExpenseProof(uint256 _milestoneId, string memory _ipfsHash) external onlyNGO validMilestone(_milestoneId) {
        Milestone storage milestone = milestones[_milestoneId];
        require(milestone.ngoAddress == msg.sender, "Not authorized for this milestone");
        require(milestone.status == Status.Pending, "Milestone must be in Pending status");
        require(bytes(_ipfsHash).length > 0, "IPFS hash cannot be empty");
        
        milestone.ipfsHash = _ipfsHash;
        
        emit ExpenseProofSubmitted(_milestoneId, _ipfsHash);
    }
    
    // ============ VALIDATOR FUNCTIONS ============
    
    /**
     * @dev Approve a milestone and release funds
     * @param _milestoneId ID of the milestone to approve
     */
    function approveMilestone(uint256 _milestoneId) external onlyValidator validMilestone(_milestoneId) {
        Milestone storage milestone = milestones[_milestoneId];
        require(milestone.status == Status.Pending, "Milestone must be in Pending status");
        require(bytes(milestone.ipfsHash).length > 0, "Expense proof must be submitted first");
        require(address(this).balance >= milestone.amount, "Insufficient contract balance");
        
        milestone.status = Status.Approved;
        milestone.verifiedAt = block.timestamp;
        milestoneValidator[_milestoneId] = msg.sender;
        
        // Release funds to NGO
        (bool success, ) = milestone.ngoAddress.call{value: milestone.amount}("");
        require(success, "Fund transfer failed");
        
        totalReleased += milestone.amount;
        
        emit MilestoneApproved(_milestoneId, msg.sender);
        emit FundsReleased(_milestoneId, milestone.ngoAddress, milestone.amount);
    }
    
    /**
     * @dev Reject a milestone and freeze funds
     * @param _milestoneId ID of the milestone to reject
     * @param _reason Reason for rejection
     */
    function rejectMilestone(uint256 _milestoneId, string memory _reason) external onlyValidator validMilestone(_milestoneId) {
        Milestone storage milestone = milestones[_milestoneId];
        require(milestone.status == Status.Pending, "Milestone must be in Pending status");
        
        milestone.status = Status.Rejected;
        milestone.verifiedAt = block.timestamp;
        milestoneValidator[_milestoneId] = msg.sender;
        
        // Freeze funds (keep in contract)
        totalFrozen += milestone.amount;
        
        emit MilestoneRejected(_milestoneId, msg.sender, _reason);
        emit FundsFrozen(_milestoneId, milestone.ngoAddress, milestone.amount);
    }
    
    // ============ VIEW FUNCTIONS ============
    
    /**
     * @dev Get total number of milestones
     */
    function getMilestoneCount() external view returns (uint256) {
        return milestones.length;
    }
    
    /**
     * @dev Get milestone details
     */
    function getMilestone(uint256 _milestoneId) external view validMilestone(_milestoneId) returns (
        uint256 id,
        uint256 amount,
        string memory description,
        string memory ipfsHash,
        Status status,
        address ngoAddress,
        uint256 createdAt,
        uint256 verifiedAt
    ) {
        Milestone memory milestone = milestones[_milestoneId];
        return (
            milestone.id,
            milestone.amount,
            milestone.description,
            milestone.ipfsHash,
            milestone.status,
            milestone.ngoAddress,
            milestone.createdAt,
            milestone.verifiedAt
        );
    }
    
    /**
     * @dev Get contract statistics
     */
    function getContractStats() external view returns (
        uint256 _totalDonations,
        uint256 _totalReleased,
        uint256 _totalFrozen,
        uint256 _contractBalance,
        uint256 _milestoneCount
    ) {
        return (
            totalDonations,
            totalReleased,
            totalFrozen,
            address(this).balance,
            milestones.length
        );
    }
    
    /**
     * @dev Get milestones for a specific NGO
     */
    function getNGOMilestones(address _ngo) external view returns (uint256[] memory) {
        return ngoMilestones[_ngo];
    }
    
    /**
     * @dev Get all donations
     */
    function getDonations() external view returns (Donation[] memory) {
        return donations;
    }
    
    /**
     * @dev Receive function to accept ETH
     */
    receive() external payable {
        if (msg.value > 0) {
            donations.push(Donation({
                donor: msg.sender,
                amount: msg.value,
                timestamp: block.timestamp,
                isActive: true
            }));
            totalDonations += msg.value;
            emit DonationReceived(msg.sender, msg.value, block.timestamp);
        }
    }
}

