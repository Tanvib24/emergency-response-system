import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import axios from 'axios';
import { API_CONFIG, MAP_CONFIG } from '../config';

export default function TrackingPage() {
  const { requestId } = useParams();
  const [trackingData, setTrackingData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTrackingData = async () => {
    try {
      const response = await axios.get(
        `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.TRACK}/${requestId}`
      );
      setTrackingData(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch tracking data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrackingData();
    const interval = setInterval(fetchTrackingData, MAP_CONFIG.TRACKING_POLL_INTERVAL);
    return () => clearInterval(interval);
  }, [requestId]);

  if (loading) {
    return (
      <div className="glass-card p-12 text-center">
        <div className="animate-spin w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full mx-auto mb-4"></div>
        <p className="text-gray-600">Loading tracking data...</p>
      </div>
    );
  }

  if (error || !trackingData) {
    return (
      <div className="glass-card p-12 text-center">
        <p className="text-red-600 mb-4">{error || 'Request not found'}</p>
        <Link to="/emergency" className="btn-primary">
          Back to Emergency
        </Link>
      </div>
    );
  }

  const userLocation = {
    lat: trackingData.ambulance_location?.latitude || MAP_CONFIG.DEFAULT_CENTER[0],
    lng: trackingData.ambulance_location?.longitude || MAP_CONFIG.DEFAULT_CENTER[1]
  };

  return (
    <div className="space-y-6">
      {/* Status Banner */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`glass-card p-6 ${
          trackingData.status === 'COMPLETED'
            ? 'bg-green-50 border-green-200'
            : 'bg-blue-50 border-blue-200'
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {trackingData.status === 'COMPLETED' ? (
              <Icons.CheckCircle className="w-12 h-12 text-green-600" />
            ) : (
              <Icons.Ambulance className="w-12 h-12 text-blue-600 animate-pulse" />
            )}
            <div>
              <h1 className="text-2xl font-bold">
                {trackingData.status === 'COMPLETED'
                  ? 'Ambulance Arrived!'
                  : 'Ambulance En Route'}
              </h1>
              <p className="text-gray-600">Request ID: {trackingData.request_id}</p>
            </div>
          </div>
          <Link to="/" className="btn-primary">
            <Icons.Home className="inline w-5 h-5 mr-2" />
            Home
          </Link>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Info Cards */}
        <div className="lg:col-span-1 space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card p-6"
          >
            <h2 className="text-lg font-bold mb-4 flex items-center">
              <Icons.Ambulance className="w-5 h-5 mr-2 text-danger-500" />
              Ambulance Details
            </h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600">Ambulance ID</p>
                <p className="font-semibold text-lg">{trackingData.ambulance_id}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Status</p>
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                  trackingData.status === 'COMPLETED'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-blue-100 text-blue-700'
                }`}>
                  {trackingData.status}
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card p-6"
          >
            <h2 className="text-lg font-bold mb-4 flex items-center">
              <Icons.Navigation className="w-5 h-5 mr-2 text-primary-500" />
              Distance & ETA
            </h2>
            <div className="space-y-4">
              <div className="bg-primary-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Distance</p>
                <p className="text-3xl font-bold text-primary-600">
                  {trackingData.distance_km} <span className="text-lg">km</span>
                </p>
              </div>
              <div className="bg-danger-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Estimated Time</p>
                <p className="text-3xl font-bold text-danger-600">
                  {trackingData.eta_minutes} <span className="text-lg">min</span>
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-6"
          >
            <h2 className="text-lg font-bold mb-4 flex items-center">
              <Icons.MapPin className="w-5 h-5 mr-2 text-gray-600" />
              Route Info
            </h2>
            <p className="text-gray-600">{trackingData.route_summary}</p>
            <div className="mt-4 flex items-center text-sm text-gray-500">
              <Icons.Clock className="w-4 h-4 mr-2" />
              Updates every 10 seconds
            </div>
          </motion.div>
        </div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 glass-card p-6"
        >
          <h2 className="text-xl font-bold mb-4">Live Tracking</h2>
          <div className="h-[600px] rounded-xl overflow-hidden">
            <MapContainer
              center={[userLocation.lat, userLocation.lng]}
              zoom={14}
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; OpenStreetMap'
              />

              {trackingData.ambulance_location && (
                <Marker
                  position={[
                    trackingData.ambulance_location.latitude,
                    trackingData.ambulance_location.longitude
                  ]}
                >
                  <Popup>
                    <strong>{trackingData.ambulance_id}</strong>
                    <br />
                    ETA: {trackingData.eta_minutes} min
                    <br />
                    Distance: {trackingData.distance_km} km
                  </Popup>
                </Marker>
              )}
            </MapContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
