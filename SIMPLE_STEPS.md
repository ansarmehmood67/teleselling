# Simple Step-by-Step Guide

## What You've Done ✅
1. ✅ Database tables created
2. ✅ Config.php file updated with your details
3. ✅ Files uploaded to SiteGround

## What To Do Next (3 Simple Steps)

### STEP 1: Create Logs Folder (2 minutes)

1. **Log into SiteGround cPanel**
2. **Click "File Manager"**
3. **Go to:** `public_html` → `api` folder
4. **Create new folder** called: `logs`
5. **Right-click on `logs` folder** → **Change Permissions** → Set to **755**
6. **Click "Change Permissions"**

✅ Done! Move to Step 2.

---

### STEP 2: Test If Everything Works (5 minutes)

**Option A: Quick Browser Test (Easiest)**

1. **Open your browser**
2. **Go to this URL:**
   ```
   https://spuntabot.salesondemand.it/api/test-endpoint.php
   ```
3. **You should see a page with test results**
4. **Look for:** All tests should say "PASS" ✅

**If you see errors:**
- Write down what the error says
- We'll fix it together

**Option B: Test the Form (More Complete)**

1. **Go to your website:** `https://spuntabot.salesondemand.it`
2. **Fill out the funnel form** (all 5 steps)
3. **Submit it**
4. **Check:**
   - ✅ Does it say "Submitting..."?
   - ✅ Does it go to "Thank You" page?
   - ✅ Or does it show an error?

**If it shows an error:**
- Write down the error message
- We'll fix it

---

### STEP 3: Check If Emails Work (2 minutes)

1. **Check your email:** `ytaura09@gmail.com`
2. **Look for email** with subject: "New Funnel Submission"
3. **Check spam folder** if not in inbox

**If no email received:**
- Don't worry, we'll fix this
- The form still saves to database (that's the important part)

---

## Common Problems & Quick Fixes

### Problem: "Cannot connect to database"
**Fix:** Check `config.php` - make sure database name, user, and password are correct

### Problem: "Logs folder not writable"
**Fix:** Go to File Manager → Right-click `logs` folder → Change Permissions → 755

### Problem: "Emails not sending"
**Fix:** This is OK for now. Submissions are still saved in database. We can fix email later.

### Problem: "Form shows error when submitting"
**Fix:** Check browser console (F12) → Console tab → Look for error message → Tell me what it says

---

## What Success Looks Like ✅

When everything works:
1. ✅ You can submit the form
2. ✅ Form goes to "Thank You" page
3. ✅ Data appears in database (check phpMyAdmin → funnel_submissions table)
4. ✅ You receive email (or at least it tries to send)

---

## Need Help?

**Tell me:**
1. What step are you on?
2. What error message do you see? (copy/paste it)
3. What happens when you try to submit?

I'll help you fix it! 😊

