# Emergency Response System - React Frontend

Modern, multi-page React application with Three.js animations, interactive maps, and real-time tracking.

## Features

✨ **Multi-Page Application**
- Home page with 3D ambulance animation
- Emergency request page with live map
- Real-time tracking page
- Analytics dashboard
- About page

🎨 **Modern UI/UX**
- Tailwind CSS for styling
- Framer Motion animations
- Glass morphism design
- Responsive layout
- Dark mode ready

🗺️ **Interactive Maps**
- React Leaflet integration
- Real-time marker updates
- Route visualization
- Custom markers

📊 **Analytics Dashboard**
- Response time charts
- Request statistics
- Live activity feed
- Performance metrics

🎭 **3D Graphics**
- Three.js ambulance model
- Animated scenes
- Interactive controls

## Installation

### Prerequisites
- Node.js 18+ or npm
- Running backend API

### Setup

```bash
cd frontend-react

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will open at http://localhost:3000

## Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder.

## Project Structure

```
src/
├── components/
│   ├── Layout.jsx           # Main layout with navigation
│   └── AmbulanceScene.jsx   # Three.js 3D ambulance
├── pages/
│   ├── HomePage.jsx         # Landing page
│   ├── EmergencyPage.jsx    # Request emergency
│   ├── TrackingPage.jsx     # Track ambulance
│   ├── DashboardPage.jsx    # Analytics
│   └── AboutPage.jsx        # About the project
├── config.js                # API configuration
├── App.jsx                  # Router setup
└── main.jsx                 # Entry point
```

## Configuration

Edit `src/config.js` to change:
- API URL
- Map center coordinates
- Tracking poll interval

```javascript
export const API_CONFIG = {
  BASE_URL: 'https://your-api-url.com/prod',
  // ...
};
```

## Technologies

- **React 18** - UI framework
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Three.js** - 3D graphics
- **React Leaflet** - Maps
- **Recharts** - Charts
- **Axios** - HTTP client
- **Vite** - Build tool

## Pages

### Home (`/`)
- Hero section with 3D ambulance
- Feature cards
- How it works section
- Call-to-action buttons

### Emergency (`/emergency`)
- Get user location
- Find nearest ambulance
- View on interactive map
- Request emergency button

### Tracking (`/tracking/:requestId`)
- Real-time ambulance location
- Distance and ETA
- Live map updates
- Status indicators

### Dashboard (`/dashboard`)
- System statistics
- Response time charts
- Weekly request trends
- Recent activity log

### About (`/about`)
- Project overview
- Technology stack
- Architecture details
- Open source info

## Deployment

### Deploy to AWS S3 + CloudFront

```bash
# Build
npm run build

# Upload to S3
aws s3 sync dist/ s3://your-bucket-name --delete

# Invalidate CloudFront cache
aws cloudfront create-invalidation --distribution-id YOUR_ID --paths "/*"
```

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod
```

## Environment Variables

Create `.env` file:

```env
VITE_API_URL=https://your-api-url.com/prod
```

Access in code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL;
```

## Customization

### Change Colors

Edit `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        500: '#your-color',
        // ...
      }
    }
  }
}
```

### Add New Page

1. Create `src/pages/NewPage.jsx`
2. Add route in `src/App.jsx`:
```javascript
<Route path="/new" element={<NewPage />} />
```
3. Add navigation in `src/components/Layout.jsx`

## Performance

- Code splitting with React.lazy()
- Image optimization
- Lazy loading for maps
- Debounced API calls
- Memoized components

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Troubleshooting

**Map not loading:**
- Check Leaflet CSS is imported
- Verify internet connection

**API errors:**
- Check CORS is enabled on backend
- Verify API URL in config.js

**3D scene not rendering:**
- Check WebGL support in browser
- Update graphics drivers

## License

MIT License - feel free to use for your projects!

## Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Open pull request

## Support

For issues and questions:
- GitHub Issues
- Email: support@emergency-response.com
