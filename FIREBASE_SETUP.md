# Firebase Authentication Setup Guide

This guide walks you through setting up Firebase authentication with Google OAuth for SevaFi.

## Prerequisites

- Firebase project created at [Firebase Console](https://console.firebase.google.com)
- Node.js and npm installed
- Backend and frontend dependencies installed

## Step 1: Firebase Project Setup

### 1.1 Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Create a project"
3. Enter project name: `sevafi` (or your preferred name)
4. Accept terms and create project
5. Wait for project to be ready

### 1.2 Enable Authentication

1. In Firebase Console, go to **Authentication** → **Get started**
2. Enable **Email/Password** provider
3. Enable **Google** provider:
   - Click "Google"
   - Enable it
   - Set project support email
   - Save

### 1.3 Get Firebase Credentials

#### For Frontend (Web SDK):

1. In Firebase Console, go to **Project Settings** (gear icon)
2. Click **Your apps** section
3. Click **Web** icon to create a web app
4. Register app with name `sevafi-web`
5. Copy the Firebase config object
6. Update `.env` in `frontend/` with these values:

```env
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
```

#### For Backend (Admin SDK):

1. In Firebase Console, go to **Project Settings** → **Service Accounts**
2. Click **Generate New Private Key**
3. A JSON file will download - keep it safe
4. Update `.env` in `backend/` with these values from the JSON:

```env
FIREBASE_TYPE=service_account
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY_ID=your-private-key-id
FIREBASE_PRIVATE_KEY=your-private-key
FIREBASE_CLIENT_EMAIL=your-client-email
FIREBASE_CLIENT_ID=your-client-id
FIREBASE_AUTH_URI=https://accounts.google.com/o/oauth2/auth
FIREBASE_TOKEN_URI=https://oauth2.googleapis.com/token
FIREBASE_AUTH_PROVIDER_X509_CERT_URL=https://www.googleapis.com/oauth2/v1/certs
FIREBASE_CLIENT_X509_CERT_URL=your-cert-url
FIREBASE_DATABASE_URL=your-database-url
```

**Important**: The `FIREBASE_PRIVATE_KEY` contains newlines. When adding to `.env`, replace actual newlines with `\n`:

```
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQE...\n-----END PRIVATE KEY-----\n"
```

### 1.4 Configure Google OAuth Consent Screen

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Select your Firebase project
3. Go to **APIs & Services** → **OAuth consent screen**
4. Choose **External** user type
5. Fill in app information:
   - App name: `SevaFi`
   - User support email: your-email@example.com
   - Developer contact: your-email@example.com
6. Add scopes: `email`, `profile`, `openid`
7. Add test users (your email)
8. Save and continue

### 1.5 Configure Authorized Redirect URIs

1. Go to **APIs & Services** → **Credentials**
2. Find your OAuth 2.0 Client ID (Web application)
3. Click to edit
4. Add authorized redirect URIs:
   - `http://localhost:3000` (development)
   - `http://localhost:3000/` (with trailing slash)
   - Your production domain when deployed

## Step 2: Backend Setup

### 2.1 Install Dependencies

```bash
cd backend
npm install
```

### 2.2 Verify Firebase Configuration

The backend already has:
- `config/firebase.js` - Firebase Admin SDK initialization
- `middleware/authMiddleware.js` - Token verification middleware
- `routes/authRoutes.js` - Authentication endpoints

### 2.3 Start Backend Server

```bash
npm run dev
```

Backend will run on `http://localhost:5000`

## Step 3: Frontend Setup

### 3.1 Install Dependencies

```bash
cd frontend
npm install
```

### 3.2 Verify Firebase Configuration

The frontend already has:
- `config/firebase.js` - Firebase SDK initialization
- `contexts/AuthContext.jsx` - Authentication state management
- `pages/Login.jsx` - Login page
- `pages/Signup.jsx` - Signup page
- `pages/RoleSelection.jsx` - Role selection page
- `components/ProtectedRoute.jsx` - Route protection

### 3.3 Start Frontend Server

```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

## Step 4: Testing the Authentication Flow

### 4.1 Test Email/Password Signup

1. Navigate to `http://localhost:3000/signup`
2. Fill in:
   - Full Name: `Test User`
   - Email: `test@example.com`
   - Password: `password123`
   - Confirm Password: `password123`
3. Click "Create Account"
4. Select a role (Donor, NGO, or Validator)
5. You should be redirected to home page

### 4.2 Test Email/Password Login

1. Navigate to `http://localhost:3000/login`
2. Enter credentials from signup
3. Click "Sign In"
4. You should be logged in

### 4.3 Test Google OAuth

1. Navigate to `http://localhost:3000/signup` or `/login`
2. Click "Sign up/in with Google"
3. Select your Google account
4. Authorize the app
5. Select a role if new user
6. You should be logged in

### 4.4 Test Protected Routes

1. Log out
2. Try to access `/donor`, `/ngo`, or `/validator`
3. You should be redirected to login
4. Log in and try again
5. You should only see dashboards matching your role

## Step 5: API Endpoints

### Authentication Endpoints

All endpoints require `Authorization: Bearer {idToken}` header (except register)

#### POST `/api/auth/register`
Register or update user after Firebase authentication

**Request:**
```json
{
  "uid": "firebase-uid",
  "email": "user@example.com",
  "displayName": "User Name",
  "photoURL": "https://...",
  "role": "donor"
}
```

**Response:**
```json
{
  "message": "User registered/updated successfully",
  "user": {
    "id": "mongodb-id",
    "firebaseUid": "firebase-uid",
    "email": "user@example.com",
    "displayName": "User Name",
    "photoURL": "https://...",
    "role": "donor"
  }
}
```

#### GET `/api/auth/me`
Get current user profile

**Response:**
```json
{
  "user": {
    "id": "mongodb-id",
    "firebaseUid": "firebase-uid",
    "email": "user@example.com",
    "displayName": "User Name",
    "photoURL": "https://...",
    "role": "donor"
  }
}
```

#### PUT `/api/auth/profile`
Update user profile

**Request:**
```json
{
  "displayName": "New Name",
  "photoURL": "https://...",
  "role": "ngo"
}
```

#### POST `/api/auth/logout`
Logout endpoint (mainly for backend cleanup)

## Step 6: Frontend Integration

### Using Authentication in Components

```jsx
import { useAuth } from '../contexts/AuthContext';

function MyComponent() {
  const { currentUser, userData, login, logout } = useAuth();

  if (!currentUser) {
    return <div>Please log in</div>;
  }

  return (
    <div>
      <p>Welcome, {userData?.displayName}</p>
      <p>Role: {userData?.role}</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

### Protecting Routes

```jsx
import ProtectedRoute from './components/ProtectedRoute';

<Route 
  path="/donor" 
  element={
    <ProtectedRoute requiredRole="donor">
      <DonorDashboard />
    </ProtectedRoute>
  } 
/>
```

## Step 7: Deployment Considerations

### Environment Variables

**Backend (.env):**
- Keep `FIREBASE_PRIVATE_KEY` secure
- Use environment-specific values for `PORT`, `MONGODB_URI`
- Never commit `.env` to version control

**Frontend (.env):**
- `VITE_FIREBASE_API_KEY` is public (safe to expose)
- Update `VITE_API_BASE_URL` for production
- Update Firebase authorized redirect URIs

### Security Best Practices

1. **Token Expiration**: Firebase tokens expire after 1 hour
2. **Refresh Tokens**: Handled automatically by Firebase SDK
3. **HTTPS**: Always use HTTPS in production
4. **CORS**: Configure CORS properly in backend
5. **Rate Limiting**: Implement rate limiting on auth endpoints
6. **Input Validation**: Validate all user inputs

## Troubleshooting

### "Firebase config not found"
- Verify `.env` files have correct Firebase credentials
- Check that environment variables are loaded

### "Google login popup blocked"
- Ensure localhost is in authorized redirect URIs
- Check browser popup blocker settings

### "Token verification failed"
- Verify Firebase Admin SDK credentials
- Check token hasn't expired
- Ensure correct `Authorization` header format

### "User not found in database"
- Ensure `/api/auth/register` is called after Firebase signup
- Check MongoDB connection

### "CORS errors"
- Verify backend CORS configuration
- Check `VITE_API_BASE_URL` matches backend URL

## Next Steps

1. Customize user profile pages
2. Add email verification
3. Implement password reset
4. Add two-factor authentication
5. Integrate with wallet connection flow
6. Add user preferences and settings

## Support

For Firebase documentation: https://firebase.google.com/docs
For React Firebase integration: https://github.com/FirebaseExtended/reactfire
