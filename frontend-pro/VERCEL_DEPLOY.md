# Deploy to Vercel - Complete Guide

## 🚀 Method 1: Deploy via Vercel Dashboard (Easiest)

### Step 1: Push to GitHub First

```powershell
cd C:\Users\Tanvibandebuche\Downloads\Healthcare_project\emergency-response-system

# Initialize git if not done
git init
git add .
git commit -m "Add Emergency Response System"

# Push to GitHub (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/emergency-response-system.git
git branch -M main
git push -u origin main
```

### Step 2: Sign Up for Vercel

1. Go to https://vercel.com
2. Click **"Sign Up"**
3. Choose **"Continue with GitHub"**
4. Authorize Vercel to access your GitHub

### Step 3: Import Project

1. Click **"Add New..."** → **"Project"**
2. Find your `emergency-response-system` repository
3. Click **"Import"**

### Step 4: Configure Project

**Framework Preset:** Vite  
**Root Directory:** `frontend-pro`  
**Build Command:** `npm run build`  
**Output Directory:** `dist`  
**Install Command:** `npm install`

### Step 5: Add Environment Variables

Click **"Environment Variables"** and add:

| Name | Value |
|------|-------|
| `VITE_API_URL` | `https://5h5c8wy7b2.execute-api.ap-south-1.amazonaws.com/prod` |
| `VITE_MAP_CENTER_LAT` | `19.0760` |
| `VITE_MAP_CENTER_LNG` | `72.8777` |

### Step 6: Deploy

1. Click **"Deploy"**
2. Wait 2-3 minutes
3. Your app will be live at: `https://your-project.vercel.app`

---

## 🚀 Method 2: Deploy via Vercel CLI

### Step 1: Install Vercel CLI

```powershell
npm install -g vercel
```

### Step 2: Login

```powershell
vercel login
```

Enter your email and verify.

### Step 3: Navigate to Frontend

```powershell
cd C:\Users\Tanvibandebuche\Downloads\Healthcare_project\emergency-response-system\frontend-pro
```

### Step 4: Deploy

```powershell
vercel
```

Answer the prompts:
- **Set up and deploy?** `Y`
- **Which scope?** Select your account
- **Link to existing project?** `N`
- **Project name?** `emergency-response-system`
- **Directory?** `.` (current directory)
- **Override settings?** `N`

### Step 5: Add Environment Variables

```powershell
vercel env add VITE_API_URL
```
Enter: `https://5h5c8wy7b2.execute-api.ap-south-1.amazonaws.com/prod`

```powershell
vercel env add VITE_MAP_CENTER_LAT
```
Enter: `19.0760`

```powershell
vercel env add VITE_MAP_CENTER_LNG
```
Enter: `72.8777`

### Step 6: Deploy to Production

```powershell
vercel --prod
```

---

## 🎯 After Deployment

### Your App is Live! 🎉

You'll get a URL like:
```
https://emergency-response-system.vercel.app
```

### Test Your Deployment

1. Open the URL
2. Click "Request Emergency Ambulance"
3. Allow location access
4. Verify it connects to your AWS backend

---

## 🔧 Custom Domain (Optional)

### Add Your Own Domain

1. Go to Vercel Dashboard → Your Project → Settings → Domains
2. Add domain: `emergency.yourdomain.com`
3. Follow DNS configuration instructions
4. Wait for DNS propagation (5-10 minutes)

---

## 🔄 Automatic Deployments

### Every Git Push = Auto Deploy

Once connected to GitHub:
- Push to `main` branch → Production deployment
- Push to other branches → Preview deployment

```powershell
# Make changes
git add .
git commit -m "Update UI"
git push

# Vercel automatically deploys!
```

---

## 📊 Monitor Your App

### Vercel Dashboard Shows:

- **Analytics**: Page views, visitors
- **Logs**: Real-time function logs
- **Performance**: Load times, Core Web Vitals
- **Deployments**: History of all deploys

---

## 🐛 Troubleshooting

### Build Failed?

**Check build logs in Vercel dashboard**

Common issues:

1. **Missing dependencies**
   ```powershell
   # Locally test build
   npm run build
   ```

2. **Environment variables not set**
   - Go to Project Settings → Environment Variables
   - Add all `VITE_*` variables

3. **Wrong root directory**
   - Settings → General → Root Directory: `frontend-pro`

### API Not Working?

1. **Check CORS** - Make sure backend allows Vercel domain
2. **Check API URL** - Verify environment variable is correct
3. **Check Network tab** - Look for 403/503 errors

### Map Not Loading?

1. **Check Leaflet CSS** - Should be in `index.html`
2. **Check browser console** - Look for errors
3. **Test locally first** - `npm run dev`

---

## 🔒 Security Best Practices

### Environment Variables

✅ **DO:**
- Use environment variables for API URLs
- Keep sensitive data in Vercel env vars
- Use different URLs for dev/prod

❌ **DON'T:**
- Commit `.env` files to Git
- Hardcode API keys in code
- Share production URLs publicly

### CORS Configuration

Update your AWS API Gateway to allow Vercel domain:

```yaml
Cors:
  AllowOrigin: "'https://your-app.vercel.app'"
  AllowHeaders: "'Content-Type'"
  AllowMethods: "'GET,POST,OPTIONS'"
```

---

## 📈 Performance Optimization

### Vercel Automatically Provides:

- ✅ Global CDN
- ✅ Automatic HTTPS
- ✅ Image optimization
- ✅ Edge caching
- ✅ Gzip compression

### Further Optimizations:

1. **Enable Analytics**
   - Vercel Dashboard → Analytics → Enable

2. **Add Loading States**
   - Already implemented in the app!

3. **Optimize Images**
   - Use WebP format
   - Compress before upload

---

## 🎨 Preview Deployments

### Every Branch Gets a Preview URL

```powershell
# Create feature branch
git checkout -b feature/new-ui

# Make changes
git add .
git commit -m "New UI feature"
git push origin feature/new-ui

# Vercel creates preview URL automatically!
```

Share preview URL with team before merging to main.

---

## 💰 Pricing

### Free Tier Includes:

- ✅ Unlimited deployments
- ✅ 100GB bandwidth/month
- ✅ Automatic HTTPS
- ✅ Preview deployments
- ✅ Analytics

**Perfect for this project!**

---

## 📱 Mobile Testing

### Test on Real Devices

1. Open Vercel URL on phone
2. Add to home screen
3. Test emergency request
4. Verify GPS works

### Progressive Web App (PWA)

To make it installable, add `manifest.json`:

```json
{
  "name": "Emergency Response",
  "short_name": "Emergency",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#0f172a",
  "theme_color": "#dc2626",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    }
  ]
}
```

---

## 🚀 Production Checklist

Before going live:

- [ ] Test all features locally
- [ ] Seed database with ambulances
- [ ] Set environment variables in Vercel
- [ ] Test on mobile devices
- [ ] Check CORS configuration
- [ ] Enable analytics
- [ ] Add custom domain (optional)
- [ ] Test emergency request flow
- [ ] Verify map loads correctly
- [ ] Check API response times

---

## 📞 Support

### Vercel Support

- Documentation: https://vercel.com/docs
- Community: https://github.com/vercel/vercel/discussions
- Twitter: @vercel

### Your App Issues

Check:
1. Vercel deployment logs
2. Browser console errors
3. Network tab for API calls
4. AWS CloudWatch logs

---

## 🎉 Success!

Your Emergency Response System is now:
- ✅ Live on the internet
- ✅ Accessible from anywhere
- ✅ Auto-deployed on every push
- ✅ Hosted on global CDN
- ✅ Production-ready

**Share your live URL:**
```
https://emergency-response-system.vercel.app
```

Add it to your:
- Resume
- LinkedIn
- Portfolio
- GitHub README

---

## 🔗 Useful Links

- **Vercel Dashboard**: https://vercel.com/dashboard
- **Deployment Docs**: https://vercel.com/docs/deployments
- **Environment Variables**: https://vercel.com/docs/environment-variables
- **Custom Domains**: https://vercel.com/docs/custom-domains

---

## Next Steps

1. **Share your app** - Send URL to friends/family
2. **Add to portfolio** - Showcase your work
3. **Monitor usage** - Check Vercel analytics
4. **Iterate** - Keep improving based on feedback
5. **Apply for jobs** - This is a great portfolio project! 💼
