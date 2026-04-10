# Troubleshooting Deployment Failure

## Issue: Stack Creation Failed with ROLLBACK_COMPLETE

This means AWS tried to create resources but encountered an error and rolled back.

---

## Step 1: Add AWS CLI to PATH (First!)

Run this in your PowerShell:

```powershell
# Add both AWS CLI and SAM to PATH
$env:Path += ";C:\Program Files\Amazon\AWSCLIV2"
$env:Path += ";C:\Users\Tanvibandebuche\AppData\Local\Packages\PythonSoftwareFoundation.Python.3.9_qbz5n2kfra8p0\LocalCache\local-packages\Python39\Scripts"
```

Verify:
```powershell
aws --version
sam --version
```

---

## Step 2: Check What Failed

```powershell
aws cloudformation describe-stack-events --stack-name aws-sam-cli-managed-default --query "StackEvents[?ResourceStatus=='CREATE_FAILED'].[LogicalResourceId,ResourceStatusReason]" --output table
```

---

## Common Causes & Fixes

### Cause 1: AWS Credentials Not Configured
**Check:**
```powershell
aws sts get-caller-identity
```

**If it fails, reconfigure:**
```powershell
aws configure
```
Enter your Access Key ID and Secret Access Key.

---

### Cause 2: Region Not Supported
**Check your region:**
```powershell
aws configure get region
```

**If it's not `us-east-1`, change it:**
```powershell
aws configure set region us-east-1
```

---

### Cause 3: IAM Permissions Missing
Your IAM user needs these policies:
- AWSLambda_FullAccess
- AmazonDynamoDBFullAccess
- AmazonAPIGatewayAdministrator
- AWSCloudFormationFullAccess
- AmazonLocationFullAccess
- IAMFullAccess

**Check in AWS Console:**
1. Go to IAM → Users → your username
2. Click "Permissions" tab
3. Verify all policies are attached

---

### Cause 4: S3 Bucket Creation Failed
SAM needs to create an S3 bucket for deployment artifacts.

**Manual fix:**
```powershell
# Get your AWS account ID
$accountId = (aws sts get-caller-identity --query Account --output text)

# Create bucket manually
aws s3 mb s3://aws-sam-cli-managed-default-samclisourcebucket-$accountId --region us-east-1
```

---

## Step 3: Clean Up Failed Stack

```powershell
# Delete the failed managed stack
aws cloudformation delete-stack --stack-name aws-sam-cli-managed-default

# Wait for deletion (takes 1-2 minutes)
aws cloudformation wait stack-delete-complete --stack-name aws-sam-cli-managed-default
```

---

## Step 4: Try Deployment Again

```powershell
# Make sure you're in the infrastructure folder
cd C:\Users\Tanvibandebuche\Downloads\Healthcare_project\emergency-response-system\infrastructure

# Deploy with explicit S3 bucket
sam deploy --guided --region us-east-1
```

During guided setup:
- Stack Name: `emergency-response-system`
- AWS Region: `us-east-1`
- Confirm changes: `y`
- Allow IAM role creation: `y`
- All function authorization questions: `y`
- Save config: `y`

---

## Step 5: If Still Failing - Check Specific Error

Run this to see the exact error:

```powershell
aws cloudformation describe-stack-events --stack-name aws-sam-cli-managed-default --max-items 20 --query "StackEvents[?ResourceStatus=='CREATE_FAILED']" --output json
```

Copy the error message and we can debug further.

---

## Alternative: Deploy Without SAM (Manual CloudFormation)

If SAM keeps failing, you can deploy directly:

```powershell
# Package the template
aws cloudformation package --template-file template.yaml --s3-bucket YOUR_BUCKET_NAME --output-template-file packaged.yaml

# Deploy
aws cloudformation deploy --template-file packaged.yaml --stack-name emergency-response-system --capabilities CAPABILITY_IAM
```

---

## Python 3.9 Deprecation Warning

You saw:
```
Boto3 will no longer support Python 3.9 starting April 29, 2026
```

**This is just a warning** — it will work fine until April 2026. After that, you should upgrade to Python 3.10+.

For now, ignore it and continue.

---

## Next Steps

1. Run Step 1 (add AWS CLI to PATH)
2. Run Step 2 (check what failed)
3. Share the error output so we can fix the specific issue
