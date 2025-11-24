# Fix Database Error - Step by Step

## Step 1: Check What Error You're Getting

**Tell me the EXACT error message:**
- What does it say?
- Copy and paste the error message here

**OR check browser console:**
1. Press **F12** on your keyboard
2. Click **"Console"** tab
3. Look for red error messages
4. Copy and paste them here

---

## Step 2: Test API Directly

**Open this URL in your browser:**
```
https://spuntabot.salesondemand.it/api/test-endpoint.php
```

**Tell me what you see:**
- Does it show test results?
- Does it say "database connection failed"?
- What does it say?

---

## Step 3: Check Database Connection

**Most common issues:**

### Issue 1: Wrong Database Credentials

**Check `config.php` file:**
- Go to SiteGround File Manager
- Open: `public_html/api/config.php`
- Check these lines:

```php
define('DB_HOST', 'localhost');
define('DB_NAME', 'dba5delt1jgfc');  // Is this correct?
define('DB_USER', 'u3i9foy0gxrj1');  // Is this correct?
define('DB_PASS', '3g@1hsJ1G25y');  // Is this correct?
```

**Verify in SiteGround:**
1. Go to cPanel
2. Click **"MySQL Databases"**
3. Check:
   - Database name matches `DB_NAME`
   - Database user matches `DB_USER`
   - Password matches `DB_PASS`

### Issue 2: Database User Not Assigned

**In SiteGround cPanel:**
1. Go to **"MySQL Databases"**
2. Scroll down to **"Add User To Database"**
3. Make sure user `u3i9foy0gxrj1` is assigned to database `dba5delt1jgfc`
4. User should have **ALL PRIVILEGES**

### Issue 3: Database Host Wrong

**Try changing in `config.php`:**
- Sometimes it's not `localhost`
- Try: `127.0.0.1`
- Or check SiteGround cPanel for correct hostname

---

## Step 4: Check Error Logs

**In SiteGround File Manager:**
1. Go to: `public_html/api/logs/`
2. Open `errors.log` file (if it exists)
3. **Tell me what errors you see**

**OR check database:**
1. Go to phpMyAdmin
2. Select database `dba5delt1jgfc`
3. Click `error_logs` table
4. **Tell me what errors you see**

---

## Quick Fixes to Try:

### Fix 1: Verify Database Exists

1. Go to phpMyAdmin
2. Check if database `dba5delt1jgfc` exists
3. Check if tables exist (funnel_submissions, email_logs, etc.)

### Fix 2: Test Database Connection Manually

**Create a test file: `public_html/api/test-db.php`**

```php
<?php
$host = 'localhost';
$db = 'dba5delt1jgfc';
$user = 'u3i9foy0gxrj1';
$pass = '3g@1hsJ1G25y';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$db;charset=utf8mb4", $user, $pass);
    echo "SUCCESS: Database connected!";
} catch (PDOException $e) {
    echo "ERROR: " . $e->getMessage();
}
?>
```

**Upload this file and open:**
```
https://spuntabot.salesondemand.it/api/test-db.php
```

**Tell me what it says!**

---

## Most Likely Issues:

1. **Database user not assigned to database** (most common)
2. **Wrong password** in config.php
3. **Database host is not 'localhost'** (check SiteGround cPanel)

---

## What To Do Right Now:

1. **Open:** `https://spuntabot.salesondemand.it/api/test-endpoint.php`
2. **Tell me what it says**
3. **Check:** SiteGround cPanel → MySQL Databases → Is user assigned to database?
4. **Tell me:** What you find

I'll help you fix it! 🔧

