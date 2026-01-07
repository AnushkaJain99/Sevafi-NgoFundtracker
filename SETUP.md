# SevaFi Quick Setup Guide

## 🚀 Quick Start (5 minutes)

### Prerequisites
- Node.js v16+
- npm or yarn
- Git
- MongoDB (local or Atlas)

### Step 1: Clone Repository
```bash
git clone https://github.com/ASujal404/Private.git
cd Private
```

### Step 2: Setup Backend
```bash
cd backend
npm install
```

Create `backend/.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ngo-fund-tracker
PINATA_JWT_TOKEN=your_token_here
PINATA_GATEWAY_URL=your_gateway_url
```

### Step 3: Setup Frontend
```bash
cd ../frontend
npm install
```

Create `frontend/.env`:
```
VITE_API_BASE_URL=http://localhost:5000/api
VITE_CONTRACT_ADDRESS=
```

### Step 4: Run Development Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### Step 5: Access Application
- Frontend: http://localhost:3000/
- Backend API: http://localhost:5000/

---

## 📁 Project Structure

```
SevaFi/
├── frontend/              # React + Vite
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── pages/        # Page components
│   │   ├── contexts/     # React contexts
│   │   ├── services/     # API services
│   │   └── App.jsx
│   └── package.json
├── backend/               # Node.js + Express
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   ├── server.js
│   └── package.json
├── contracts/            # Smart contracts
│   └── NGOFundTracker.sol
├── CONTRIBUTING.md       # Contribution guidelines
├── COLLABORATORS.md      # Team collaboration guide
└── README.md
```

---

## 🔧 Available Commands

### Frontend
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

### Backend
```bash
npm start        # Start server
npm run dev      # Start with nodemon
npm test         # Run tests
```

---

## 🌐 Environment Variables

### Backend (.env)
| Variable | Description | Example |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| MONGODB_URI | MongoDB connection | mongodb://localhost:27017/ngo-fund-tracker |
| PINATA_JWT_TOKEN | IPFS token | your_token |
| PINATA_GATEWAY_URL | IPFS gateway | gateway.pinata.cloud |

### Frontend (.env)
| Variable | Description | Example |
|----------|-------------|---------|
| VITE_API_BASE_URL | Backend API URL | http://localhost:5000/api |
| VITE_CONTRACT_ADDRESS | Smart contract address | 0x... |

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# macOS/Linux
lsof -ti:3000 | xargs kill -9
lsof -ti:5000 | xargs kill -9

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### MongoDB Connection Error
```bash
# Check if MongoDB is running
mongod

# Or use MongoDB Atlas
# Update MONGODB_URI in .env
```

### Module Not Found
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Port 3000 Already in Use
```bash
# Frontend will automatically use port 3001
# Check terminal output for actual port
```

---

## 📚 Key Features

### 1. Immutable Records
- Blockchain-based transaction records
- Permanent and tamper-proof
- Complete audit trail

### 2. Real-time Tracking
- Live fund monitoring
- Instant notifications
- Progress updates

### 3. Trust Score System
- NGO performance ratings
- Donor confidence building
- Transparent methodology

### 4. Secure & Decentralized
- Smart contract fund management
- Multi-signature verification
- No single point of failure

### 5. Instant Verification
- Automated milestone verification
- Smart contract execution
- Instant fund release

### 6. Analytics Dashboard
- Comprehensive reporting
- Fund utilization insights
- Performance metrics

---

## 👥 User Roles

### Donor
- Contribute funds
- Track contributions
- View impact
- Rate NGOs

### NGO
- Create milestones
- Submit expense proofs
- Track fund utilization
- Build trust score

### Validator
- Verify milestones
- Approve fund release
- Monitor compliance
- Ensure transparency

---

## 🔐 Security

### Best Practices
- Never commit `.env` files
- Use strong passwords
- Enable 2FA on GitHub
- Review code before merging
- Keep dependencies updated

### Sensitive Data
- API keys in environment variables
- Database credentials in `.env`
- Private keys in secure storage
- Never hardcode secrets

---

## 📖 Documentation

- [CONTRIBUTING.md](./CONTRIBUTING.md) - Contribution guidelines
- [COLLABORATORS.md](./COLLABORATORS.md) - Team collaboration
- [README.md](./README.md) - Project overview
- [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) - Technical details

---

## 🤝 Getting Help

1. **Check Documentation** - Read relevant .md files
2. **Search Issues** - Look for similar problems
3. **Create Issue** - Detailed bug reports
4. **Contact Team** - Reach out to collaborators

---

## 📝 Git Workflow

### Create Feature Branch
```bash
git checkout -b feature/your-feature-name
```

### Commit Changes
```bash
git add .
git commit -m "feat: describe your changes"
```

### Push to Remote
```bash
git push origin feature/your-feature-name
```

### Create Pull Request
- Go to GitHub
- Click "Compare & pull request"
- Add description
- Request review

---

## 🚀 Deployment

### Frontend (Vercel/Netlify)
1. Connect GitHub repository
2. Set environment variables
3. Deploy on push

### Backend (Heroku/AWS)
1. Set environment variables
2. Deploy using CLI
3. Verify endpoints

---

## 📞 Support

- **GitHub Issues**: Bug reports and features
- **Discussions**: Questions and ideas
- **Email**: developer@sevafi.com
- **Discord**: #sevafi-development

---

## ✅ Checklist

- [ ] Repository cloned
- [ ] Dependencies installed
- [ ] Environment variables set
- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] Can access http://localhost:3000/
- [ ] Can access http://localhost:5000/api/health
- [ ] Read CONTRIBUTING.md
- [ ] Ready to contribute!

---

**Happy Coding! 🎉**

For detailed information, see [CONTRIBUTING.md](./CONTRIBUTING.md) and [COLLABORATORS.md](./COLLABORATORS.md)
