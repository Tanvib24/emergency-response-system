# Cost Optimization Strategy

## Why This System Stays Free

### 1. Haversine Instead of Location Service for Search
Every "find nearest ambulance" call uses pure math — no AWS API.
- Savings: ~$0.004 per avoided routing call × thousands of lookups = significant

### 2. Location Service Called ONCE Per Emergency
Route is calculated exactly once when ambulance is assigned, then stored in DynamoDB.
- `route_cached: true` flag prevents any repeat calls for the same request
- Even if client polls `/track` 100 times, Location Service is never called again

### 3. Polling vs WebSockets
WebSocket connections (API Gateway) cost $0.00 per message but have connection fees.
Polling at 12-second intervals:
- 1 emergency × 20 min ride × 5 polls/min = 100 Lambda calls
- 100 calls × $0.0000002 = $0.00002 — essentially free

### 4. DynamoDB TTL
Requests auto-expire after 6 hours via DynamoDB TTL.
- Keeps storage well under 25GB free tier
- No manual cleanup needed

### 5. Lambda Memory = 128MB
Minimum memory setting. Haversine math needs no RAM.
- Lambda pricing = duration × memory. Lower memory = lower cost.

### 6. API Gateway Throttling
Burst limit: 50 req/s, rate: 20 req/s
- Prevents accidental runaway costs from bugs or abuse

### 7. Ambulance Update Frequency
30–60 second intervals instead of continuous GPS streaming.
- 1 ambulance × 8hr shift × 120 updates/hr = 960 writes/day
- 10 ambulances = 9,600 writes/day — well within 25 WCU free tier

---

## Free Tier Monthly Budget Estimate

| Service | Free Tier | This System | Buffer |
|---------|-----------|-------------|--------|
| Lambda requests | 1,000,000 | ~15,000 | 98.5% remaining |
| Lambda duration | 400,000 GB-sec | ~200 GB-sec | 99.9% remaining |
| DynamoDB reads | 25 RCU | ~3 RCU avg | 88% remaining |
| DynamoDB writes | 25 WCU | ~5 WCU avg | 80% remaining |
| DynamoDB storage | 25 GB | < 10 MB | 99.9% remaining |
| API Gateway calls | 1,000,000 | ~15,000 | 98.5% remaining |
| Location Service routes | 10,000 | ~500 | 95% remaining |

---

## If You Need to Scale Beyond Free Tier

1. Switch DynamoDB to `PAY_PER_REQUEST` billing (cheaper at low, unpredictable load)
2. Add ElastiCache (Redis) for ambulance location caching — reduces DynamoDB reads
3. Use EventBridge Scheduler instead of client polling for server-push updates
4. Consider SQS for ambulance update batching during high volume
