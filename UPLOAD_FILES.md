# How to Upload Files to SiteGround

## Step-by-Step Upload Instructions

### STEP 1: Prepare Your Files

**You need to upload these files from the `api` folder:**

1. `submit-funnel.php`
2. `config.php` (the one you already updated)
3. `logger.php`
4. `rate-limiter.php`
5. `spam-detector.php`
6. `email-sender.php`
7. `email-templates.php`
8. `.htaccess`
9. `test-endpoint.php` (optional, but helpful for testing)

**Location:** These files are in your project folder: `omni-bot-solutions/api/`

---

### STEP 2: Log Into SiteGround

1. Go to: https://www.siteground.com
2. Click **"Login"** or **"Client Area"**
3. Enter your username and password
4. Click **"Login"**

---

### STEP 3: Open File Manager

1. After logging in, you'll see **"cPanel"** button - click it
2. Look for **"File Manager"** icon (usually has a folder icon)
3. Click **"File Manager"**

---

### STEP 4: Navigate to Your Website Folder

1. In File Manager, you'll see folders on the left
2. Find and click: **"public_html"** folder
3. **OR** if your website is in a subdomain, click: **"public_html"** → then your domain folder

**For your site (spuntabot.salesondemand.it), it's probably:**
- `public_html` → `spuntabot` folder
- **OR** just `public_html` if it's the main domain

---

### STEP 5: Create API Folder (If It Doesn't Exist)

1. Inside `public_html` (or your domain folder), look for folder called **"api"**
2. **If "api" folder exists:** Click it and go to Step 6
3. **If "api" folder does NOT exist:**
   - Click button **"+ Folder"** or **"Create Folder"** (usually at top)
   - Type name: **api** (all lowercase)
   - Click **"Create"** or **"OK"**
   - Click on the **"api"** folder you just created

---

### STEP 6: Upload Files

**Method A: Using File Manager Upload (Easiest)**

1. Make sure you're inside the **"api"** folder
2. Click **"Upload"** button (usually at top of page)
3. Click **"Select Files"** or drag and drop
4. Navigate to your computer: `omni-bot-solutions/api/` folder
5. **Select these files** (hold Ctrl to select multiple):
   - `submit-funnel.php`
   - `config.php`
   - `logger.php`
   - `rate-limiter.php`
   - `spam-detector.php`
   - `email-sender.php`
   - `email-templates.php`
   - `.htaccess`
   - `test-endpoint.php`
6. Click **"Open"** or **"Upload"**
7. Wait for upload to finish
8. **IMPORTANT:** Make sure `config.php` uploaded (the one with your settings!)

**Method B: Using FTP (If File Manager doesn't work)**

1. In cPanel, find **"FTP Accounts"** or **"FileZilla"**
2. Create FTP account or use existing one
3. Use FTP software (FileZilla, WinSCP, etc.)
4. Connect to your server
5. Navigate to `public_html/api/` folder
6. Upload all the files

---

### STEP 7: Create Logs Folder

1. Inside the **"api"** folder (where you just uploaded files)
2. Click **"+ Folder"** or **"Create Folder"**
3. Type name: **logs** (all lowercase)
4. Click **"Create"**
5. Right-click on **"logs"** folder
6. Click **"Change Permissions"**
7. Type: **755**
8. Click **"Change"**

---

### STEP 8: Verify Files Are Uploaded

**Check that these files are in `public_html/api/` folder:**

- ✅ `submit-funnel.php`
- ✅ `config.php`
- ✅ `logger.php`
- ✅ `rate-limiter.php`
- ✅ `spam-detector.php`
- ✅ `email-sender.php`
- ✅ `email-templates.php`
- ✅ `.htaccess`
- ✅ `logs/` folder (with 755 permissions)

---

## ✅ When Done Uploading:

**Tell me:**
1. "Files uploaded" ✅
2. "Logs folder created" ✅

**Then we'll test it!**

---

## 🆘 Need Help?

**If you're stuck:**
- Tell me which step you're on
- Tell me what you see on your screen
- Take a screenshot if possible

**I'll help you!** 😊

