# Fix: SAM Command Not Found

## Problem
SAM CLI installed successfully, but Windows can't find the `sam` command because the Scripts folder isn't in your PATH.

## Solution: Add Python Scripts to PATH

### Method 1: Temporary Fix (Quick Test)

**Close your current PowerShell window and open a NEW one**, then run:

```powershell
$env:Path += ";C:\Users\Tanvibandebuche\AppData\Local\Packages\PythonSoftwareFoundation.Python.3.9_qbz5n2kfra8p0\LocalCache\local-packages\Python39\Scripts"
```

Now test:
```powershell
sam --version
```

**Note**: This only works for the current PowerShell session. When you close it, you'll need to run the command again.

---

### Method 2: Permanent Fix (Recommended)

#### Step 1: Copy the Scripts Path
Copy this path:
```
C:\Users\Tanvibandebuche\AppData\Local\Packages\PythonSoftwareFoundation.Python.3.9_qbz5n2kfra8p0\LocalCache\local-packages\Python39\Scripts
```

#### Step 2: Open Environment Variables
1. Press `Windows Key` + `R`
2. Type: `sysdm.cpl` and press Enter
3. Click the **"Advanced"** tab
4. Click **"Environment Variables..."** button at the bottom

#### Step 3: Edit PATH
1. In the **"User variables"** section (top half), find and click **"Path"**
2. Click **"Edit..."**
3. Click **"New"**
4. Paste the path you copied in Step 1
5. Click **"OK"**
6. Click **"OK"** again
7. Click **"OK"** one more time to close all windows

#### Step 4: Restart PowerShell
1. **Close all PowerShell/Command Prompt windows**
2. Open a **NEW** PowerShell window
3. Test:
```powershell
sam --version
```

Should show: `SAM CLI, version 1.155.2`

---

### Method 3: Reinstall Python with PATH (Alternative)

If the above doesn't work, reinstall Python properly:

1. Go to: https://www.python.org/downloads/
2. Download Python 3.12.x (latest version)
3. Run installer
4. **IMPORTANT**: Check **"Add Python to PATH"** ✅
5. Click "Install Now"
6. After installation, open NEW PowerShell and run:
```powershell
pip install aws-sam-cli
```

---

## Verify Everything Works

After fixing PATH, run these commands:

```powershell
# Check Python
python --version

# Check pip
pip --version

# Check AWS CLI
aws --version

# Check SAM CLI
sam --version
```

All should work without errors.

---

## About the urllib3 Warning

You saw this error:
```
selenium 4.36.0 requires urllib3[socks]<3.0,>=2.5.0, but you have urllib3 1.26.20 which is incompatible.
```

**This is safe to ignore** — it's a conflict with Selenium (which you're not using for this project). SAM CLI needs an older urllib3 version, and that's fine.

If you want to fix it (optional):
```powershell
pip uninstall selenium
```

---

## Next Steps

Once `sam --version` works, continue with deployment:

```powershell
# Navigate to project
cd C:\Users\Tanvibandebuche\Downloads\Healthcare_project\emergency-response-system\infrastructure

# Build
sam build

# Deploy
sam deploy --guided
```
