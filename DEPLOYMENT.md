# Deployment Guide for Render

This guide will help you deploy the Orizma API to Render.

## Prerequisites

1. A [Render](https://render.com) account (free tier available)
2. Your MongoDB Atlas connection string
3. This codebase pushed to a GitHub repository

## Step-by-Step Deployment

### 1. Prepare Your Repository

Ensure your code is pushed to GitHub:
```bash
git init
git add .
git commit -m "Initial commit - Orizma API"
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

### 2. Create a New Web Service on Render

1. Log in to [Render Dashboard](https://dashboard.render.com/)
2. Click **"New +"** button → Select **"Web Service"**
3. Connect your GitHub account and select your repository
4. Configure the service:

#### Build & Deploy Settings

| Setting | Value |
|---------|-------|
| **Name** | `orizma-api` (or your preferred name) |
| **Region** | Choose closest to your users |
| **Branch** | `main` |
| **Root Directory** | Leave empty (or specify if in subdirectory) |
| **Runtime** | `Node` |
| **Build Command** | `npm install` |
| **Start Command** | `npm start` |

#### Environment Settings

| Setting | Value |
|---------|-------|
| **Instance Type** | `Free` (or choose paid for better performance) |

### 3. Set Environment Variables

In the "Environment" section, add these variables:

| Key | Value |
|-----|-------|
| `MONGODB_URI` | `mongodb+srv://vashishtsahil9999_db_user:EJtItYeChqmBaopz@cluster0.oztm0zg.mongodb.net/orizma` |
| `NODE_ENV` | `production` |
| `PORT` | `5000` (Render will override this, but good to set) |

**Important:** Click "Add" after entering each environment variable.

### 4. Deploy

1. Click **"Create Web Service"** button
2. Render will automatically:
   - Clone your repository
   - Run `npm install`
   - Start your server with `npm start`
3. Wait for the build to complete (usually 2-5 minutes)

### 5. Access Your API

Once deployed, your API will be available at:
```
https://orizma-api.onrender.com
```
(Replace `orizma-api` with your actual service name)

#### Test Your Deployment

```bash
# Test root endpoint
curl https://your-service-name.onrender.com/

# Test email creation
curl -X POST https://your-service-name.onrender.com/api/emails \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","name":"Test User"}'

# Test review creation
curl -X POST https://your-service-name.onrender.com/api/reviews \
  -H "Content-Type: application/json" \
  -d '{"productId":"PROD123","rating":5,"comment":"Great!","userName":"John"}'
```

## Important Notes

### Free Tier Limitations

- **Spin Down**: Free services spin down after 15 minutes of inactivity
- **Cold Start**: First request after spin down takes 30-60 seconds
- **Upgrade**: Consider paid tier ($7/month) for always-on service

### MongoDB Atlas Security

Ensure your MongoDB Atlas cluster allows connections from Render:
1. Go to MongoDB Atlas → Network Access
2. Add IP Address: `0.0.0.0/0` (allow from anywhere)
   - Or add Render's specific IP ranges if you prefer tighter security

### Auto-Deploy

Render automatically redeploys when you push to your GitHub branch:
```bash
git add .
git commit -m "Update API"
git push origin main
```

## Monitoring

### View Logs
1. Go to your Render dashboard
2. Click on your service
3. Click "Logs" tab to see real-time logs

### Check Status
Monitor at: `https://dashboard.render.com/`

## Troubleshooting

### Build Failed
- Check build logs in Render dashboard
- Ensure `package.json` has all dependencies
- Verify Node.js version compatibility

### Database Connection Issues
- Verify `MONGODB_URI` is correct in environment variables
- Check MongoDB Atlas network access settings
- Ensure database user has proper permissions

### Service Won't Start
- Check start command is `npm start`
- Verify `src/server.js` exists
- Review logs for specific error messages

## Custom Domain (Optional)

1. In Render dashboard, go to your service
2. Click "Settings" → "Custom Domain"
3. Add your domain and follow DNS configuration instructions

## API Documentation

Your deployed API will show all available endpoints at the root URL:
```
GET https://your-service-name.onrender.com/
```

## Support

For Render-specific issues: [Render Support](https://render.com/docs)
For MongoDB issues: [MongoDB Atlas Support](https://www.mongodb.com/docs/atlas/)
