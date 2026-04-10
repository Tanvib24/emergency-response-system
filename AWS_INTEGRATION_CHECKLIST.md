# AWS Integration Checklist

## Prerequisites

### 1. AWS Account
- [ ] Create AWS account at https://aws.amazon.com
- [ ] Verify email and set up billing (Free Tier eligible)
- [ ] Enable MFA for root account (security best practice)

### 2. IAM User Setup
- [ ] Create IAM user with programmatic access
- [ ] Attach policies:
  - `AWSLambda_FullAccess`
  - `AmazonDynamoDBFullAccess`
  - `AmazonAPIGatewayAdministrator`
  - `AWSCloudFormationFullAccess`
  - `AmazonLocationFullAccess`
  - `IAMFullAccess` (for SAM to create execution roles)
- [ ] Download access key ID and secret access key

### 3. Local Development Tools
- [ ] Install AWS CLI
  ```bash
  # Windows (using MSI installer)
  # Download from: https://awscli.amazonaws.com/AWSCLIV2.msi
  
  # Or using pip
  pip install awscli
  ```

- [ ] Configure AWS CLI
  ```bash
  aws configure
  # Enter:
  # - AWS Access Key ID
  # - AWS Secret Access Key
  # - Default region: us-east-1
  # - Default output format: json
  ```

- [ ] Install AWS SAM CLI
  ```bash
  pip install aws-sam-cli
  
  # Verify installation
  sam --version
  ```

- [ ] Install Python 3.12
  ```bash
  python --version  # Should be 3.12.x
  ```

- [ ] Install boto3 (AWS SDK for Python)
  ```bash
  pip install boto3
  ```

---

## AWS Services to Enable

### 1. AWS Lambda
- **What**: Serverless compute for API logic
- **Setup**: Auto-created by SAM deployment
- **Free Tier**: 1M requests/month, 400,000 GB-seconds compute
- **Action**: No manual setup needed

### 2. Amazon DynamoDB
- **What**: NoSQL database for ambulances and requests
- **Setup**: Auto-created by SAM template
- **Free Tier**: 25GB storage, 25 RCU/WCU
- **Action**: No manual setup needed

### 3. Amazon API Gateway
- **What**: REST API endpoints
- **Setup**: Auto-created by SAM template
- **Free Tier**: 1M API calls/month (first 12 months)
- **Action**: No manual setup needed

### 4. AWS Location Service
- **What**: Route calculation (called once per emergency)
- **Setup**: Auto-created by SAM template
- **Free Tier**: 10,000 route calculations/month
- **Action**: No manual setup needed
- **Note**: Uses Esri data source (better free tier than HERE)

### 5. Amazon CloudWatch
- **What**: Logs and monitoring
- **Setup**: Auto-enabled for Lambda functions
- **Free Tier**: 5GB logs/month
- **Action**: No manual setup needed

### 6. AWS CloudFormation
- **What**: Infrastructure as Code (used by SAM)
- **Setup**: Enabled by default
- **Free Tier**: Free service (only pay for resources created)
- **Action**: No manual setup needed

---

## Deployment Steps

### Step 1: Verify AWS Access
```bash
aws sts get-caller-identity
```
Should return your AWS account ID and user ARN.

### Step 2: Create S3 Bucket for SAM Artifacts
```bash
aws s3 mb s3://emergency-response-sam-artifacts-YOUR_ACCOUNT_ID --region us-east-1
```
Replace `YOUR_ACCOUNT_ID` with your actual AWS account ID.

### Step 3: Build Lambda Packages
```bash
cd emergency-response-system/infrastructure
sam build
```

### Step 4: Deploy Stack
```bash
sam deploy --guided
```

**During guided setup, enter:**
- Stack Name: `emergency-response-system`
- AWS Region: `us-east-1`
- Confirm changes before deploy: `Y`
- Allow SAM CLI IAM role creation: `Y`
- Disable rollback: `N`
- Save arguments to config file: `Y`
- SAM configuration file: `samconfig.toml`
- SAM configuration environment: `default`

### Step 5: Note the API URL
After deployment completes, copy the `ApiUrl` from outputs:
```
Outputs:
  ApiUrl: https://xxxxxxxxxx.execute-api.us-east-1.amazonaws.com/prod
```

### Step 6: Seed Test Data
```bash
cd infrastructure
python seed_data.py
```

### Step 7: Test the API
```bash
# Replace YOUR_API_URL with the actual URL from Step 5
curl -X POST https://YOUR_API_URL/prod/request-emergency \
  -H "Content-Type: application/json" \
  -d '{"latitude": 28.6200, "longitude": 77.2100}'
```

---

## Post-Deployment Configuration

### 1. Enable DynamoDB Point-in-Time Recovery (Optional)
```bash
aws dynamodb update-continuous-backups \
  --table-name Ambulances \
  --point-in-time-recovery-specification PointInTimeRecoveryEnabled=true

aws dynamodb update-continuous-backups \
  --table-name Requests \
  --point-in-time-recovery-specification PointInTimeRecoveryEnabled=true
```

### 2. Set Up CloudWatch Alarms (Optional)
Monitor Lambda errors:
```bash
aws cloudwatch put-metric-alarm \
  --alarm-name emergency-lambda-errors \
  --alarm-description "Alert on Lambda errors" \
  --metric-name Errors \
  --namespace AWS/Lambda \
  --statistic Sum \
  --period 300 \
  --threshold 5 \
  --comparison-operator GreaterThanThreshold \
  --evaluation-periods 1
```

### 3. Enable API Gateway Logging (Optional)
- Go to API Gateway console
- Select `EmergencyResponseAPI`
- Go to Stages → prod → Logs/Tracing
- Enable CloudWatch Logs (INFO level)
- Enable detailed metrics

---

## Environment Variables (Already Configured in template.yaml)

These are auto-injected into Lambda functions:
- `AMBULANCES_TABLE`: DynamoDB table name for ambulances
- `REQUESTS_TABLE`: DynamoDB table name for requests
- `LOCATION_CALCULATOR_NAME`: AWS Location Service calculator name
- `AWS_REGION`: Deployment region

---

## Security Considerations

### 1. API Authentication (Production Recommendation)
Current setup has NO authentication. For production:

**Option A: API Keys**
```yaml
# Add to template.yaml under EmergencyApi
ApiKeySourceType: HEADER
Auth:
  ApiKeyRequired: true
```

**Option B: AWS Cognito**
- Create Cognito User Pool
- Add authorizer to API Gateway
- Require JWT tokens for all endpoints

### 2. CORS Configuration
If building a web frontend, add CORS to template.yaml:
```yaml
Cors:
  AllowOrigin: "'https://yourdomain.com'"
  AllowHeaders: "'Content-Type,Authorization'"
  AllowMethods: "'GET,POST,OPTIONS'"
```

### 3. Rate Limiting
Already configured in template.yaml:
- Burst limit: 50 requests/second
- Rate limit: 20 requests/second

---

## Monitoring & Debugging

### View Lambda Logs
```bash
sam logs -n request-emergency --stack-name emergency-response-system --tail
```

### Check DynamoDB Items
```bash
aws dynamodb scan --table-name Ambulances
aws dynamodb scan --table-name Requests
```

### Test Individual Lambda Functions Locally
```bash
sam local invoke RequestEmergencyFunction -e test_event.json
```

---

## Cost Monitoring

### Set Up Billing Alerts
1. Go to AWS Billing Console
2. Create budget: $1/month threshold
3. Set email alert when 80% of budget is reached

### Check Current Costs
```bash
aws ce get-cost-and-usage \
  --time-period Start=2026-04-01,End=2026-04-30 \
  --granularity MONTHLY \
  --metrics BlendedCost \
  --group-by Type=SERVICE
```

---

## Cleanup (Avoid Charges)

### Delete Entire Stack
```bash
sam delete --stack-name emergency-response-system
```

### Verify Deletion
```bash
aws cloudformation describe-stacks --stack-name emergency-response-system
# Should return: Stack with id emergency-response-system does not exist
```

---

## Troubleshooting

### Issue: SAM build fails
**Solution**: Ensure Python 3.12 is installed and in PATH

### Issue: Location Service permission denied
**Solution**: Add `AmazonLocationFullAccess` policy to IAM user

### Issue: DynamoDB throttling errors
**Solution**: Increase RCU/WCU in template.yaml (still within free tier limits)

### Issue: API Gateway 403 Forbidden
**Solution**: Check IAM execution role has correct permissions

### Issue: Lambda timeout
**Solution**: Increase timeout in template.yaml (currently 15 seconds)

---

## Next Steps After Deployment

1. Build frontend client (React/Vue/mobile app)
2. Integrate Google Maps or Mapbox for visualization
3. Add authentication (Cognito)
4. Set up CI/CD pipeline (GitHub Actions + SAM)
5. Add monitoring dashboard (CloudWatch or Grafana)
