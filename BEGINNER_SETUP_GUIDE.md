# Complete Beginner's Guide to AWS Setup
## Step-by-Step Instructions (No Prior AWS Experience Needed)

---

## PART 1: Create AWS Account (15 minutes)

### Step 1.1: Sign Up for AWS
1. Open your browser and go to: **https://aws.amazon.com**
2. Click the **"Create an AWS Account"** button (orange button, top right)
3. Fill in:
   - **Email address**: Your personal email
   - **AWS account name**: Choose any name (e.g., "MyEmergencyProject")
4. Click **"Verify email address"**
5. Check your email inbox for a verification code
6. Enter the code and click **"Verify"**

### Step 1.2: Set Password
1. Create a strong password (at least 8 characters)
2. Confirm password
3. Click **"Continue"**

### Step 1.3: Contact Information
1. Select **"Personal"** account type
2. Fill in:
   - Full name
   - Phone number
   - Country
   - Address
   - City
   - State/Province
   - Postal code
3. Check the box: "I have read and agree to the terms..."
4. Click **"Create Account and Continue"**

### Step 1.4: Payment Information
1. Enter credit/debit card details
   - **Important**: AWS will charge $1 temporarily to verify your card (refunded immediately)
   - You won't be charged if you stay within Free Tier limits
2. Click **"Verify and Add"**

### Step 1.5: Identity Verification
1. Choose verification method: **"Text message (SMS)"** or **"Voice call"**
2. Enter your phone number
3. Enter the 4-digit verification code you receive
4. Click **"Continue"**

### Step 1.6: Choose Support Plan
1. Select **"Basic support - Free"**
2. Click **"Complete sign up"**

### Step 1.7: Wait for Account Activation
- You'll see: "Congratulations! Your account is being activated"
- This takes 5-10 minutes
- You'll receive an email when ready: "Welcome to Amazon Web Services"

---

## PART 2: Secure Your Account (10 minutes)

### Step 2.1: Sign In to AWS Console
1. Go to: **https://console.aws.amazon.com**
2. Click **"Root user"**
3. Enter your email address
4. Click **"Next"**
5. Enter your password
6. Click **"Sign in"**

### Step 2.2: Enable Multi-Factor Authentication (MFA)
1. In the top-right corner, click your account name
2. Click **"Security credentials"**
3. Scroll down to **"Multi-factor authentication (MFA)"**
4. Click **"Assign MFA device"**
5. Choose **"Authenticator app"** (recommended)
6. Click **"Next"**
7. Install an authenticator app on your phone:
   - **Google Authenticator** (iOS/Android)
   - **Microsoft Authenticator** (iOS/Android)
   - **Authy** (iOS/Android)
8. Open the app and scan the QR code shown on AWS
9. Enter two consecutive MFA codes from the app
10. Click **"Add MFA"**

---

## PART 3: Create IAM User (15 minutes)

**Why?** You should never use your root account for daily work. IAM users are safer.

### Step 3.1: Open IAM Service
1. In the AWS Console search bar (top), type: **IAM**
2. Click **"IAM"** (Identity and Access Management)

### Step 3.2: Create User
1. In the left sidebar, click **"Users"**
2. Click **"Create user"** (blue button, top right)
3. Enter username: **emergency-admin**
4. Check the box: **"Provide user access to the AWS Management Console"**
5. Select: **"I want to create an IAM user"**
6. Choose: **"Custom password"**
7. Enter a password (write it down!)
8. Uncheck: **"Users must create a new password at next sign-in"**
9. Click **"Next"**

### Step 3.3: Set Permissions
1. Select: **"Attach policies directly"**
2. In the search box, type: **Lambda**
3. Check the box next to: **AWSLambda_FullAccess**
4. Clear the search box, type: **DynamoDB**
5. Check: **AmazonDynamoDBFullAccess**
6. Clear search, type: **API Gateway**
7. Check: **AmazonAPIGatewayAdministrator**
8. Clear search, type: **CloudFormation**
9. Check: **AWSCloudFormationFullAccess**
10. Clear search, type: **Location**
11. Check: **AmazonLocationFullAccess**
12. Clear search, type: **IAM**
13. Check: **IAMFullAccess**
14. Click **"Next"**

### Step 3.4: Review and Create
1. Review the user details
2. Click **"Create user"**
3. You'll see: "User created successfully"
4. Click **"Return to users list"**

### Step 3.5: Create Access Keys
1. Click on the username: **emergency-admin**
2. Click the **"Security credentials"** tab
3. Scroll down to **"Access keys"**
4. Click **"Create access key"**
5. Select use case: **"Command Line Interface (CLI)"**
6. Check the box: "I understand the above recommendation..."
7. Click **"Next"**
8. Description (optional): **"Emergency Response System CLI"**
9. Click **"Create access key"**
10. **IMPORTANT**: You'll see:
    - **Access key ID** (starts with AKIA...)
    - **Secret access key** (long random string)
11. Click **"Download .csv file"** (save this file safely!)
12. Click **"Done"**

**⚠️ CRITICAL**: Never share these keys. If lost, you must create new ones.

---

## PART 4: Install Required Software (20 minutes)

### Step 4.1: Install Python 3.9+ (You Already Have This!)

**You already have Python 3.9 installed** — that's perfectly fine for this project!

**Verify your installation:**
1. Open Command Prompt (search "cmd" in Start menu)
2. Type: `python --version`
3. Should show: `Python 3.9.x` or higher

**Note**: The template has been updated to use Python 3.9 runtime (compatible with your system).

### Step 4.2: Install AWS CLI

**Windows:**
1. Go to: **https://awscli.amazonaws.com/AWSCLIV2.msi**
2. Download will start automatically
3. Run the installer (AWSCLIV2.msi)
4. Click **"Next"** → **"Next"** → **"Install"**
5. Click **"Finish"**

**Verify installation:**
1. Open a NEW Command Prompt window
2. Type: `aws --version`
3. Should show: `aws-cli/2.x.x ...`

### Step 4.3: Configure AWS CLI
1. Open Command Prompt
2. Type: `aws configure`
3. You'll be asked 4 questions:

```
AWS Access Key ID [None]: 
```
→ Open the CSV file you downloaded earlier, copy the "Access key ID", paste it, press Enter

```
AWS Secret Access Key [None]: 
```
→ Copy the "Secret access key" from CSV, paste it, press Enter

```
Default region name [None]: 
```
→ Type: `us-east-1` and press Enter

```
Default output format [None]: 
```
→ Type: `json` and press Enter

**Verify configuration:**
```bash
aws sts get-caller-identity
```
Should show your AWS account ID and user ARN.

### Step 4.4: Install AWS SAM CLI
1. Open Command Prompt
2. Type: `pip install aws-sam-cli`
3. Wait for installation (takes 2-3 minutes)

**Verify installation:**
```bash
sam --version
```
Should show: `SAM CLI, version 1.x.x`

### Step 4.5: Install boto3 (AWS Python SDK)
```bash
pip install boto3
```

---

## PART 5: Deploy the Emergency Response System (15 minutes)

### Step 5.1: Navigate to Project Folder
1. Open Command Prompt
2. Navigate to your project:
```bash
cd path\to\emergency-response-system\infrastructure
```
Replace `path\to\` with the actual location where you saved the project.

Example:
```bash
cd C:\Users\YourName\Documents\emergency-response-system\infrastructure
```

### Step 5.2: Build the Project
```bash
sam build
```
You'll see:
- "Building codeuri: ..."
- "Build Succeeded"

This takes 1-2 minutes.

### Step 5.3: Deploy to AWS (First Time)
```bash
sam deploy --guided
```

You'll be asked several questions. Here's what to answer:

```
Stack Name [sam-app]: 
```
→ Type: `emergency-response-system` and press Enter

```
AWS Region [us-east-1]: 
```
→ Just press Enter (uses default)

```
Confirm changes before deploy [y/N]: 
```
→ Type: `y` and press Enter

```
Allow SAM CLI IAM role creation [Y/n]: 
```
→ Just press Enter (yes)

```
Disable rollback [y/N]: 
```
→ Just press Enter (no)

```
RequestEmergencyFunction may not have authorization defined, Is this okay? [y/N]: 
```
→ Type: `y` and press Enter (repeat for all 4 functions)

```
Save arguments to configuration file [Y/n]: 
```
→ Just press Enter (yes)

```
SAM configuration file [samconfig.toml]: 
```
→ Just press Enter

```
SAM configuration environment [default]: 
```
→ Just press Enter

**Now wait 5-10 minutes while AWS creates everything.**

You'll see:
- "Creating CloudFormation stack..."
- "CloudFormation events from stack operations..."
- Many "CREATE_IN_PROGRESS" messages
- Finally: "Successfully created/updated stack"

### Step 5.4: Save Your API URL
At the end, you'll see:

```
Outputs
-------
Key                 ApiUrl
Description         API Gateway endpoint
Value               https://xxxxxxxxxx.execute-api.us-east-1.amazonaws.com/prod
```

**Copy this URL** — you'll need it for testing!

---

## PART 6: Add Test Data (5 minutes)

### Step 6.1: Seed Ambulance Data
1. Make sure you're still in the `infrastructure` folder
2. Run:
```bash
python seed_data.py
```

You'll see:
```
Seeded: AMB-001
Seeded: AMB-002
Seeded: AMB-003
Seeded: AMB-004
Seeded: AMB-005
Done. Ambulances table seeded.
```

---

## PART 7: Test Your System (10 minutes)

### Step 7.1: Test Emergency Request

**Using curl (if installed):**
```bash
curl -X POST https://YOUR_API_URL/prod/request-emergency -H "Content-Type: application/json" -d "{\"latitude\": 28.6200, \"longitude\": 77.2100}"
```
Replace `YOUR_API_URL` with the URL from Step 5.4.

**Using PowerShell (Windows alternative):**
```powershell
$body = @{
    latitude = 28.6200
    longitude = 77.2100
} | ConvertTo-Json

Invoke-RestMethod -Uri "https://YOUR_API_URL/prod/request-emergency" -Method Post -Body $body -ContentType "application/json"
```

**Expected response:**
```json
{
  "request_id": "REQ-abc123...",
  "ambulance_id": "AMB-001",
  "eta_minutes": 8,
  "distance_km": 4.2,
  "route_summary": "4.2km via Location Service",
  "message": "Ambulance dispatched"
}
```

### Step 7.2: Test Nearest Ambulance Lookup
```bash
curl "https://YOUR_API_URL/prod/nearest-ambulance?lat=28.6200&lng=77.2100"
```

**PowerShell:**
```powershell
Invoke-RestMethod -Uri "https://YOUR_API_URL/prod/nearest-ambulance?lat=28.6200&lng=77.2100"
```

### Step 7.3: Test Tracking
Replace `REQ-abc123...` with the actual request_id from Step 7.1:

```bash
curl "https://YOUR_API_URL/prod/track/REQ-abc123..."
```

**PowerShell:**
```powershell
Invoke-RestMethod -Uri "https://YOUR_API_URL/prod/track/REQ-abc123..."
```

### Step 7.4: Test Location Update
```bash
curl -X POST https://YOUR_API_URL/prod/update-location -H "Content-Type: application/json" -d "{\"ambulance_id\": \"AMB-001\", \"latitude\": 28.6180, \"longitude\": 77.2080}"
```

**PowerShell:**
```powershell
$body = @{
    ambulance_id = "AMB-001"
    latitude = 28.6180
    longitude = 77.2080
} | ConvertTo-Json

Invoke-RestMethod -Uri "https://YOUR_API_URL/prod/update-location" -Method Post -Body $body -ContentType "application/json"
```

---

## PART 8: View Your Resources in AWS Console (Optional)

### Check Lambda Functions
1. Go to AWS Console: **https://console.aws.amazon.com**
2. Search for: **Lambda**
3. You'll see 4 functions:
   - request-emergency
   - nearest-ambulance
   - track-request
   - update-location

### Check DynamoDB Tables
1. Search for: **DynamoDB**
2. Click **"Tables"** in left sidebar
3. You'll see:
   - Ambulances (5 items)
   - Requests (items created when you test)

### Check API Gateway
1. Search for: **API Gateway**
2. Click **"EmergencyResponseAPI"**
3. Click **"Stages"** → **"prod"**
4. You'll see your API URL

### Check CloudWatch Logs
1. Search for: **CloudWatch**
2. Click **"Log groups"** in left sidebar
3. You'll see logs for each Lambda function
4. Click any log group → click latest log stream to see execution logs

---

## PART 9: Monitor Costs (Important!)

### Set Up Billing Alert
1. Go to AWS Console
2. Search for: **Billing**
3. Click **"Budgets"** in left sidebar
4. Click **"Create budget"**
5. Select: **"Use a template"**
6. Choose: **"Zero spend budget"**
7. Enter your email address
8. Click **"Create budget"**

You'll get an email if you exceed $0.01 in charges.

### Check Current Costs
1. In Billing console, click **"Bills"** in left sidebar
2. You'll see charges by service
3. Should show $0.00 if within Free Tier

---

## PART 10: Clean Up (When Done Testing)

### Delete Everything to Avoid Charges
```bash
sam delete --stack-name emergency-response-system
```

Type `y` when asked to confirm.

This removes:
- All Lambda functions
- DynamoDB tables
- API Gateway
- Location Service calculator
- All associated resources

**Verify deletion:**
```bash
aws cloudformation describe-stacks --stack-name emergency-response-system
```
Should say: "Stack does not exist"

---

## Troubleshooting Common Issues

### Issue: "aws: command not found"
**Solution**: Close and reopen Command Prompt after installing AWS CLI

### Issue: "Access Denied" during deployment
**Solution**: 
1. Check IAM user has all required policies (see Part 3, Step 3.3)
2. Run `aws configure` again to verify credentials

### Issue: "Python not found"
**Solution**: 
1. Reinstall Python
2. Make sure to check "Add Python to PATH" during installation
3. Restart Command Prompt

### Issue: SAM build fails with "No module named 'boto3'"
**Solution**: 
```bash
pip install boto3
```

### Issue: Location Service permission error
**Solution**: Add `AmazonLocationFullAccess` policy to IAM user:
1. Go to IAM → Users → emergency-admin
2. Click "Add permissions" → "Attach policies directly"
3. Search for "AmazonLocationFullAccess"
4. Check the box and click "Add permissions"

### Issue: DynamoDB table already exists
**Solution**: 
```bash
sam delete --stack-name emergency-response-system
```
Then deploy again.

### Issue: API returns 502 Bad Gateway
**Solution**: Check Lambda logs in CloudWatch:
1. Go to CloudWatch → Log groups
2. Find the failing function's log group
3. Check latest log stream for error details

---

## Next Steps

1. **Build a frontend**: Create a web or mobile app that calls these APIs
2. **Add authentication**: Use AWS Cognito to secure your APIs
3. **Add a map**: Integrate Google Maps or Mapbox to visualize ambulances
4. **Set up monitoring**: Create CloudWatch dashboards
5. **Learn more**: AWS Free Tier tutorials at https://aws.amazon.com/free/

---

## Support Resources

- **AWS Documentation**: https://docs.aws.amazon.com
- **AWS Free Tier FAQ**: https://aws.amazon.com/free/free-tier-faqs/
- **AWS Support Forums**: https://repost.aws/
- **SAM Documentation**: https://docs.aws.amazon.com/serverless-application-model/

---

## Summary of What You Built

✅ 4 Lambda functions (serverless API logic)  
✅ 2 DynamoDB tables (database)  
✅ 1 API Gateway (REST API endpoints)  
✅ 1 Location Service calculator (routing)  
✅ CloudWatch logs (monitoring)  
✅ IAM roles (security)  

**Total cost**: $0.00 (within Free Tier limits)

Congratulations! You've deployed a production-ready emergency response system on AWS! 🎉
