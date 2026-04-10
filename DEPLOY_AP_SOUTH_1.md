# Deployment Guide for ap-south-1 (Mumbai Region)

## Step 1: Add Tools to PATH

Run this in your PowerShell:

```powershell
$env:Path += ";C:\Program Files\Amazon\AWSCLIV2"
$env:Path += ";C:\Users\Tanvibandebuche\AppData\Local\Packages\PythonSoftwareFoundation.Python.3.9_qbz5n2kfra8p0\LocalCache\local-packages\Python39\Scripts"
```

Verify:
```powershell
aws --version
sam --version
```

---

## Step 2: Verify AWS Configuration

Check your region:
```powershell
aws configure get region
```

Should show: `ap-south-1`

If not, set it:
```powershell
aws configure set region ap-south-1
```

Verify credentials:
```powershell
aws sts get-caller-identity
```

Should show your AWS account ID and user ARN.

---

## Step 3: Clean Up Failed Stack (If Exists)

```powershell
aws cloudformation delete-stack --stack-name aws-sam-cli-managed-default --region ap-south-1
```

Wait 2 minutes for deletion to complete.

---

## Step 4: Navigate to Infrastructure Folder

```powershell
cd C:\Users\Tanvibandebuche\Downloads\Healthcare_project\emergency-response-system\infrastructure
```

---

## Step 5: Build the Project

```powershell
sam build
```

Should show: "Build Succeeded"

---

## Step 6: Deploy to AWS

```powershell
sam deploy --guided --region ap-south-1
```

### Answer These Questions:

```
Stack Name [sam-app]: 
```
→ Type: `emergency-response-system`

```
AWS Region [ap-south-1]: 
```
→ Just press Enter (correct region)

```
Confirm changes before deploy [y/N]: 
```
→ Type: `y`

```
Allow SAM CLI IAM role creation [Y/n]: 
```
→ Press Enter (yes)

```
Disable rollback [y/N]: 
```
→ Press Enter (no)

```
RequestEmergencyFunction may not have authorization defined, Is this okay? [y/N]: 
```
→ Type: `y` (repeat for all 4 functions)

```
Save arguments to configuration file [Y/n]: 
```
→ Press Enter (yes)

```
SAM configuration file [samconfig.toml]: 
```
→ Press Enter

```
SAM configuration environment [default]: 
```
→ Press Enter

---

## Step 7: Wait for Deployment

This takes 5-10 minutes. You'll see:
- "Creating CloudFormation stack..."
- Many "CREATE_IN_PROGRESS" messages
- Finally: "Successfully created/updated stack"

**Save the API URL** from the output:
```
Outputs
-------
Key                 ApiUrl
Value               https://xxxxxxxxxx.execute-api.ap-south-1.amazonaws.com/prod
```

---

## Step 8: Seed Test Data

```powershell
python seed_data.py
```

Should show:
```
Seeded: AMB-001
Seeded: AMB-002
...
Done. Ambulances table seeded.
```

---

## Step 9: Test the API

Replace `YOUR_API_URL` with the URL from Step 7.

### Test Emergency Request (PowerShell):

```powershell
$body = @{
    latitude = 19.0760
    longitude = 72.8777
} | ConvertTo-Json

Invoke-RestMethod -Uri "https://YOUR_API_URL/prod/request-emergency" -Method Post -Body $body -ContentType "application/json"
```

**Note**: Using Mumbai coordinates (19.0760, 72.8777) for testing.

### Test Nearest Ambulance:

```powershell
Invoke-RestMethod -Uri "https://YOUR_API_URL/prod/nearest-ambulance?lat=19.0760&lng=72.8777"
```

### Test Tracking:

Replace `REQ-xxx` with actual request_id from previous test:

```powershell
Invoke-RestMethod -Uri "https://YOUR_API_URL/prod/track/REQ-xxx"
```

---

## Troubleshooting

### If deployment fails again:

1. Check the error:
```powershell
aws cloudformation describe-stack-events --stack-name aws-sam-cli-managed-default --region ap-south-1 --query "StackEvents[?ResourceStatus=='CREATE_FAILED'].[LogicalResourceId,ResourceStatusReason]" --output table
```

2. Common issues:

**Issue: S3 bucket creation failed**
```powershell
# Get your account ID
$accountId = (aws sts get-caller-identity --query Account --output text)

# Create bucket manually
aws s3 mb s3://aws-sam-cli-managed-default-samclisourcebucket-$accountId --region ap-south-1
```

**Issue: IAM permissions denied**
- Go to AWS Console → IAM → Users → your user
- Verify all required policies are attached (see BEGINNER_SETUP_GUIDE.md Part 3)

**Issue: Location Service not available in region**
- AWS Location Service is available in ap-south-1 ✅
- If you see an error, check your IAM user has `AmazonLocationFullAccess` policy

---

## Update Ambulance Coordinates for Mumbai

After seeding, you can update ambulance locations to Mumbai coordinates:

```powershell
$body = @{
    ambulance_id = "AMB-001"
    latitude = 19.0760
    longitude = 72.8777
} | ConvertTo-Json

Invoke-RestMethod -Uri "https://YOUR_API_URL/prod/update-location" -Method Post -Body $body -ContentType "application/json"
```

---

## View Resources in AWS Console

1. Go to: https://ap-south-1.console.aws.amazon.com
2. Check:
   - **Lambda**: 4 functions
   - **DynamoDB**: 2 tables (Ambulances, Requests)
   - **API Gateway**: EmergencyResponseAPI
   - **CloudFormation**: emergency-response-system stack
   - **Location Service**: EmergencyRouteCalc

---

## Clean Up (When Done)

```powershell
sam delete --stack-name emergency-response-system --region ap-south-1
```

Type `y` to confirm deletion.
