# Simple Email-Only Setup (No Database)

## What This Does:
- ✅ Receives form submission
- ✅ Sends email to admin (ytaura09@gmail.com)
- ✅ Sends confirmation email to user (if they checked "emailCopy")
- ❌ No database storage (simpler!)

---

## Setup Steps:

### STEP 1: Upload New File

**Upload this file to SiteGround:**
- File: `api/submit-funnel-simple.php`
- Upload to: `public_html/api/` folder

**That's it!** No database needed.

---

### STEP 2: Update Frontend

**The frontend is already updated!** It now points to:
```
https://spuntabot.salesondemand.it/api/submit-funnel-simple.php
```

**If you need to rebuild:**
```bash
npm run build
```

Then upload `dist` folder again.

---

### STEP 3: Test

1. **Go to your website**
2. **Fill out the form**
3. **Submit it**
4. **Check:**
   - ✅ Admin email: `ytaura09@gmail.com` (should receive email)
   - ✅ User email: (if they checked "emailCopy" consent)

---

## What Emails Look Like:

### Admin Email:
- **Subject:** "New Funnel Submission - [Industry]"
- **Contains:** All user selections, contact details, everything

### User Email:
- **Subject:** "Thank You for Your Submission"
- **Contains:** Confirmation message and summary

---

## Configuration:

**Only need to check `config.php`:**
- ✅ `ADMIN_EMAIL` = `ytaura09@gmail.com` ✅
- ✅ `FROM_EMAIL` = `leads@salesondemand.it` ✅
- ✅ `USE_SMTP` = `true` ✅
- ✅ SMTP settings are correct ✅

**Everything is already configured!**

---

## Testing:

**Test the form:**
1. Submit a test submission
2. Check admin email inbox
3. Check spam folder if not in inbox

**If emails don't send:**
- Check `config.php` SMTP settings
- Try setting `USE_SMTP = false` to use PHP mail() instead

---

## That's It!

**Much simpler:**
- ✅ No database needed
- ✅ Just sends emails
- ✅ Works immediately

**Upload `submit-funnel-simple.php` and test!** 🚀

