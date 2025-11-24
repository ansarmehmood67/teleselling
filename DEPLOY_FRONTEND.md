# Deploy Frontend - Step by Step

## What You Need To Do:

### STEP 1: Build the Frontend

**On your computer:**

1. **Open terminal/command prompt**
2. **Go to your project folder:**
   ```bash
   cd omni-bot-solutions
   ```

3. **Install dependencies** (if not done):
   ```bash
   npm install
   ```

4. **Build the project:**
   ```bash
   npm run build
   ```

5. **Wait for it to finish** - you should see "Build completed" or similar message

**✅ When done, tell me: "Build done"**

---

### STEP 2: Find the Dist Folder

**After building, you'll have a `dist` folder:**

- Location: `omni-bot-solutions/dist/`
- This folder contains all the files you need to upload

**Files in dist folder:**
- `index.html`
- `assets/` folder (with CSS, JS files)
- Other files

---

### STEP 3: Upload Dist Folder Contents to SiteGround

**Option A: Upload via File Manager (Easiest)**

1. **Log into SiteGround cPanel**
2. **Open File Manager**
3. **Go to:** `public_html` folder
4. **Delete old files** (if any exist):
   - Select all files/folders
   - Click "Delete"
   - Confirm

5. **Upload dist folder contents:**
   - Click **"Upload"** button
   - Navigate to: `omni-bot-solutions/dist/` folder on your computer
   - **Select ALL files** from dist folder:
     - `index.html`
     - `assets/` folder (select entire folder)
     - Any other files/folders
   - Click **"Open"** or **"Upload"**
   - Wait for upload to finish

**Option B: Upload via FTP (Faster for many files)**

1. **Use FTP software** (FileZilla, WinSCP, etc.)
2. **Connect to SiteGround** (FTP credentials from cPanel)
3. **Navigate to:** `public_html/`
4. **Upload everything** from `dist/` folder to `public_html/`

---

### STEP 4: Verify Upload

**Check that these are in `public_html/`:**
- ✅ `index.html`
- ✅ `assets/` folder
- ✅ `api/` folder (with your PHP files)

---

### STEP 5: Test Everything

**Now test:**

1. **Test API first:**
   ```
   https://spuntabot.salesondemand.it/api/test-endpoint.php
   ```
   - Should show test results

2. **Test your website:**
   ```
   https://spuntabot.salesondemand.it
   ```
   - Should show your website
   - Try the funnel form
   - Submit it
   - Check if it works!

---

## Important Notes:

### API Endpoint Already Updated ✅
The frontend code already has the correct API endpoint:
```
https://spuntabot.salesondemand.it/api/submit-funnel.php
```

So after you upload the dist folder, it should work automatically!

---

### File Structure Should Be:

```
public_html/
├── index.html          (from dist/)
├── assets/             (from dist/)
├── api/                (PHP files you already uploaded)
│   ├── submit-funnel.php
│   ├── config.php
│   ├── logger.php
│   ├── ... (other PHP files)
│   └── logs/           (folder with 755 permissions)
```

---

## Quick Commands Summary:

```bash
# 1. Go to project folder
cd omni-bot-solutions

# 2. Build (if dependencies installed)
npm run build

# 3. Check dist folder was created
# Look for: omni-bot-solutions/dist/
```

---

## When Done:

**Tell me:**
1. "Build done" ✅
2. "Files uploaded to public_html" ✅
3. "Tested website" ✅

**Then we'll test together!** 🚀

