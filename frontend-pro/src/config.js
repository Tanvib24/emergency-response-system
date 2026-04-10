export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_URL || 'https://5h5c8wy7b2.execute-api.ap-south-1.amazonaws.com/prod',
};

export const MAP_CONFIG = {
  DEFAULT_CENTER: [
    parseFloat(import.meta.env.VITE_MAP_CENTER_LAT) || 19.0760,
    parseFloat(import.meta.env.VITE_MAP_CENTER_LNG) || 72.8777
  ],
  DEFAULT_ZOOM: 14,
  TRACKING_INTERVAL: 10000, // 10 seconds
};
