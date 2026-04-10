import { useState, useEffect } from 'react';
import axios from 'axios';
import { API_CONFIG } from './config';
import IdleState from './components/IdleState';
import ActiveState from './components/ActiveState';
import Header from './components/Header';

function App() {
  const [state, setState] = useState('idle'); // idle, loading, active
  const [userLocation, setUserLocation] = useState(null);
  const [emergencyData, setEmergencyData] = useState(null);
  const [error, setError] = useState(null);

  // Get user location on mount
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (err) => {
          console.error('Location error:', err);
        }
      );
    }
  }, []);

  const handleEmergencyRequest = async () => {
    if (!userLocation) {
      setError('Please enable location access');
      return;
    }

    setState('loading');
    setError(null);

    try {
      const response = await axios.post(
        `${API_CONFIG.BASE_URL}/request-emergency`,
        {
          latitude: userLocation.lat,
          longitude: userLocation.lng
        }
      );

      setEmergencyData(response.data);
      setState('active');
    } catch (err) {
      setError('Failed to request emergency. Please try again.');
      setState('idle');
    }
  };

  const handleCancel = () => {
    setState('idle');
    setEmergencyData(null);
  };

  return (
    <div className="min-h-screen bg-dark-900">
      <Header />
      
      <main className="container mx-auto px-4 py-6">
        {state === 'idle' && (
          <IdleState 
            onEmergencyRequest={handleEmergencyRequest}
            userLocation={userLocation}
            error={error}
          />
        )}

        {state === 'loading' && (
          <div className="flex items-center justify-center min-h-[80vh]">
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-emergency-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-xl font-semibold">Finding nearest ambulance...</p>
              <p className="text-gray-400 mt-2">Please wait</p>
            </div>
          </div>
        )}

        {state === 'active' && emergencyData && (
          <ActiveState 
            emergencyData={emergencyData}
            userLocation={userLocation}
            onCancel={handleCancel}
          />
        )}
      </main>
    </div>
  );
}

export default App;
