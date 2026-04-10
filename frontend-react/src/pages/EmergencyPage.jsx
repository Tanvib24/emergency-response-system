import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import axios from 'axios';
import { API_CONFIG, MAP_CONFIG } from '../config';
import L from 'leaflet';

// Fix Leaflet default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

export default function EmergencyPage() {
  const navigate = useNavigate();
  const [userLocation, setUserLocation] = useState(null);
  const [nearestAmbulance, setNearestAmbulance] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getUserLocation = () => {
    setLoading(true);
    setError(null);

    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
        setLoading(false);
      },
      (err) => {
        setError(`Error getting location: ${err.message}`);
        setLoading(false);
      }
    );
  };

  const findNearestAmbulance = async () => {
    if (!userLocation) return;

    setLoading(true);
    setError(null);

    try {
      const response = await axios.get(
        `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.NEAREST_AMBULANCE}`,
        { params: { lat: userLocation.lat, lng: userLocation.lng } }
      );
      setNearestAmbulance(response.data.nearest);
    } catch (err) {
      setError('Failed to find ambulance. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const requestEmergency = async () => {
    if (!userLocation) return;

    if (!confirm('Are you sure you want to request an emergency ambulance?')) {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await axios.post(
        `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.REQUEST_EMERGENCY}`,
        { latitude: userLocation.lat, longitude: userLocation.lng }
      );
      
      // Navigate to tracking page
      navigate(`/tracking/${response.data.request_id}`);
    } catch (err) {
      setError('Failed to request emergency. Please try again.');
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userLocation) {
      findNearestAmbulance();
    }
  }, [userLocation]);

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      {/* Control Panel */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="lg:col-span-1 space-y-6"
      >
        {/* Location Card */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-bold mb-4 flex items-center">
            <Icons.MapPin className="w-5 h-5 mr-2 text-primary-500" />
            Your Location
          </h2>

          {!userLocation ? (
            <button
              onClick={getUserLocation}
              disabled={loading}
              className="btn-primary w-full"
            >
              <Icons.Navigation className="inline w-5 h-5 mr-2" />
              {loading ? 'Getting location...' : 'Get My Location'}
            </button>
          ) : (
            <div className="space-y-2">
              <div className="bg-primary-50 p-3 rounded-lg">
                <p className="text-sm text-gray-600">Latitude</p>
                <p className="font-mono font-semibold">{userLocation.lat.toFixed(6)}</p>
              </div>
              <div className="bg-primary-50 p-3 rounded-lg">
                <p className="text-sm text-gray-600">Longitude</p>
                <p className="font-mono font-semibold">{userLocation.lng.toFixed(6)}</p>
              </div>
              <button
                onClick={getUserLocation}
                className="btn-primary w-full text-sm"
              >
                Update Location
              </button>
            </div>
          )}
        </div>

        {/* Nearest Ambulance Card */}
        {nearestAmbulance && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-6"
          >
            <h2 className="text-xl font-bold mb-4 flex items-center">
              <Icons.Ambulance className="w-5 h-5 mr-2 text-danger-500" />
              Nearest Ambulance
            </h2>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Ambulance ID</span>
                <span className="font-semibold">{nearestAmbulance.ambulance_id}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Distance</span>
                <span className="font-semibold text-primary-600">
                  {nearestAmbulance.distance_km} km
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">ETA</span>
                <span className="font-semibold text-danger-500">
                  {nearestAmbulance.eta_minutes} min
                </span>
              </div>
            </div>
          </motion.div>
        )}

        {/* Emergency Button */}
        {userLocation && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-6"
          >
            <button
              onClick={requestEmergency}
              disabled={loading}
              className="btn-danger w-full text-lg py-4"
            >
              <Icons.AlertCircle className="inline w-6 h-6 mr-2" />
              {loading ? 'Requesting...' : 'Request Emergency'}
            </button>
            <p className="text-xs text-gray-500 text-center mt-3">
              Click to dispatch the nearest ambulance
            </p>
          </motion.div>
        )}

        {/* Error Display */}
        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-red-50 border border-red-200 rounded-lg p-4"
          >
            <p className="text-red-600 text-sm">{error}</p>
          </motion.div>
        )}
      </motion.div>

      {/* Map */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="lg:col-span-2 glass-card p-6"
      >
        <h2 className="text-xl font-bold mb-4">Live Map</h2>
        <div className="h-[600px] rounded-xl overflow-hidden">
          <MapContainer
            center={userLocation ? [userLocation.lat, userLocation.lng] : MAP_CONFIG.DEFAULT_CENTER}
            zoom={MAP_CONFIG.DEFAULT_ZOOM}
            style={{ height: '100%', width: '100%' }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            />

            {userLocation && (
              <Marker position={[userLocation.lat, userLocation.lng]}>
                <Popup>Your Location</Popup>
              </Marker>
            )}

            {nearestAmbulance && (
              <>
                <Marker position={[nearestAmbulance.latitude, nearestAmbulance.longitude]}>
                  <Popup>
                    <strong>{nearestAmbulance.ambulance_id}</strong>
                    <br />
                    ETA: {nearestAmbulance.eta_minutes} min
                  </Popup>
                </Marker>

                {userLocation && (
                  <Polyline
                    positions={[
                      [userLocation.lat, userLocation.lng],
                      [nearestAmbulance.latitude, nearestAmbulance.longitude]
                    ]}
                    color="#667eea"
                    dashArray="10, 10"
                  />
                )}
              </>
            )}
          </MapContainer>
        </div>
      </motion.div>
    </div>
  );
}
