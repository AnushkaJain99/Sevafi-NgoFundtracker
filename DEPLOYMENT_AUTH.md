# Authentication Deployment Guide

Instructions for deploying SevaFi with Firebase authentication to production.

## Pre-Deployment Checklist

- [ ] Firebase project created and configured
- [ ] All environment variables set correctly
- [ ] Authentication tested locally
- [ ] Google OAuth consent screen approved
- [ ] Production domain registered
- [ ] SSL certificate obtained (HTTPS)
- [ ] Backend and frontend built successfully

## Backend Deployment

### 1. Environment Setup

Create `.env` file with production values:

```env
PORT=5000
NODE_ENV=production
MONGODB_URI=your-production-mongodb-uri
PINATA_JWT_TOKEN=your-pinata-token
PINATA_GATEWAY_URL=gateway.pinata.cloud

# Firebase Production Credentials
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

### 2. Deploy to Heroku (Example)

```bash
# Install Heroku CLI
npm install -g heroku

# Login to Heroku
heroku login

# Create Heroku app
heroku create sevafi-backend

# Set environment variables
heroku config:set FIREBASE_PROJECT_ID=your-project-id
heroku config:set FIREBASE_PRIVATE_KEY="your-private-key"
# ... set all other variables

# Deploy
git push heroku main
```

### 3. Deploy to AWS (Example)

```bash
# Using Elastic Beanstalk
eb init -p node.js-18 sevafi-backend
eb create sevafi-backend-env
eb setenv FIREBASE_PROJECT_ID=your-project-id
# ... set all other variables
eb deploy
```

### 4. Deploy to DigitalOcean (Example)

```bash
# Create App Platform app
doctl apps create --spec app.yaml

# Or use Docker
docker build -t sevafi-backend .
docker push your-registry/sevafi-backend
```

## Frontend Deployment

### 1. Environment Setup

Create `.env.production` file:

```env
VITE_API_BASE_URL=https://api.yourdomain.com/api
VITE_CONTRACT_ADDRESS=your-contract-address

# Firebase Production Config
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
```

### 2. Build Frontend

```bash
npm run build
```

This creates a `dist/` folder with optimized production build.

### 3. Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
# Or use CLI:
vercel env add VITE_API_BASE_URL
vercel env add VITE_FIREBASE_API_KEY
# ... add all other variables

# Deploy to production
vercel --prod
```

### 4. Deploy to Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist

# Or connect GitHub for automatic deployments
```

### 5. Deploy to AWS S3 + CloudFront

```bash
# Build
npm run build

# Upload to S3
aws s3 sync dist/ s3://your-bucket-name

# Invalidate CloudFront cache
aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"
```

## Firebase Configuration for Production

### 1. Update Authorized Redirect URIs

In [Google Cloud Console](https://console.cloud.google.com):

1. Go to **APIs & Services** → **Credentials**
2. Find your OAuth 2.0 Client ID
3. Add production domain:
   - `https://yourdomain.com`
   - `https://yourdomain.com/`
   - `https://www.yourdomain.com`
   - `https://www.yourdomain.com/`

### 2. Update Firebase Authorized Domains

In [Firebase Console](https://console.firebase.google.com):

1. Go to **Authentication** → **Settings**
2. Add authorized domains:
   - `yourdomain.com`
   - `www.yourdomain.com`

### 3. Configure CORS

Update backend CORS configuration for production:

```javascript
// server.js
const corsOptions = {
  origin: [
    'https://yourdomain.com',
    'https://www.yourdomain.com',
    'http://localhost:3000' // for development
  ],
  credentials: true,
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
```

## SSL/HTTPS Setup

### 1. Obtain SSL Certificate

**Using Let's Encrypt (Free):**
```bash
# Using Certbot
sudo certbot certonly --standalone -d yourdomain.com -d www.yourdomain.com
```

**Using AWS Certificate Manager:**
1. Go to AWS Certificate Manager
2. Request certificate for your domain
3. Validate domain ownership

### 2. Configure HTTPS

**Nginx Configuration:**
```nginx
server {
    listen 443 ssl http2;
    server_name yourdomain.com www.yourdomain.com;

    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;

    location / {
        proxy_pass http://localhost:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}

# Redirect HTTP to HTTPS
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;
    return 301 https://$server_name$request_uri;
}
```

## Database Setup

### MongoDB Atlas (Cloud)

1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create cluster
3. Create database user
4. Get connection string
5. Update `MONGODB_URI` in backend `.env`

### Self-Hosted MongoDB

```bash
# Install MongoDB
sudo apt-get install -y mongodb-org

# Start service
sudo systemctl start mongod

# Create database and user
mongo
> use ngo-fund-tracker
> db.createUser({
    user: "sevafi_user",
    pwd: "strong_password",
    roles: ["readWrite"]
  })
```

## Monitoring & Logging

### Backend Logging

```javascript
// Add to server.js
import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});

if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.simple()
  }));
}
```

### Frontend Error Tracking

```javascript
// Add Sentry for error tracking
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "your-sentry-dsn",
  environment: "production",
  tracesSampleRate: 0.1,
});
```

## Performance Optimization

### Backend

```javascript
// Add compression
import compression from 'compression';
app.use(compression());

// Add caching headers
app.use((req, res, next) => {
  res.set('Cache-Control', 'public, max-age=3600');
  next();
});
```

### Frontend

```javascript
// Vite build optimization
export default defineConfig({
  build: {
    minify: 'terser',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          'firebase': ['firebase/app', 'firebase/auth'],
          'ethers': ['ethers']
        }
      }
    }
  }
});
```

## Security Checklist

- [ ] HTTPS enabled on all domains
- [ ] Environment variables not committed to git
- [ ] Firebase credentials secured
- [ ] CORS properly configured
- [ ] Rate limiting implemented
- [ ] Input validation on all endpoints
- [ ] SQL injection prevention (using Mongoose)
- [ ] XSS protection enabled
- [ ] CSRF tokens implemented
- [ ] Security headers configured

### Security Headers

```javascript
// Add to server.js
import helmet from 'helmet';

app.use(helmet());
app.use(helmet.contentSecurityPolicy({
  directives: {
    defaultSrc: ["'self'"],
    scriptSrc: ["'self'", "'unsafe-inline'", "https://apis.google.com"],
    connectSrc: ["'self'", "https://identitytoolkit.googleapis.com"],
  }
}));
```

## Backup & Recovery

### MongoDB Backup

```bash
# Backup
mongodump --uri "mongodb+srv://user:pass@cluster.mongodb.net/ngo-fund-tracker" --out ./backup

# Restore
mongorestore --uri "mongodb+srv://user:pass@cluster.mongodb.net/ngo-fund-tracker" ./backup
```

### Firebase Backup

1. Enable Firestore backups in Firebase Console
2. Set automatic backup schedule
3. Test restore process regularly

## Rollback Plan

### If Deployment Fails

**Backend:**
```bash
# Heroku
heroku releases
heroku rollback v123

# Docker
docker pull your-registry/sevafi-backend:previous-tag
docker run -d your-registry/sevafi-backend:previous-tag
```

**Frontend:**
```bash
# Vercel
vercel rollback

# Netlify
netlify deploy --prod --dir=dist-backup
```

## Post-Deployment Testing

1. Test signup/login flow
2. Test Google OAuth
3. Test protected routes
4. Test role-based access
5. Test API endpoints
6. Monitor error logs
7. Check performance metrics
8. Verify HTTPS working
9. Test on mobile devices
10. Load testing

## Monitoring URLs

- Backend Health: `https://api.yourdomain.com/api/health`
- Frontend: `https://yourdomain.com`
- Firebase Console: `https://console.firebase.google.com`
- Google Cloud Console: `https://console.cloud.google.com`

## Support & Troubleshooting

### Common Issues

**"CORS error in production"**
- Verify frontend domain in CORS configuration
- Check Firebase authorized domains
- Verify API base URL in frontend .env

**"Firebase auth not working"**
- Check authorized redirect URIs
- Verify Firebase credentials
- Check browser console for errors

**"Database connection failed"**
- Verify MongoDB URI
- Check network access in MongoDB Atlas
- Verify credentials

**"SSL certificate error"**
- Verify certificate is valid
- Check certificate expiration
- Renew certificate if needed

## Maintenance

### Regular Tasks

- [ ] Monitor error logs daily
- [ ] Check performance metrics weekly
- [ ] Update dependencies monthly
- [ ] Review security logs monthly
- [ ] Backup database weekly
- [ ] Test disaster recovery quarterly
- [ ] Update SSL certificates before expiration
- [ ] Review Firebase usage and costs

## Support Resources

- [Firebase Deployment](https://firebase.google.com/docs/hosting)
- [Vercel Deployment](https://vercel.com/docs)
- [MongoDB Atlas](https://docs.atlas.mongodb.com/)
- [Let's Encrypt](https://letsencrypt.org/docs/)
- [Nginx Configuration](https://nginx.org/en/docs/)
