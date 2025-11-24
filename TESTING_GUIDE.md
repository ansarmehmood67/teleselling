# Testing Guide - Before Going Live

## ✅ What You've Completed

1. ✅ Database tables created
2. ✅ Config.php configured with your credentials
3. ✅ Files uploaded to SiteGround

## 🧪 Step-by-Step Testing

### Step 1: Verify Files Are Uploaded

**Check in SiteGround File Manager:**
- Navigate to `public_html/api/` (or your domain root)
- Verify these files exist:
  - ✅ `submit-funnel.php`
  - ✅ `config.php` (with your settings)
  - ✅ `logger.php`
  - ✅ `rate-limiter.php`
  - ✅ `spam-detector.php`
  - ✅ `email-sender.php`
  - ✅ `email-templates.php`
  - ✅ `.htaccess`
- ✅ Create `logs/` folder if it doesn't exist
- ✅ Set `logs/` folder permissions to **755** (writable)

### Step 2: Test API Endpoint Directly

**Option A: Using Browser Console (Quick Test)**

1. Open your browser's Developer Tools (F12)
2. Go to Console tab
3. Run this test command:

```javascript
fetch('https://spuntabot.salesondemand.it/api/submit-funnel.php', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    industry: 'test',
    industry_note: null,
    goals: ['test goal'],
    features: { essentials: ['test'], other: '' },
    integrations: { preset: '', selected: [] },
    full_name: 'Test User',
    email: 'test@example.com',
    company: 'Test Company',
    website: null,
    whatsapp: null,
    preferred_time: null,
    notes: null,
    consents: { contactAgreed: true, emailCopy: false, nda: false },
    website_url: '',
    timestamp: new Date().toISOString()
  })
})
.then(r => r.json())
.then(console.log)
.catch(console.error);
```

**Expected Result:**
- ✅ Should return `{success: true, message: "Submission received successfully", ...}`
- ❌ If error: Check error message and troubleshoot

**Option B: Using Postman or curl**

```bash
curl -X POST https://spuntabot.salesondemand.it/api/submit-funnel.php \
  -H "Content-Type: application/json" \
  -d '{
    "industry": "test",
    "goals": ["test"],
    "features": {"essentials": ["test"], "other": ""},
    "integrations": {"preset": "", "selected": []},
    "full_name": "Test User",
    "email": "test@example.com",
    "consents": {"contactAgreed": true, "emailCopy": false, "nda": false},
    "website_url": ""
  }'
```

### Step 3: Verify Database Storage

1. **Go to phpMyAdmin** in SiteGround cPanel
2. **Select your database** (`dba5delt1jgfc`)
3. **Check `funnel_submissions` table:**
   - Click on table
   - Click "Browse" tab
   - Should see your test submission
   - Verify all fields are saved correctly

4. **Check `email_logs` table:**
   - Should see entries for admin email attempt
   - Check `status` column (should be 'sent' or 'failed')
   - If 'failed', check `error_message` column

### Step 4: Test Email Sending

**Check Email Inboxes:**

1. **Admin Email** (`ytaura09@gmail.com`):
   - Should receive email with subject: "New Funnel Submission - test"
   - Check spam folder if not in inbox
   - Verify email contains all submission details

2. **User Email** (if `emailCopy` consent was checked):
   - Should receive confirmation email
   - Subject: "Thank You for Your Submission"

**If Emails Not Received:**

1. Check `email_logs` table for error messages
2. Check `logs/errors.log` file
3. Verify SMTP settings in `config.php`:
   - SMTP_HOST: `mail.salesondemand.it`
   - SMTP_PORT: `465`
   - SMTP_USER: `leads@salesondemand.it`
   - SMTP_PASS: Correct password
   - SMTP_SECURE: `ssl`

### Step 5: Test Frontend Integration

**Before Testing:**
1. Make sure frontend API endpoint is updated:
   - Check `src/components/funnel/FunnelStep5Summary.tsx`
   - Line 21 should have: `https://spuntabot.salesondemand.it/api/submit-funnel.php`

2. Build your frontend:
   ```bash
   npm run build
   ```

3. Upload built files to SiteGround (or deploy via your method)

**Test the Full Flow:**

1. **Open your website** (spuntabot.salesondemand.it)
2. **Go through the funnel:**
   - Step 1: Select an industry
   - Step 2: Select goals
   - Step 3: Select features
   - Step 4: Select integrations
   - Step 5: Fill contact form
3. **Submit the form**
4. **Check for:**
   - ✅ Loading state shows "Submitting..."
   - ✅ Success message or redirect to thank you page
   - ✅ No error messages

**If Errors Occur:**

1. **Check browser console** (F12 → Console):
   - Look for error messages
   - Check network tab for API call
   - Verify API endpoint URL is correct

2. **Check API response:**
   - Network tab → Find `submit-funnel.php` request
   - Check Response tab for error details

### Step 6: Test Spam Protection

**Test Rate Limiting:**

1. Submit the form **4 times quickly** (within 1 hour)
2. **4th submission should fail** with rate limit error
3. Check `rate_limit_logs` table for entries

**Test Honeypot:**

1. Try submitting with honeypot field filled (requires modifying form)
2. Should be rejected as spam
3. Check `spam_attempts` table

### Step 7: Check Error Logs

**Check Database Logs:**

1. **`error_logs` table:**
   - Should be empty if everything works
   - If errors exist, review them

2. **`email_logs` table:**
   - Check for any failed emails
   - Review error messages

**Check File Logs:**

1. **File Manager** → Navigate to `api/logs/`
2. **Open `errors.log`** (if exists)
3. Review any error messages

## 🚨 Troubleshooting Common Issues

### Issue: "Database connection failed"

**Solution:**
- Verify database credentials in `config.php`
- Check database exists in phpMyAdmin
- Verify database user has proper permissions

### Issue: "Emails not sending"

**Solution:**
1. Check SMTP settings in `config.php`
2. Verify `leads@salesondemand.it` mailbox exists and password is correct
3. Check `email_logs` table for error messages
4. Try using PHP mail() instead (set `USE_SMTP = false`)

### Issue: "CORS error" or "Network error"

**Solution:**
1. Verify `ALLOWED_ORIGINS` in `config.php` includes your domain
2. Check `.htaccess` file is uploaded correctly
3. Verify API endpoint URL is correct

### Issue: "Rate limit error" (when shouldn't be)

**Solution:**
- Clear `rate_limit_logs` table in database
- Or increase `RATE_LIMIT_SUBMISSIONS` in config.php

## ✅ Pre-Launch Checklist

Before going fully live, verify:

- [ ] Database connection works
- [ ] Test submission saves to database
- [ ] Admin email received successfully
- [ ] User email received (if consent given)
- [ ] Frontend form submission works
- [ ] Error handling works (try invalid data)
- [ ] Rate limiting works
- [ ] No errors in `error_logs` table
- [ ] No errors in `logs/errors.log` file
- [ ] All files uploaded correctly
- [ ] File permissions set correctly
- [ ] API endpoint URL is correct in frontend

## 🚀 Going Live

Once all tests pass:

1. **Double-check `config.php`:**
   - `DEBUG_MODE` is set to `false`
   - All credentials are correct
   - `ALLOWED_ORIGINS` includes your live domain

2. **Monitor after launch:**
   - Check `funnel_submissions` table regularly
   - Monitor `email_logs` for delivery issues
   - Check `error_logs` for any problems
   - Review `spam_attempts` for blocked spam

3. **Set up email retry cron job** (optional):
   - In cPanel → Cron Jobs
   - Add: `*/15 * * * * /usr/bin/php /home/username/public_html/api/retry-failed-emails.php`
   - Replace `username` with your SiteGround username

## 📞 Need Help?

If you encounter issues:
1. Check `error_logs` table
2. Check `logs/errors.log` file
3. Review error messages in browser console
4. Verify all configuration settings

Good luck! 🎉

