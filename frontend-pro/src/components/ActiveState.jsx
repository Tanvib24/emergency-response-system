import { useState, useEffect } from 'react';
import axios from 'axios';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { API_CONFIG, MAP_CONFIG } from '../config';

export default function ActiveState({ emergencyData, userLocation, onCancel }) {
  const [trackingData, setTrackingData] = useState(null);

  useEffect(() => {
    const fetchTracking = async () => {
      try {
        const response = await axios.get(
          `${API_CONFIG.BASE_URL}/track/${emergencyData.request_id}`
        );
        setTrackingData(response.data);
      } catch (err) {
        console.error('Tracking error:', err);
      }
    };

    fetchTracking();
    const interval = setInterval(fetchTracking, MAP_CONFIG.TRACKING_INTERVAL);
    return () => clearInterval(interval);
  }, [emergencyData.request_id]);

  return (
    <div className="space-y-4 animate-slide-up">
      {/* Status Banner */}
      <div className="card bg-green-500/10 border-green-500/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center animate-pulse">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <h2 className="text-xl font-bold">Ambulance Dispatched</h2>
              <p className="text-sm text-gray-400">Help is on the way</p>
            </div>
          </div>
          <button onClick={onCancel} className="text-gray-400 hover:text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      {/* ETA & Distance Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="card">
          <div className="text-sm text-gray-400 mb-1">Estimated Time</div>
          <div className="text-4xl font-bold text-emergency-500">
            {trackingData?.eta_minutes || emergencyData.eta_minutes}
            <span className="text-lg text-gray-400 ml-2">min</span>
          </div>
        </div>
        <div className="card">
          <div className="text-sm text-gray-400 mb-1">Distance</div>
          <div className="text-4xl font-bold text-white">
            {trackingData?.distance_km || emergencyData.distance_km}
            <span className="text-lg text-gray-400 ml-2">km</span>
          </div>
        </div>
      </div>

      {/* Ambulance Info */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Ambulance Details</h3>
          <span className="status-badge bg-green-500/20 text-green-400">
            En Route
          </span>
        </div>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-gray-400">Vehicle ID</span>
            <span className="font-semibold">{emergencyData.ambulance_id}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Request ID</span>
            <span className="font-mono text-sm">{emergencyData.request_id.slice(0, 16)}...</span>
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="card p-0 overflow-hidden">
        <div className="h-96">
          <MapContainer
            center={userLocation ? [userLocation.lat, userLocation.lng] : MAP_CONFIG.DEFAULT_CENTER}
            zoom={MAP_CONFIG.DEFAULT_ZOOM}
            style={{ height: '100%', width: '100%' }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; OpenStreetMap'
            />
            {userLocation && (
              <Marker position={[userLocation.lat, userLocation.lng]}>
                <Popup>Your Location</Popup>
              </Marker>
            )}
            {trackingData?.ambulance_location && (
              <Marker position={[
                trackingData.ambulance_location.latitude,
                trackingData.ambulance_location.longitude
              ]}>
                <Popup>
                  {emergencyData.ambulance_id}<br />
                  ETA: {trackingData.eta_minutes} min
                </Popup>
              </Marker>
            )}
          </MapContainer>
        </div>
      </div>

      {/* Emergency Contacts */}
      <div className="card">
        <h3 className="font-semibold mb-3">Emergency Contacts</h3>
        <div className="space-y-2">
          <button className="w-full bg-dark-700 hover:bg-dark-600 rounded-xl p-3 flex items-center justify-between transition-colors">
            <span>Call Ambulance Driver</span>
            <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </button>
          <button className="w-full bg-dark-700 hover:bg-dark-600 rounded-xl p-3 flex items-center justify-between transition-colors">
            <span>Emergency Helpline</span>
            <svg className="w-5 h-5 text-emergency-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
