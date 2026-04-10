export const API_CONFIG = {
  BASE_URL: 'https://5h5c8wy7b2.execute-api.ap-south-1.amazonaws.com/prod',
  ENDPOINTS: {
    REQUEST_EMERGENCY: '/request-emergency',
    NEAREST_AMBULANCE: '/nearest-ambulance',
    TRACK: '/track',
    UPDATE_LOCATION: '/update-location'
  }
};

export const MAP_CONFIG = {
  DEFAULT_CENTER: [19.0760, 72.8777], // Mumbai
  DEFAULT_ZOOM: 13,
  TRACKING_POLL_INTERVAL: 10000 // 10 seconds
};
