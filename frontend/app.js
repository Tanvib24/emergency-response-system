// State Management
const state = {
    userLocation: null,
    nearestAmbulance: null,
    currentRequest: null,
    trackingInterval: null,
    map: null,
    markers: {
        user: null,
        ambulance: null
    }
};

// Initialize Map
function initMap() {
    state.map = L.map('map').setView(MAP_CONFIG.DEFAULT_CENTER, MAP_CONFIG.DEFAULT_ZOOM);
    
    L.tileLayer(MAP_CONFIG.TILE_LAYER, {
        attribution: MAP_CONFIG.ATTRIBUTION,
        maxZoom: 19
    }).addTo(state.map);
}

// Get User Location
document.getElementById('getLocationBtn').addEventListener('click', () => {
    const btn = document.getElementById('getLocationBtn');
    btn.disabled = true;
    btn.textContent = '📍 Getting location...';

    if (!navigator.geolocation) {
        alert('Geolocation is not supported by your browser');
        btn.disabled = false;
        btn.textContent = '📍 Get My Location';
        return;
    }

    navigator.geolocation.getCurrentPosition(
        (position) => {
            state.userLocation = {
                lat: position.coords.latitude,
                lng: position.coords.longitude
            };

            // Update UI
            document.getElementById('userLat').textContent = state.userLocation.lat.toFixed(6);
            document.getElementById('userLng').textContent = state.userLocation.lng.toFixed(6);
            document.getElementById('locationDisplay').classList.remove('hidden');

            // Add marker to map
            if (state.markers.user) {
                state.map.removeLayer(state.markers.user);
            }

            const userIcon = L.divIcon({
                className: 'user-marker',
                html: '📍',
                iconSize: [30, 30]
            });

            state.markers.user = L.marker([state.userLocation.lat, state.userLocation.lng], {
                icon: userIcon
            }).addTo(state.map);

            state.map.setView([state.userLocation.lat, state.userLocation.lng], 14);

            // Enable find ambulance button
            document.getElementById('findAmbulanceBtn').disabled = false;
            document.getElementById('requestEmergencyBtn').disabled = false;

            btn.disabled = false;
            btn.textContent = '📍 Update Location';
        },
        (error) => {
            alert(`Error getting location: ${error.message}`);
            btn.disabled = false;
            btn.textContent = '📍 Get My Location';
        }
    );
});

// Find Nearest Ambulance
document.getElementById('findAmbulanceBtn').addEventListener('click', async () => {
    const btn = document.getElementById('findAmbulanceBtn');
    btn.disabled = true;
    btn.textContent = '🔍 Searching...';

    try {
        const response = await fetch(
            `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.NEAREST_AMBULANCE}?lat=${state.userLocation.lat}&lng=${state.userLocation.lng}`
        );

        if (!response.ok) throw new Error('Failed to find ambulance');

        const data = await response.json();
        state.nearestAmbulance = data.nearest;

        // Display ambulance info
        const infoBox = document.getElementById('ambulanceInfo');
        infoBox.innerHTML = `
            <p><strong>Ambulance ID:</strong> ${data.nearest.ambulance_id}</p>
            <p><strong>Distance:</strong> ${data.nearest.distance_km} km</p>
            <p><strong>ETA:</strong> ${data.nearest.eta_minutes} minutes</p>
            <p style="margin-top: 10px; color: #48bb78;">✓ Ambulance found!</p>
        `;
        infoBox.classList.remove('hidden');

        // Add ambulance marker
        if (state.markers.ambulance) {
            state.map.removeLayer(state.markers.ambulance);
        }

        const ambulanceIcon = L.divIcon({
            className: 'ambulance-marker',
            html: '🚑',
            iconSize: [30, 30]
        });

        state.markers.ambulance = L.marker(
            [data.nearest.latitude, data.nearest.longitude],
            { icon: ambulanceIcon }
        ).addTo(state.map);

        // Fit map to show both markers
        const bounds = L.latLngBounds([
            [state.userLocation.lat, state.userLocation.lng],
            [data.nearest.latitude, data.nearest.longitude]
        ]);
        state.map.fitBounds(bounds, { padding: [50, 50] });

        btn.disabled = false;
        btn.textContent = '🔍 Find Nearest Ambulance';
    } catch (error) {
        alert(`Error: ${error.message}`);
        btn.disabled = false;
        btn.textContent = '🔍 Find Nearest Ambulance';
    }
});

// Request Emergency
document.getElementById('requestEmergencyBtn').addEventListener('click', async () => {
    if (!confirm('Are you sure you want to request an emergency ambulance?')) {
        return;
    }

    const btn = document.getElementById('requestEmergencyBtn');
    btn.disabled = true;
    btn.textContent = '🚨 Requesting...';

    try {
        const response = await fetch(
            `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.REQUEST_EMERGENCY}`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    latitude: state.userLocation.lat,
                    longitude: state.userLocation.lng
                })
            }
        );

        if (!response.ok) throw new Error('Failed to request emergency');

        const data = await response.json();
        state.currentRequest = data;

        // Display emergency info
        const infoBox = document.getElementById('emergencyInfo');
        infoBox.innerHTML = `
            <p style="color: #48bb78; font-weight: bold;">✓ Ambulance Dispatched!</p>
            <p><strong>Request ID:</strong> ${data.request_id}</p>
            <p><strong>Ambulance:</strong> ${data.ambulance_id}</p>
            <p><strong>ETA:</strong> ${data.eta_minutes} minutes</p>
            <p><strong>Distance:</strong> ${data.distance_km} km</p>
        `;
        infoBox.classList.remove('hidden');

        // Start tracking
        startTracking(data.request_id);

        btn.disabled = true;
        btn.textContent = '✓ Emergency Requested';
    } catch (error) {
        alert(`Error: ${error.message}`);
        btn.disabled = false;
        btn.textContent = '🚨 Request Emergency';
    }
});

// Start Tracking
function startTracking(requestId) {
    document.getElementById('trackingInfo').classList.remove('hidden');
    document.getElementById('stopTrackingBtn').classList.remove('hidden');

    // Initial fetch
    updateTracking(requestId);

    // Poll every 10 seconds
    state.trackingInterval = setInterval(() => {
        updateTracking(requestId);
    }, TRACKING_CONFIG.POLL_INTERVAL);
}

// Update Tracking
async function updateTracking(requestId) {
    try {
        const response = await fetch(
            `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.TRACK}/${requestId}`
        );

        if (!response.ok) throw new Error('Failed to track request');

        const data = await response.json();

        // Update UI
        document.getElementById('requestId').textContent = data.request_id;
        document.getElementById('ambulanceId').textContent = data.ambulance_id;
        document.getElementById('distance').textContent = data.distance_km;
        document.getElementById('eta').textContent = data.eta_minutes;
        
        const statusBadge = document.getElementById('status');
        statusBadge.textContent = data.status;
        statusBadge.className = `status-badge ${data.status.toLowerCase()}`;

        // Update ambulance marker
        if (data.ambulance_location) {
            if (state.markers.ambulance) {
                state.map.removeLayer(state.markers.ambulance);
            }

            const ambulanceIcon = L.divIcon({
                className: 'ambulance-marker',
                html: '🚑',
                iconSize: [30, 30]
            });

            state.markers.ambulance = L.marker(
                [data.ambulance_location.latitude, data.ambulance_location.longitude],
                { icon: ambulanceIcon }
            ).addTo(state.map);

            // Draw line between user and ambulance
            if (state.userLocation) {
                const polyline = L.polyline([
                    [state.userLocation.lat, state.userLocation.lng],
                    [data.ambulance_location.latitude, data.ambulance_location.longitude]
                ], {
                    color: '#667eea',
                    weight: 3,
                    opacity: 0.7,
                    dashArray: '10, 10'
                }).addTo(state.map);

                // Auto-remove old polylines
                setTimeout(() => state.map.removeLayer(polyline), TRACKING_CONFIG.POLL_INTERVAL);
            }
        }

        // Stop tracking if completed
        if (data.status === 'COMPLETED') {
            stopTracking();
            alert('Ambulance has arrived!');
        }
    } catch (error) {
        console.error('Tracking error:', error);
    }
}

// Stop Tracking
document.getElementById('stopTrackingBtn').addEventListener('click', stopTracking);

function stopTracking() {
    if (state.trackingInterval) {
        clearInterval(state.trackingInterval);
        state.trackingInterval = null;
    }
    document.getElementById('stopTrackingBtn').classList.add('hidden');
}

// Initialize on page load
window.addEventListener('DOMContentLoaded', () => {
    initMap();
});
