# Emergency Response System - Frontend

## Features

✅ **Interactive Map** - OpenStreetMap with real-time markers  
✅ **Geolocation** - Get user's current location  
✅ **Find Ambulance** - Search for nearest available ambulance  
✅ **Request Emergency** - Dispatch ambulance with one click  
✅ **Live Tracking** - Auto-updates every 10 seconds  
✅ **Responsive Design** - Works on desktop and mobile  

## How to Run

### Option 1: Open Directly (Simplest)

1. Open `index.html` in your browser
2. Click "Get My Location"
3. Allow location access
4. Click "Find Nearest Ambulance" or "Request Emergency"

### Option 2: Local Server (Recommended)

**Using Python:**
```bash
cd frontend
python -m http.server 8000
```

Then open: http://localhost:8000

**Using Node.js:**
```bash
npm install -g http-server
cd frontend
http-server -p 8000
```

Then open: http://localhost:8000

### Option 3: VS Code Live Server

1. Install "Live Server" extension in VS Code
2. Right-click `index.html`
3. Select "Open with Live Server"

## Configuration

Edit `config.js` to change:
- API URL (already set to your deployed API)
- Map center coordinates
- Tracking poll interval

## Usage

1. **Get Location**: Click to get your GPS coordinates
2. **Find Ambulance**: Preview nearest ambulance without requesting
3. **Request Emergency**: Dispatch ambulance and start tracking
4. **Track**: Watch ambulance location update in real-time

## Technologies

- **Leaflet.js** - Interactive maps
- **OpenStreetMap** - Free map tiles
- **Vanilla JavaScript** - No framework needed
- **CSS Grid** - Responsive layout

## Browser Requirements

- Modern browser (Chrome, Firefox, Safari, Edge)
- JavaScript enabled
- Geolocation API support

## Troubleshooting

**Location not working:**
- Make sure you're using HTTPS or localhost
- Allow location permissions in browser

**API errors:**
- Check `config.js` has correct API URL
- Verify backend is deployed and running
- Check browser console for errors

**Map not loading:**
- Check internet connection (needs to load tiles)
- Verify Leaflet CDN is accessible

## Next Steps

- Add authentication (AWS Cognito)
- Add hospital locations
- Show multiple ambulances on map
- Add route visualization
- Add notifications/alerts
- Deploy to S3 + CloudFront
