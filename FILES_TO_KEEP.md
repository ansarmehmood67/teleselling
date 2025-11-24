# Files to Keep vs Remove

## ✅ KEEP These Files (Required):

**In `public_html/api/` folder:**

1. **`submit-funnel-simple.php`** ✅ (NEW - email only version)
2. **`config.php`** ✅ (email settings)
3. **`email-templates.php`** ✅ (email formatting)
4. **`.htaccess`** ✅ (security)

**That's it! Only 4 files needed.**

---

## ❌ REMOVE These Files (Not Needed):

**You can delete these from `public_html/api/`:**

1. ❌ `submit-funnel.php` (old version with database)
2. ❌ `logger.php` (database logging)
3. ❌ `rate-limiter.php` (database logging)
4. ❌ `spam-detector.php` (not needed - simple version has basic check)
5. ❌ `email-sender.php` (functionality is in simple version)
6. ❌ `test-endpoint.php` (uses database)
7. ❌ `test-db.php` (uses database)
8. ❌ `retry-failed-emails.php` (uses database)

**Also remove:**
- ❌ `logs/` folder (not needed without database)

---

## Final File Structure:

```
public_html/
├── api/
│   ├── submit-funnel-simple.php  ✅
│   ├── config.php                ✅
│   ├── email-templates.php      ✅
│   └── .htaccess                ✅
├── index.html
└── assets/
```

**Clean and simple!** 🎉

---

## How to Remove Files:

**In SiteGround File Manager:**
1. Go to `public_html/api/` folder
2. Select files you want to delete
3. Click "Delete" button
4. Confirm deletion

**Or just leave them** - they won't hurt anything, but removing them keeps things clean.

---

## Summary:

**Keep:** 4 files
**Remove:** 8 files (optional)

**Your choice!** The old files won't cause problems, but removing them keeps things cleaner.

