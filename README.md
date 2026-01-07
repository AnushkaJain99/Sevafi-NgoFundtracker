# NGO Fund Utilization Tracker

A transparent, blockchain-based platform for tracking NGO fund utilization with automated accountability and trust verification.

## 🎯 Overview

This project demonstrates a complete Web3 solution for NGO fund tracking, featuring:
- **Blockchain Transparency**: All transactions recorded on-chain
- **IPFS Storage**: Decentralized storage for expense proofs
- **Role-Based Access**: Donor, NGO, Validator, and Admin dashboards
- **Automated Verification**: Smart contract-based fund release/freeze mechanism
- **Modern UI**: Beautiful, animated interface built with React and Framer Motion

## 🏗️ Architecture

```
├── contracts/          # Solidity smart contracts
├── backend/            # Node.js + Express + MongoDB API
└── frontend/           # React + Vite + Tailwind + Framer Motion
```

## 🚀 Tech Stack

### Frontend
- **React 18** with Vite
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Ethers.js** for Web3 interactions
- **React Router** for navigation

### Backend
- **Node.js** with Express
- **MongoDB** with Mongoose
- **Pinata SDK** for IPFS integration
- **Multer** for file uploads

### Web3
- **Solidity** smart contracts
- **MetaMask** wallet integration
- **Ethers.js** for contract interactions

## 📋 Prerequisites

- Node.js 18+ and npm
- MongoDB (local or cloud instance)
- MetaMask browser extension
- Pinata account (for IPFS) - Optional for demo

## 🔧 Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd ngo-fund-tracker
```

### 2. Backend Setup

```bash
cd backend
npm install

# Create .env file
cp .env.example .env

# Edit .env with your configuration:
# MONGODB_URI=mongodb://localhost:27017/ngo-fund-tracker
# PINATA_JWT_TOKEN=your_pinata_jwt_token (optional)
# PORT=5000
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install

# Create .env file
cp .env.example .env

# Edit .env:
# VITE_API_BASE_URL=http://localhost:5000/api
# VITE_CONTRACT_ADDRESS=your_contract_address (after deployment)
```

### 4. Smart Contract (Optional - for demo)

The contract is provided as a scaffold. To deploy:

```bash
cd contracts
# Use Hardhat, Foundry, or Remix to compile and deploy
# Update VITE_CONTRACT_ADDRESS in frontend/.env
```

## 🎮 Running the Application

### Start MongoDB

```bash
# If using local MongoDB
mongod
```

### Start Backend Server

```bash
cd backend
npm run dev
# Server runs on http://localhost:5000
```

### Start Frontend

```bash
cd frontend
npm run dev
# App runs on http://localhost:3000
```

## 📖 Usage Flow

### 1. Connect Wallet
- Navigate to the app
- Click "Connect Wallet"
- Approve MetaMask connection
- Select your role (Donor, NGO, or Validator)

### 2. Donor Flow
- View donation statistics
- Make donations (ETH)
- Track fund utilization through milestones
- View blockchain transaction proofs

### 3. NGO Flow
- Create milestones for fund requests
- Upload expense proofs to IPFS
- Submit milestones for verification
- Track trust score and fund status

### 4. Validator Flow
- View pending milestones
- Review expense proofs on IPFS
- Approve milestones (releases funds)
- Reject milestones (freezes funds)

## 🔐 Smart Contract Features

### Key Functions

**Donor Functions:**
- `donate()` - Donate ETH to the contract

**NGO Functions:**
- `createMilestone(amount, description)` - Create a new milestone
- `submitExpenseProof(milestoneId, ipfsHash)` - Submit expense proof

**Validator Functions:**
- `approveMilestone(milestoneId)` - Approve and release funds
- `rejectMilestone(milestoneId, reason)` - Reject and freeze funds

**Admin Functions:**
- `addValidator(address)` - Add validator
- `registerNGO(address)` - Register NGO

## 📁 Project Structure

```
ngo-fund-tracker/
├── contracts/
│   ├── NGOFundTracker.sol    # Main smart contract
│   └── README.md
├── backend/
│   ├── models/               # MongoDB schemas
│   │   ├── User.js
│   │   ├── NGO.js
│   │   ├── Milestone.js
│   │   └── Transaction.js
│   ├── routes/                # API routes
│   │   ├── userRoutes.js
│   │   ├── ngoRoutes.js
│   │   ├── milestoneRoutes.js
│   │   ├── transactionRoutes.js
│   │   └── ipfsRoutes.js
│   ├── server.js
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/        # Reusable components
    │   │   ├── Layout.jsx
    │   │   └── GlobalAlerts.jsx
    │   ├── contexts/          # React contexts
    │   │   ├── WalletContext.jsx
    │   │   └── AlertContext.jsx
    │   ├── pages/             # Page components
    │   │   ├── LandingPage.jsx
    │   │   ├── WalletConnect.jsx
    │   │   ├── DonorDashboard.jsx
    │   │   ├── NGODashboard.jsx
    │   │   └── ValidatorDashboard.jsx
    │   ├── services/          # API and contract services
    │   │   ├── api.js
    │   │   └── contractService.js
    │   ├── App.jsx
    │   └── main.jsx
    └── package.json
```

## 🔑 Environment Variables

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ngo-fund-tracker
PINATA_JWT_TOKEN=your_pinata_jwt_token
PINATA_GATEWAY_URL=gateway.pinata.cloud
```

### Frontend (.env)
```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_CONTRACT_ADDRESS=0x...
```

## 🎨 Features

### Frontend Features
- ✅ Animated landing page with fund flow visualization
- ✅ MetaMask wallet connection
- ✅ Role-based dashboards (Donor, NGO, Validator)
- ✅ Real-time fund tracking
- ✅ IPFS file viewing
- ✅ Blockchain transaction links
- ✅ Trust score visualization
- ✅ Global alerts for fund status

### Backend Features
- ✅ RESTful API with Express
- ✅ MongoDB data persistence
- ✅ IPFS integration via Pinata
- ✅ User role management
- ✅ Milestone tracking
- ✅ Transaction history
- ✅ Trust score calculation

### Smart Contract Features
- ✅ Fund locking mechanism
- ✅ Milestone management
- ✅ Automated fund release on approval
- ✅ Automated fund freeze on rejection
- ✅ Event emission for tracking
- ✅ View functions for transparency

## 🧪 Demo Mode

The application includes demo mode features:
- Mock transaction hashes for testing
- Simulated contract interactions
- Fallback data when contract not deployed

## 🚨 Important Notes

1. **Contract Deployment**: The smart contract is provided as a scaffold. Deploy to a test network (Sepolia, Mumbai) for full functionality.

2. **IPFS Setup**: Get a Pinata JWT token from [pinata.cloud](https://pinata.cloud) for IPFS uploads. The app works without it but file uploads will fail.

3. **Security**: This is a demo/hackathon project. For production:
   - Add authentication middleware
   - Implement rate limiting
   - Add input validation
   - Audit smart contracts
   - Use OpenZeppelin libraries

4. **Network**: Ensure MetaMask is connected to the correct network matching your contract deployment.

## 📝 API Endpoints

### Users
- `POST /api/users/register` - Register user
- `GET /api/users/:walletAddress` - Get user
- `PUT /api/users/:walletAddress/role` - Update role

### NGOs
- `GET /api/ngos` - Get all NGOs
- `GET /api/ngos/:walletAddress` - Get NGO details
- `PUT /api/ngos/:walletAddress/trust-score` - Update trust score

### Milestones
- `POST /api/milestones` - Create milestone
- `GET /api/milestones` - Get milestones
- `PUT /api/milestones/:id/submit-proof` - Submit expense proof
- `PUT /api/milestones/:id/verify` - Verify milestone

### Transactions
- `POST /api/transactions` - Store transaction
- `GET /api/transactions` - Get transactions
- `GET /api/transactions/user/:address` - Get user transactions

### IPFS
- `POST /api/ipfs/upload` - Upload file to IPFS
- `POST /api/ipfs/upload-json` - Upload JSON to IPFS
- `GET /api/ipfs/:hash` - Get IPFS file info

## 🤝 Contributing

This is a hackathon/demo project. Feel free to:
- Improve UI/UX
- Add more features
- Enhance security
- Optimize smart contracts
- Add tests

## 📄 License

MIT License - Feel free to use for hackathons and learning!

## 🎓 Learning Resources

- [Ethers.js Documentation](https://docs.ethers.org/)
- [Solidity Documentation](https://docs.soliditylang.org/)
- [Pinata IPFS Guide](https://docs.pinata.cloud/)
- [Framer Motion](https://www.framer.com/motion/)

## 🙏 Acknowledgments

Built for transparency and trust in NGO fund management using Web3 technology.

---

**Note**: This is a demonstration project. Ensure proper security audits and testing before deploying to production networks.

