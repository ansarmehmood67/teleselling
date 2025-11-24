# Funnel Email Integration - Setup Instructions

## Overview
This guide will help you set up the email integration for the funnel submission system on SiteGround hosting.

## Prerequisites
- SiteGround shared hosting account
- Access to cPanel
- MySQL database created
- Domain configured

## Step-by-Step Setup

### 1. Database Setup

1. Log into SiteGround cPanel
2. Navigate to **phpMyAdmin** (under Databases section)
3. Select your database
4. Click **Import** tab
5. Choose `api/database.sql` file
6. Click **Go** to import all tables

**Verify tables created:**
- `funnel_submissions`
- `email_logs`
- `error_logs`
- `rate_limit_logs`
- `spam_attempts`

### 2. Configure API Files

1. Open `api/config.php` in a text editor
2. Update database credentials:
   ```php
   define('DB_HOST', 'localhost');
   define('DB_NAME', 'your_database_name');
   define('DB_USER', 'your_database_user');
   define('DB_PASS', 'your_database_password');
   ```

3. Update email settings:
   ```php
   define('ADMIN_EMAIL', 'admin@yourdomain.com');
   define('FROM_EMAIL', 'noreply@yourdomain.com');
   ```

4. Update allowed origins:
   ```php
   define('ALLOWED_ORIGINS', [
       'https://yourdomain.com',
       'https://www.yourdomain.com'
   ]);
   ```

### 3. Upload Files to SiteGround

**Option A: Via File Manager**
1. Log into cPanel
2. Open **File Manager**
3. Navigate to `public_html` (or your domain's root directory)
4. Create `api` folder if it doesn't exist
5. Upload all files from `api/` directory:
   - `submit-funnel.php`
   - `config.php`
   - `logger.php`
   - `rate-limiter.php`
   - `spam-detector.php`
   - `email-sender.php`
   - `email-templates.php`
   - `.htaccess`
   - `database.sql` (optional, already imported)

**Option B: Via FTP/SFTP**
1. Connect to your SiteGround server via FTP
2. Navigate to `public_html/api/` directory
3. Upload all PHP files

### 4. Create Logs Directory

1. In File Manager, navigate to `public_html/api/`
2. Create new folder named `logs`
3. Set permissions to **755** (right-click → Change Permissions)

### 5. Set File Permissions

Set permissions for PHP files:
- PHP files: **644**
- `.htaccess`: **644**
- `logs/` directory: **755**

### 6. Frontend Configuration

Update your React app to use the API endpoint:

**Option A: Environment Variable (Recommended)**
1. Create `.env` file in project root (if not exists)
2. Add:
   ```
   VITE_API_ENDPOINT=https://yourdomain.com/api/submit-funnel.php
   ```
3. Restart dev server

**Option B: Direct Update**
1. Open `src/components/funnel/FunnelStep5Summary.tsx`
2. Find line with `API_ENDPOINT`
3. Update to:
   ```typescript
   const API_ENDPOINT = 'https://yourdomain.com/api/submit-funnel.php';
   ```

### 7. Test the Integration

1. **Test Form Submission:**
   - Fill out the funnel form
   - Submit it
   - Check if you see success message

2. **Verify Database:**
   - Go to phpMyAdmin
   - Check `funnel_submissions` table
   - Should see your test submission

3. **Verify Emails:**
   - Check admin email inbox
   - Check user email inbox (if emailCopy consent was checked)

4. **Test Spam Protection:**
   - Try submitting 4+ times quickly (should be rate limited)
   - Check `rate_limit_logs` table

### 8. Optional: Setup Email Retry Cron Job

If you want automatic retry of failed emails:

1. In cPanel, go to **Cron Jobs**
2. Add new cron job:
   - **Minute:** `*/15` (every 15 minutes)
   - **Command:** `/usr/bin/php /home/username/public_html/api/retry-failed-emails.php`
   - Replace `username` with your SiteGround username

## Troubleshooting

### Emails Not Sending

**Check:**
1. `FROM_EMAIL` must be from your domain (SiteGround requirement)
2. Check `email_logs` table for error messages
3. Check `logs/errors.log` file
4. Verify email settings in SiteGround cPanel

**Solution:**
- Use SiteGround's SMTP settings if PHP mail() doesn't work
- Update `config.php` with SMTP settings:
  ```php
  define('USE_SMTP', true);
  define('SMTP_HOST', 'smtp.yourdomain.com');
  define('SMTP_USER', 'smtp@yourdomain.com');
  define('SMTP_PASS', 'your_smtp_password');
  ```

### Database Connection Errors

**Check:**
1. Database credentials in `config.php`
2. Database exists in phpMyAdmin
3. User has proper permissions

**Solution:**
- Verify credentials match cPanel MySQL settings
- Ensure database user has SELECT, INSERT, UPDATE permissions

### CORS Errors

**Check:**
1. Frontend domain matches `ALLOWED_ORIGINS` in config.php
2. `.htaccess` file is uploaded correctly

**Solution:**
- Add your frontend domain to `ALLOWED_ORIGINS` array
- Ensure `.htaccess` file is in `api/` directory

### Rate Limiting Too Strict

**Solution:**
- Adjust in `config.php`:
  ```php
  define('RATE_LIMIT_SUBMISSIONS', 5); // Increase from 3 to 5
  ```

## Security Checklist

- [ ] `config.php` has correct database credentials
- [ ] `config.php` has correct email settings
- [ ] `ALLOWED_ORIGINS` includes only your domains
- [ ] `.htaccess` file is uploaded and working
- [ ] `logs/` directory has write permissions
- [ ] File permissions are set correctly (644 for files, 755 for directories)
- [ ] Never commit `config.php` with real credentials to git

## Files Checklist

Ensure these files are uploaded to `public_html/api/`:
- [x] `submit-funnel.php`
- [x] `config.php` (updated with your settings)
- [x] `logger.php`
- [x] `rate-limiter.php`
- [x] `spam-detector.php`
- [x] `email-sender.php`
- [x] `email-templates.php`
- [x] `.htaccess`
- [x] `logs/` directory (with write permissions)

## Support

If you encounter issues:
1. Check `error_logs` table in database
2. Check `logs/errors.log` file
3. Check SiteGround error logs in cPanel
4. Review all configuration settings

## Next Steps

After setup is complete:
1. Test with real submissions
2. Monitor `email_logs` table for email delivery
3. Check `spam_attempts` table for blocked spam
4. Set up cron job for email retries (optional)
5. Regularly backup database

