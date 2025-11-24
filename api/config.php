<?php
/**
 * Configuration file for Funnel Submissions API
 * LIVE: spuntabot.salesondemand.it
 * Email-only version (no database)
 * Keep this file out of version control.
 */

/* ===================== Email / Branding ===================== */
// Admin emails - both will receive notifications
define('ADMIN_EMAILS', [
    'ytaura09@gmail.com',
    'your-second-email@example.com'  // UPDATE THIS with second admin email
]);
define('ADMIN_NAME',  'Sales On Demand Team');
define('FROM_EMAIL',  'leads@salesondemand.it');   // must be a real mailbox
define('FROM_NAME',   'SpuntaBot Funnel');

/* ===================== SMTP (recommended) ===================== */
define('USE_SMTP', true);
define('SMTP_HOST', 'mail.salesondemand.it');
define('SMTP_PORT', 465);                           // 465=SSL, 587=TLS
define('SMTP_USER', 'leads@salesondemand.it');
define('SMTP_PASS', '1&@@173(36#&');               // mailbox password you created
define('SMTP_SECURE', 'ssl');                       // 'ssl' for 465, 'tls' for 587

/* ===================== Security (CORS) ===================== */
define('ALLOWED_ORIGINS', [
  'https://spuntabot.salesondemand.it',
  'https://salesondemand.it',
  'https://www.salesondemand.it'
]);

/* ===================== App Settings ===================== */
define('TIMEZONE', 'Europe/Rome');  // adjust if you prefer
date_default_timezone_set(TIMEZONE);

/* ===================== Debug ===================== */
define('DEBUG_MODE', false);
if (DEBUG_MODE) {
  error_reporting(E_ALL);
  ini_set('display_errors', 1);
} else {
  error_reporting(0);
  ini_set('display_errors', 0);
}
