# SevaFi Authentication System

Complete Firebase authentication with Google OAuth integration for SevaFi.

## 📋 Quick Links

- **Quick Start**: [QUICK_START_AUTH.md](./QUICK_START_AUTH.md) - Get running in 5 minutes
- **Setup Guide**: [FIREBASE_SETUP.md](./FIREBASE_SETUP.md) - Detailed Firebase configuration
- **Integration Guide**: [AUTH_INTEGRATION_GUIDE.md](./AUTH_INTEGRATION_GUIDE.md) - How to use in your app
- **Architecture**: [AUTH_ARCHITECTURE.md](./AUTH_ARCHITECTURE.md) - System design and diagrams
- **Code Examples**: [AUTH_CODE_EXAMPLES.md](./AUTH_CODE_EXAMPLES.md) - Practical code samples
- **Deployment**: [DEPLOYMENT_AUTH.md](./DEPLOYMENT_AUTH.md) - Production deployment guide
- **Implementation Summary**: [AUTH_IMPLEMENTATION_SUMMARY.md](./AUTH_IMPLEMENTATION_SUMMARY.md) - What's been built

## ✨ Features

✅ **Email/Password Authentication**
- Secure signup and login
- Password validation
- Form error handling

✅ **Google OAuth**
- One-click sign up/in
- Automatic profile population
- Seamless integration

✅ **Role-Based Access Control**
- Three roles: Donor, NGO, Validator
- Role selection after signup
- Protected routes by role
- Role-specific dashboards

✅ **User Profile Management**
- Display name
- Profile photo
- Email
- Role
- Update capability

✅ **Session Management**
- Automatic token refresh
- Persistent login
- Secure logout
- Token expiration handling

✅ **Security**
- Firebase ID tokens (JWT)
- Token verification middleware
- Protected API endpoints
- Input validation
- CORS protection

✅ **User Experience**
- Loading states
- Error messages
- Form validation
- Responsive design
- Smooth transitions

## 🚀 Getting Started

### 1. Quick Setup (5 minutes)

Follow [QUICK_START_AUTH.md](./QUICK_START_AUTH.md) for the fastest way to get running.

### 2. Detailed Setup

For complete setup instructions, see [FIREBASE_SETUP.md](./FIREBASE_SETUP.md).

### 3. Start Development

```bash
# Terminal 1 - Backend
cd backend
npm install
npm run dev

# Terminal 2 - Frontend
cd frontend
npm install
npm run dev
```

Visit `http://localhost:3000` and test the authentication flow.

## 📁 What's Included

### Backend
- `config/firebase.js` - Firebase Admin SDK setup
- `middleware/authMiddleware.js` - Token verification
- `routes/authRoutes.js` - Authentication endpoints
- Updated `server.js` with auth routes

### Frontend
- `config/firebase.js` - Firebase SDK setup
- `contexts/AuthContext.jsx` - Auth state management
- `pages/Login.jsx` - Login page
- `pages/Signup.jsx` - Signup page
- `pages/RoleSelection.jsx` - Role selection
- `components/ProtectedRoute.jsx` - Route protection
- Updated `components/Layout.jsx` - Auth UI
- Updated `App.jsx` - Auth routes

### Documentation
- `QUICK_START_AUTH.md` - 5-minute setup
- `FIREBASE_SETUP.md` - Complete setup guide
- `AUTH_INTEGRATION_GUIDE.md` - Integration reference
- `AUTH_ARCHITECTURE.md` - System design
- `AUTH_CODE_EXAMPLES.md` - Code samples
- `DEPLOYMENT_AUTH.md` - Production guide
- `AUTH_IMPLEMENTATION_SUMMARY.md` - What's built

## 🔐 Authentication Flow

```
User visits app
    ↓
AuthProvider checks Firebase auth state
    ↓
If logged in → Fetch user data from backend
If not logged in → Show login/signup buttons
    ↓
User signs up/in with email or Google
    ↓
Firebase creates account
    ↓
Backend registers user in MongoDB
    ↓
User selects role
    ↓
Access to role-specific dashboards
```

## 📚 API Endpoints

### Authentication Routes

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | No | Register/update user |
| GET | `/api/auth/me` | Yes | Get current user |
| PUT | `/api/auth/profile` | Yes | Update profile |
| POST | `/api/auth/logout` | Yes | Logout |

### Using in Other Routes

```javascript
// Protect a route
router.get('/protected', verifyToken, (req, res) => {
  // req.user contains Firebase user data
});

// Optional authentication
router.get('/public', optionalAuth, (req, res) => {
  // Works with or without auth
});

// Role-based protection
router.post('/ngo-only', verifyToken, requireRole(['ngo']), (req, res) => {
  // Only NGOs can access
});
```

## 🎯 Frontend Routes

- `/login` - Login page
- `/signup` - Signup page
- `/role-selection` - Choose your role (protected)
- `/` - Home page
- `/donor` - Donor dashboard (protected, role: donor)
- `/ngo` - NGO dashboard (protected, role: ngo)
- `/validator` - Validator dashboard (protected, role: validator)

## 🔧 Environment Variables

### Backend (.env)
```
FIREBASE_TYPE=service_account
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY_ID=your-key-id
FIREBASE_PRIVATE_KEY=your-private-key
FIREBASE_CLIENT_EMAIL=your-email
FIREBASE_CLIENT_ID=your-client-id
FIREBASE_AUTH_URI=https://accounts.google.com/o/oauth2/auth
FIREBASE_TOKEN_URI=https://oauth2.googleapis.com/token
FIREBASE_AUTH_PROVIDER_X509_CERT_URL=https://www.googleapis.com/oauth2/v1/certs
FIREBASE_CLIENT_X509_CERT_URL=your-cert-url
FIREBASE_DATABASE_URL=your-database-url
```

### Frontend (.env)
```
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
```

## 💻 Using Auth in Components

### Check if User is Logged In

```jsx
import { useAuth } from '../contexts/AuthContext';

function MyComponent() {
  const { currentUser, userData } = useAuth();

  if (!currentUser) return <div>Please log in</div>;

  return <div>Welcome, {userData?.displayName}</div>;
}
```

### Protect a Route

```jsx
<Route 
  path="/donor" 
  element={
    <ProtectedRoute requiredRole="donor">
      <DonorDashboard />
    </ProtectedRoute>
  } 
/>
```

### Make Authenticated API Call

```jsx
const { currentUser } = useAuth();

const fetchData = async () => {
  const token = await currentUser.getIdToken();
  const response = await api.get('/api/endpoint', {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};
```

## 🧪 Testing

### Test Email/Password
1. Go to `/signup`
2. Create account
3. Select role
4. Verify logged in

### Test Google OAuth
1. Go to `/signup`
2. Click "Sign up with Google"
3. Authorize app
4. Select role
5. Verify logged in

### Test Protected Routes
1. Log out
2. Try to access `/donor`
3. Should redirect to `/login`
4. Log in and try again
5. Should access dashboard

## 🚢 Deployment

See [DEPLOYMENT_AUTH.md](./DEPLOYMENT_AUTH.md) for:
- Backend deployment (Heroku, AWS, DigitalOcean)
- Frontend deployment (Vercel, Netlify, S3+CloudFront)
- Firebase production setup
- SSL/HTTPS configuration
- Database setup
- Monitoring and logging
- Security checklist

## 📖 Documentation

### For Quick Setup
→ [QUICK_START_AUTH.md](./QUICK_START_AUTH.md)

### For Complete Setup
→ [FIREBASE_SETUP.md](./FIREBASE_SETUP.md)

### For Integration
→ [AUTH_INTEGRATION_GUIDE.md](./AUTH_INTEGRATION_GUIDE.md)

### For Architecture
→ [AUTH_ARCHITECTURE.md](./AUTH_ARCHITECTURE.md)

### For Code Examples
→ [AUTH_CODE_EXAMPLES.md](./AUTH_CODE_EXAMPLES.md)

### For Deployment
→ [DEPLOYMENT_AUTH.md](./DEPLOYMENT_AUTH.md)

### For Implementation Details
→ [AUTH_IMPLEMENTATION_SUMMARY.md](./AUTH_IMPLEMENTATION_SUMMARY.md)

## 🐛 Troubleshooting

### "Firebase config not found"
- Verify `.env` files have all required variables
- Restart dev servers after updating `.env`

### "Google login not working"
- Check authorized redirect URIs in Google Cloud Console
- Verify OAuth consent screen is configured
- Check browser console for errors

### "User not found after login"
- Verify backend is running on port 5000
- Check MongoDB connection
- Verify `/api/auth/register` is being called

### "Protected routes not working"
- Verify AuthProvider wraps entire app
- Check token is being sent in requests
- Verify backend middleware is checking tokens

### "CORS errors"
- Verify backend CORS configuration
- Check `VITE_API_BASE_URL` matches backend URL
- Verify frontend domain in CORS settings

## 🔒 Security Features

✅ Firebase ID tokens (1 hour expiration)
✅ Automatic token refresh
✅ Secure password hashing (Firebase)
✅ CORS protection
✅ Input validation
✅ Error message sanitization
✅ Protected routes
✅ Role-based access control
✅ HTTPS in production
✅ Secure session management

## 📊 Architecture

The system consists of:

1. **Frontend** - React with Firebase SDK
2. **Backend** - Express.js with Firebase Admin SDK
3. **Database** - MongoDB for user data
4. **Authentication** - Firebase Authentication
5. **OAuth** - Google OAuth 2.0

See [AUTH_ARCHITECTURE.md](./AUTH_ARCHITECTURE.md) for detailed diagrams.

## 🎓 Learning Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firebase Authentication](https://firebase.google.com/docs/auth)
- [Google OAuth Setup](https://developers.google.com/identity/protocols/oauth2)
- [React Router Protected Routes](https://reactrouter.com/en/main/start/overview)
- [Express.js Middleware](https://expressjs.com/en/guide/using-middleware.html)

## 📝 Next Steps

1. ✅ Create Firebase project
2. ✅ Get credentials
3. ✅ Update `.env` files
4. ✅ Install dependencies
5. ✅ Start dev servers
6. ✅ Test authentication
7. ⬜ Customize pages
8. ⬜ Add email verification
9. ⬜ Implement password reset
10. ⬜ Deploy to production

## 💡 Tips

- Use `QUICK_START_AUTH.md` for fastest setup
- Check `AUTH_CODE_EXAMPLES.md` for common patterns
- Reference `AUTH_INTEGRATION_GUIDE.md` when integrating
- See `DEPLOYMENT_AUTH.md` before going live
- Review `AUTH_ARCHITECTURE.md` to understand the system

## 🤝 Support

For issues or questions:
1. Check the relevant documentation file
2. Review code examples in `AUTH_CODE_EXAMPLES.md`
3. Check troubleshooting section above
4. Review Firebase documentation

## 📄 License

This authentication system is part of SevaFi and follows the same license.

---

**Ready to get started?** → [QUICK_START_AUTH.md](./QUICK_START_AUTH.md)

**Need detailed setup?** → [FIREBASE_SETUP.md](./FIREBASE_SETUP.md)

**Want to understand the architecture?** → [AUTH_ARCHITECTURE.md](./AUTH_ARCHITECTURE.md)
