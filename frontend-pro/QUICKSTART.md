# Quick Start - Professional UI

## Run the NEW Professional Frontend

```powershell
# Navigate to the PRO version
cd C:\Users\Tanvibandebuche\Downloads\Healthcare_project\emergency-response-system\frontend-pro

# Install dependencies
npm install

# Start dev server
npm run dev
```

Opens at **http://localhost:3000**

---

## What You'll See

### Clean, Dark, Professional UI
- ✅ No dependency errors
- ✅ No icon issues  
- ✅ Production-grade design
- ✅ Works immediately

---

## If You Get Errors

The professional version uses **inline SVG icons** (no lucide-react), so it should work perfectly.

If you still see issues, the **simple HTML version** is the most reliable:

```powershell
cd ../frontend
python -m http.server 8000
```

Open http://localhost:8000

---

## Folder Structure

```
emergency-response-system/
├── frontend/          ← Simple HTML (works 100%)
├── frontend-react/    ← OLD React (has icon issues)
└── frontend-pro/      ← NEW Professional UI (use this!)
```

Use `frontend-pro` for the best experience!
