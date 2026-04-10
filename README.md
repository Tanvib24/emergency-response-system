# Emergency Response Locator System
## AWS Free Tier Optimized Architecture

### Stack
- API Gateway → Lambda (Python) → DynamoDB
- AWS Location Service (called ONCE per assignment, cached)
- CloudWatch (basic logs only)

### API Endpoints
| Method | Path | Description |
|--------|------|-------------|
| POST | /request-emergency | User submits emergency + location |
| GET | /nearest-ambulance | Find closest available ambulance |
| GET | /track/{request_id} | Poll for ambulance location + ETA |
| POST | /update-location | Ambulance updates its GPS position |

### Free Tier Budget
| Service | Free Tier | Expected Usage |
|---------|-----------|----------------|
| Lambda | 1M req/month | ~10K req/month |
| DynamoDB | 25GB + 25 RCU/WCU | < 1GB, < 5 RCU/WCU |
| API Gateway | 1M calls/month | ~10K calls/month |
| Location Service | 10K route calls/month | < 500 calls/month |
| CloudWatch | 5GB logs/month | < 100MB/month |
