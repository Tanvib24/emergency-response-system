# Fix: S3 Permission Denied Error

## Problem
Your IAM user `emergency-admin` cannot create S3 buckets. SAM needs this to store deployment artifacts.

## Solution: Add S3 Policy to IAM User

### Option 1: Using AWS Console (Easiest)

#### Step 1: Sign in to AWS Console
1. Go to: https://console.aws.amazon.com
2. Sign in as **root user** (the email you used to create the account)

#### Step 2: Open IAM
1. In the search bar at top, type: **IAM**
2. Click **IAM** service

#### Step 3: Find Your User
1. Click **"Users"** in the left sidebar
2. Click on **"emergency-admin"**

#### Step 4: Add S3 Policy
1. Click the **"Permissions"** tab
2. Click **"Add permissions"** button (blue button)
3. Select **"Attach policies directly"**
4. In the search box, type: **S3**
5. Check the box next to: **AmazonS3FullAccess**
6. Click **"Next"**
7. Click **"Add permissions"**

#### Step 5: Verify
You should now see **AmazonS3FullAccess** in the list of policies.

---

### Option 2: Using AWS CLI (Faster)

Run this in PowerShell:

```powershell
# Add S3 full access policy to your user
aws iam attach-user-policy --user-name emergency-admin --policy-arn arn:aws:iam::aws:policy/AmazonS3FullAccess --region ap-south-1
```

Verify it was added:
```powershell
aws iam list-attached-user-policies --user-name emergency-admin --region ap-south-1
```

Should show `AmazonS3FullAccess` in the list.

---

## After Adding S3 Permissions

### Step 1: Clean Up Failed Stack
```powershell
aws cloudformation delete-stack --stack-name aws-sam-cli-managed-default --region ap-south-1
```

Wait 2 minutes.

### Step 2: Verify Stack is Deleted
```powershell
aws cloudformation describe-stacks --stack-name aws-sam-cli-managed-default --region ap-south-1
```

Should say: "Stack does not exist" (that's good!)

### Step 3: Try Deployment Again
```powershell
cd C:\Users\Tanvibandebuche\Downloads\Healthcare_project\emergency-response-system\infrastructure

sam deploy --guided --region ap-south-1
```

Answer the questions:
- Stack name: `emergency-response-system`
- Region: press Enter
- All other questions: `y` or press Enter

---

## Complete List of Required IAM Policies

Your `emergency-admin` user should have these policies:

✅ AWSLambda_FullAccess  
✅ AmazonDynamoDBFullAccess  
✅ AmazonAPIGatewayAdministrator  
✅ AWSCloudFormationFullAccess  
✅ AmazonLocationFullAccess  
✅ IAMFullAccess  
❌ **AmazonS3FullAccess** ← **MISSING - ADD THIS NOW**

---

## Why S3 is Needed

SAM needs to:
1. Create an S3 bucket to store Lambda deployment packages
2. Upload your Lambda code (zipped) to that bucket
3. CloudFormation then deploys from that bucket

Without S3 access, SAM cannot package and deploy your code.

---

## Alternative: Create Bucket Manually (If Policy Attachment Fails)

If you can't attach the policy for some reason, create the bucket manually:

```powershell
# Get your AWS account ID
$accountId = (aws sts get-caller-identity --query Account --output text)

# Create the bucket (as root user in console, or with a user that has S3 access)
aws s3 mb s3://aws-sam-cli-managed-default-samclisourcebucket-ptnuvcxcmwue --region ap-south-1
```

But you'll still need S3 write permissions to upload files to it, so adding the policy is the proper fix.
