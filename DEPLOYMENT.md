# Deployment Guide

## Prerequisites
- AWS CLI configured (`aws configure`)
- AWS SAM CLI installed (`pip install aws-sam-cli`)
- Python 3.12

## Step 1 — Build & Deploy

```bash
cd emergency-response-system/infrastructure

# Build Lambda packages
sam build

# Deploy (first time — guided setup)
sam deploy --guided

# Subsequent deploys
sam deploy
```

During guided deploy, set:
- Stack name: `emergency-response-system`
- Region: `us-east-1` (or your preferred region)
- Confirm changes: `Y`

## Step 2 — Seed Ambulance Data

```bash
cd infrastructure
pip install boto3
python seed_data.py
```

## Step 3 — Test the APIs

Replace `YOUR_API_URL` with the output from `sam deploy`.

### Request Emergency
```bash
curl -X POST https://YOUR_API_URL/prod/request-emergency \
  -H "Content-Type: application/json" \
  -d '{"latitude": 28.6200, "longitude": 77.2100}'
```

### Find Nearest Ambulance (preview, no assignment)
```bash
curl "https://YOUR_API_URL/prod/nearest-ambulance?lat=28.6200&lng=77.2100"
```

### Track Request
```bash
curl "https://YOUR_API_URL/prod/track/REQ-<uuid>"
```

### Update Ambulance Location (from ambulance device)
```bash
curl -X POST https://YOUR_API_URL/prod/update-location \
  -H "Content-Type: application/json" \
  -d '{"ambulance_id": "AMB-001", "latitude": 28.6180, "longitude": 77.2080}'
```

## Step 4 — Client Polling Setup

On the frontend, poll `/track/{request_id}` every **10–15 seconds**:

```javascript
const pollTracking = (requestId) => {
  setInterval(async () => {
    const res = await fetch(`/track/${requestId}`);
    const data = await res.json();
    updateMapMarker(data.ambulance_location);
    updateETA(data.eta_minutes);
  }, 12000); // 12 seconds — safe polling interval
};
```

## Teardown (avoid charges)

```bash
sam delete --stack-name emergency-response-system
```
