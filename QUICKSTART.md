# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### Step 2: Setup Environment Variables

**Backend** (`backend/.env`):
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ngo-fund-tracker
PINATA_JWT_TOKEN=  # Optional - leave empty for demo
```

**Frontend** (`frontend/.env`):
```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_CONTRACT_ADDRESS=  # Optional - leave empty for demo
```

### Step 3: Start MongoDB

```bash
# If MongoDB is installed locally
mongod

# Or use MongoDB Atlas (cloud) and update MONGODB_URI
```

### Step 4: Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### Step 5: Open in Browser

1. Navigate to `http://localhost:3000`
2. Install MetaMask extension if not installed
3. Connect your wallet
4. Select a role (Donor, NGO, or Validator)
5. Start exploring!

## 🎯 Demo Mode

The app works in demo mode without:
- Contract deployment (uses mock transactions)
- IPFS setup (shows placeholder messages)

## 🔧 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check `MONGODB_URI` in `backend/.env`
- Try: `mongodb://127.0.0.1:27017/ngo-fund-tracker`

### MetaMask Not Detected
- Install MetaMask browser extension
- Refresh the page
- Ensure MetaMask is unlocked

### IPFS Upload Fails
- Get JWT token from [pinata.cloud](https://pinata.cloud)
- Add to `backend/.env` as `PINATA_JWT_TOKEN`
- Or skip IPFS features for demo

### Port Already in Use
- Change `PORT` in `backend/.env`
- Update `VITE_API_BASE_URL` in `frontend/.env`

## 📱 Test Accounts

For demo purposes, you can:
1. Use any MetaMask wallet
2. Switch between roles by disconnecting and reconnecting
3. Use testnet ETH (Sepolia, Mumbai) for real transactions

## ✅ Verify Installation

1. ✅ Backend server running on port 5000
2. ✅ Frontend running on port 3000
3. ✅ MongoDB connected
4. ✅ MetaMask installed
5. ✅ Can connect wallet
6. ✅ Can select role
7. ✅ Dashboard loads

Happy coding! 🎉

