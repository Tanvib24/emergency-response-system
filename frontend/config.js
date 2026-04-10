// API Configuration
const API_CONFIG = {
    BASE_URL: 'https://5h5c8wy7b2.execute-api.ap-south-1.amazonaws.com/prod',
    ENDPOINTS: {
        REQUEST_EMERGENCY: '/request-emergency',
        NEAREST_AMBULANCE: '/nearest-ambulance',
        TRACK: '/track',
        UPDATE_LOCATION: '/update-location'
    }
};

// Map Configuration
const MAP_CONFIG = {
    DEFAULT_CENTER: [19.0760, 72.8777], // Mumbai coordinates
    DEFAULT_ZOOM: 13,
    TILE_LAYER: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    ATTRIBUTION: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
};

// Tracking Configuration
const TRACKING_CONFIG = {
    POLL_INTERVAL: 10000, // 10 seconds
    MAX_RETRIES: 3
};
