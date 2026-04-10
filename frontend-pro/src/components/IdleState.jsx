export default function IdleState({ onEmergencyRequest, userLocation, error }) {
  return (
    <div className="flex items-center justify-center min-h-[80vh]">
      <div className="text-center max-w-md animate-slide-up">
        {/* Emergency Icon */}
        <div className="mb-8">
          <div className="w-24 h-24 bg-emergency-600/20 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-slow">
            <svg className="w-12 h-12 text-emergency-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold mb-2">Need Emergency Help?</h1>
          <p className="text-gray-400">We'll dispatch the nearest ambulance immediately</p>
        </div>

        {/* Location Status */}
        {userLocation ? (
          <div className="bg-dark-800 rounded-xl p-4 mb-6 border border-dark-700">
            <div className="flex items-center justify-center space-x-2 text-green-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="text-sm font-medium">Location detected</span>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {userLocation.lat.toFixed(4)}, {userLocation.lng.toFixed(4)}
            </p>
          </div>
        ) : (
          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 mb-6">
            <p className="text-yellow-400 text-sm">Please enable location access</p>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="bg-emergency-500/10 border border-emergency-500/30 rounded-xl p-4 mb-6">
            <p className="text-emergency-400 text-sm">{error}</p>
          </div>
        )}

        {/* Emergency Button */}
        <button
          onClick={onEmergencyRequest}
          disabled={!userLocation}
          className="btn-emergency w-full text-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span className="flex items-center justify-center space-x-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <span>Request Emergency Ambulance</span>
          </span>
        </button>

        {/* Info Cards */}
        <div className="grid grid-cols-3 gap-4 mt-8">
          <div className="text-center">
            <div className="text-2xl font-bold text-emergency-500">24/7</div>
            <div className="text-xs text-gray-400 mt-1">Available</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-emergency-500">&lt;8min</div>
            <div className="text-xs text-gray-400 mt-1">Avg Response</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-emergency-500">100%</div>
            <div className="text-xs text-gray-400 mt-1">Success Rate</div>
          </div>
        </div>
      </div>
    </div>
  );
}
