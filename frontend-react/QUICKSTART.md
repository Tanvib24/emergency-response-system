# Quick Start Guide

Get the React frontend running in 5 minutes!

## Step 1: Install Node.js

**Check if you have Node.js:**
```powershell
node --version
```

If not installed, download from: https://nodejs.org (LTS version)

## Step 2: Navigate to Project

```powershell
cd C:\Users\Tanvibandebuche\Downloads\Healthcare_project\emergency-response-system\frontend-react
```

## Step 3: Install Dependencies

```powershell
npm install
```

This takes 2-3 minutes.

## Step 4: Start Development Server

```powershell
npm run dev
```

The app will automatically open at: **http://localhost:3000**

## Step 5: Explore the App

### Home Page
- See the 3D animated ambulance
- Read about features
- Click "Request Emergency" to get started

### Emergency Page
- Click "Get My Location"
- Allow browser location access
- See nearest ambulance on map
- Click "Request Emergency" to dispatch

### Tracking Page
- After requesting emergency, you'll be redirected here
- Watch ambulance location update every 10 seconds
- See distance and ETA

### Dashboard
- View system statistics
- See response time charts
- Monitor recent activity

## Troubleshooting

### Port 3000 already in use?

```powershell
# Kill the process using port 3000
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F

# Or use a different port
npm run dev -- --port 3001
```

### npm install fails?

```powershell
# Clear cache and retry
npm cache clean --force
npm install
```

### Map not showing?

- Check your internet connection (needs to load map tiles)
- Make sure you allowed location permissions

### API errors?

- Verify backend is deployed and running
- Check `src/config.js` has correct API URL
- Make sure CORS is enabled on backend

## Next Steps

1. **Customize**: Edit `src/config.js` to change API URL
2. **Build**: Run `npm run build` for production
3. **Deploy**: Upload `dist/` folder to hosting service

## Development Tips

### Hot Reload
Changes to code automatically refresh the browser.

### View in Mobile
Open http://YOUR_IP:3000 on your phone (same network).

### Debug
Open browser DevTools (F12) to see console logs.

## Production Build

```powershell
# Build optimized version
npm run build

# Preview production build
npm run preview
```

Output is in `dist/` folder - ready to deploy!

## Deploy Options

### Vercel (Easiest)
1. Push code to GitHub
2. Import project on vercel.com
3. Deploy automatically

### Netlify
1. Drag `dist/` folder to netlify.com
2. Done!

### AWS S3
```powershell
aws s3 sync dist/ s3://your-bucket --delete
```

## Need Help?

- Check browser console for errors
- Read full README.md
- Check backend logs if API fails
