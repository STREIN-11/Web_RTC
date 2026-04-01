# Vercel Deployment Guide

## Method 1: Vercel CLI (Recommended)

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy from your project folder:**
   ```bash
   cd C:\Users\subha\OneDrive\Desktop\livekit-token
   vercel
   ```

4. **Follow prompts:**
   - Set up and deploy? Y
   - Which scope? (select your account)
   - Link to existing project? N
   - Project name: live-streaming-app
   - Directory: ./
   - Override settings? N

## Method 2: GitHub + Vercel Dashboard

1. **Create GitHub repo:**
   - Push your files to GitHub
   - Include: index.html, vercel.json, package.json

2. **Connect to Vercel:**
   - Go to https://vercel.com
   - Import your GitHub repository
   - Deploy automatically

## Key Benefits:

✅ **Automatic HTTPS** - Vercel provides SSL certificates
✅ **Global CDN** - Fast loading worldwide  
✅ **Custom domains** - Easy domain setup
✅ **Zero config** - Works with static HTML
✅ **Free tier** - Perfect for personal projects

## Important Notes:

- **HTTPS by default** - Camera/microphone will work on all devices
- **Custom domain** - Get yourapp.vercel.app or use your own domain
- **Instant updates** - Push to GitHub = automatic deployment
- **Environment variables** - Can be added in Vercel dashboard if needed

## Access your app:
After deployment, you'll get a URL like: `https://your-app-name.vercel.app`