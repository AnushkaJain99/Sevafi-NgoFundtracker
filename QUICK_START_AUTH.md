# Quick Start: Firebase Authentication

Get up and running with authentication in 5 minutes.

## 1. Create Firebase Project (2 min)

1. Go to https://console.firebase.google.com
2. Click "Create a project"
3. Name it `sevafi`
4. Accept terms and create
5. Wait for project to be ready

## 2. Enable Authentication (1 min)

1. Click **Authentication** → **Get started**
2. Enable **Email/Password**
3. Enable **Google**:
   - Click Google
   - Enable it
   - Set support email
   - Save

## 3. Get Credentials (1 min)

### Frontend Credentials:
1. **Project Settings** (gear icon) → **Your apps**
2. Click **Web** icon
3. Register app as `sevafi-web`
4. Copy the config object
5. Update `frontend/.env`:
```env
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
```

### Backend Credentials:
1. **Project Settings** → **Service Accounts**
2. Click **Generate New Private Key**
3. Save the JSON file
4. Update `backend/.env` with values from JSON:
```env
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

**Note:** For `FIREBASE_PRIVATE_KEY`, replace newlines with `\n`:
```
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQE...\n-----END PRIVATE KEY-----\n"
```

## 4. Install Dependencies (1 min)

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

## 5. Start Servers

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

Backend runs on `http://localhost:5000`
Frontend runs on `http://localhost:3000`

## Test It

1. Open http://localhost:3000
2. Click "Sign Up"
3. Create account with email/password
4. Select a role
5. You're logged in!

## Try Google OAuth

1. Click "Sign Up" again
2. Click "Sign up with Google"
3. Select your Google account
4. Authorize the app
5. Select a role
6. Done!

## What's Included

✅ Login page with email/password
✅ Signup page with email/password
✅ Google OAuth integration
✅ Role selection (Donor/NGO/Validator)
✅ Protected routes
✅ User profile in navbar
✅ Logout functionality
✅ Responsive design

## Routes

- `/login` - Login page
- `/signup` - Signup page
- `/role-selection` - Choose your role
- `/donor` - Donor dashboard (protected)
- `/ngo` - NGO dashboard (protected)
- `/validator` - Validator dashboard (protected)

## Common Issues

**"Firebase config not found"**
→ Restart dev servers after updating .env

**"Google login not working"**
→ Check authorized redirect URIs in Google Cloud Console

**"User not found after login"**
→ Make sure backend is running on port 5000

**"Protected routes not working"**
→ Make sure you're logged in and have selected a role

## Next Steps

1. Read FIREBASE_SETUP.md for detailed setup
2. Read AUTH_INTEGRATION_GUIDE.md for integration examples
3. Customize login/signup pages
4. Add email verification
5. Deploy to production (see DEPLOYMENT_AUTH.md)

## Need Help?

- FIREBASE_SETUP.md - Complete setup guide
- AUTH_INTEGRATION_GUIDE.md - Integration reference
- DEPLOYMENT_AUTH.md - Deployment guide
- AUTH_IMPLEMENTATION_SUMMARY.md - What's been built

## That's It!

You now have a complete authentication system with Firebase and Google OAuth. Start building! 🚀
