# Upload These Files to SiteGround

## Files to Upload:

**Upload ALL files from this `api/` folder to:**
```
SiteGround → public_html → api/
```

### Required Files:

1. ✅ **`submit-funnel-simple.php`** - Main API endpoint
2. ✅ **`config.php`** - Email configuration (already updated with your settings)
3. ✅ **`email-templates.php`** - Email formatting
4. ✅ **`.htaccess`** - Security file

**That's it! Only 4 files.**

---

## After Uploading:

1. **Rebuild frontend:**
   ```bash
   npm run build
   ```

2. **Upload `dist` folder** to `public_html/`

3. **Test:**
   - Go to your website
   - Fill out the form
   - Submit it
   - Check email: `ytaura09@gmail.com`

---

## File Structure on SiteGround:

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

**Ready to upload!** 🚀

