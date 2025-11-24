<?php
/**
 * Simplified API endpoint - Email only, no database
 * Just sends emails to admin and user
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit;
}

require_once __DIR__ . '/config.php';
require_once __DIR__ . '/email-templates.php';

// Get request data
$input = file_get_contents('php://input');
$data = json_decode($input, true);

if (json_last_error() !== JSON_ERROR_NONE) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Invalid JSON data']);
    exit;
}

// Validate required fields
$requiredFields = ['industry', 'goals', 'features', 'integrations', 'full_name', 'email', 'consents'];
foreach ($requiredFields as $field) {
    if (!isset($data[$field])) {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => "Missing required field: $field"]);
        exit;
    }
}

// Validate email format
if (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Invalid email format']);
    exit;
}

// Validate consents
if (!isset($data['consents']['contactAgreed']) || !$data['consents']['contactAgreed']) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Contact consent is required']);
    exit;
}

// Check honeypot field
if (!empty($data['website_url'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Invalid submission']);
    exit;
}

try {
    // Prepare submission data for email
    $submission = [
        'industry' => htmlspecialchars(trim($data['industry']), ENT_QUOTES, 'UTF-8'),
        'industry_note' => !empty($data['industry_note']) ? htmlspecialchars(trim($data['industry_note']), ENT_QUOTES, 'UTF-8') : null,
        'goals' => json_encode($data['goals'] ?? []),
        'features' => json_encode($data['features'] ?? []),
        'integrations' => json_encode($data['integrations'] ?? []),
        'full_name' => htmlspecialchars(trim($data['full_name']), ENT_QUOTES, 'UTF-8'),
        'email' => filter_var(trim($data['email']), FILTER_SANITIZE_EMAIL),
        'company' => !empty($data['company']) ? htmlspecialchars(trim($data['company']), ENT_QUOTES, 'UTF-8') : null,
        'website' => !empty($data['website']) ? filter_var(trim($data['website']), FILTER_SANITIZE_URL) : null,
        'whatsapp' => !empty($data['whatsapp']) ? htmlspecialchars(trim($data['whatsapp']), ENT_QUOTES, 'UTF-8') : null,
        'preferred_time' => !empty($data['preferred_time']) ? htmlspecialchars(trim($data['preferred_time']), ENT_QUOTES, 'UTF-8') : null,
        'notes' => !empty($data['notes']) ? htmlspecialchars(trim($data['notes']), ENT_QUOTES, 'UTF-8') : null,
        'consents' => json_encode($data['consents'] ?? []),
        'ip_address' => $_SERVER['REMOTE_ADDR'] ?? 'Unknown',
        'user_agent' => $_SERVER['HTTP_USER_AGENT'] ?? 'Unknown',
        'timestamp' => date('Y-m-d H:i:s')
    ];
    
    // Send admin emails to all admins
    $adminSubject = "New Funnel Submission - " . $submission['industry'];
    $adminHtmlBody = EmailTemplates::getAdminEmailHTML($submission);
    $adminTextBody = EmailTemplates::getAdminEmailText($submission);
    
    $adminResults = [];
    $adminEmailsSent = 0;
    $adminEmailsFailed = 0;
    
    // Send to all admin emails
    foreach (ADMIN_EMAILS as $adminEmail) {
        $result = sendEmail(
            $adminEmail,
            ADMIN_NAME,
            $adminSubject,
            $adminHtmlBody,
            $adminTextBody
        );
        
        $adminResults[] = [
            'email' => $adminEmail,
            'success' => $result['success'],
            'error' => $result['error'] ?? null
        ];
        
        if ($result['success']) {
            $adminEmailsSent++;
        } else {
            $adminEmailsFailed++;
        }
    }
    
    $adminResult = [
        'success' => $adminEmailsSent > 0, // Success if at least one email sent
        'sent' => $adminEmailsSent,
        'failed' => $adminEmailsFailed,
        'results' => $adminResults
    ];
    
    // Send user confirmation email (if consent given)
    $userEmailSent = false;
    if (isset($data['consents']['emailCopy']) && $data['consents']['emailCopy']) {
        $userSubject = "Thank You for Your Submission";
        $userHtmlBody = EmailTemplates::getUserEmailHTML($submission);
        $userTextBody = EmailTemplates::getUserEmailText($submission);
        
        $userResult = sendEmail(
            $submission['email'],
            $submission['full_name'],
            $userSubject,
            $userHtmlBody,
            $userTextBody
        );
        
        $userEmailSent = $userResult['success'];
    }
    
    // Return success (even if email fails - we tried)
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => 'Submission received successfully',
        'admin_emails_sent' => $adminEmailsSent,
        'admin_emails_failed' => $adminEmailsFailed,
        'user_email_sent' => $userEmailSent
    ]);
    
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => DEBUG_MODE ? $e->getMessage() : 'An error occurred processing your submission'
    ]);
}

/**
 * Send email function
 */
function sendEmail($to, $toName, $subject, $htmlBody, $textBody) {
    $headers = [];
    $headers[] = "MIME-Version: 1.0";
    $headers[] = "Content-Type: text/html; charset=UTF-8";
    $headers[] = "From: " . FROM_NAME . " <" . FROM_EMAIL . ">";
    $headers[] = "Reply-To: " . FROM_EMAIL;
    $headers[] = "X-Mailer: PHP/" . phpversion();
    
    $toHeader = !empty($toName) ? "$toName <$to>" : $to;
    
    // Use SMTP if configured
    if (USE_SMTP) {
        return sendViaSMTP($to, $toName, $subject, $htmlBody, $textBody);
    }
    
    // Use PHP mail()
    $success = @mail($toHeader, $subject, $htmlBody, implode("\r\n", $headers));
    
    if (!$success) {
        $error = error_get_last();
        return [
            'success' => false,
            'error' => $error ? $error['message'] : 'Unknown mail error'
        ];
    }
    
    return ['success' => true, 'error' => null];
}

/**
 * Send via SMTP (basic implementation)
 */
function sendViaSMTP($to, $toName, $subject, $htmlBody, $textBody) {
    $headers = [];
    $headers[] = "MIME-Version: 1.0";
    $headers[] = "Content-Type: text/html; charset=UTF-8";
    $headers[] = "From: " . FROM_NAME . " <" . FROM_EMAIL . ">";
    $headers[] = "Reply-To: " . FROM_EMAIL;
    
    // SiteGround SMTP typically works with mail() function
    $success = @mail($to, $subject, $htmlBody, implode("\r\n", $headers));
    
    if (!$success) {
        $error = error_get_last();
        return [
            'success' => false,
            'error' => $error ? $error['message'] : 'SMTP send failed'
        ];
    }
    
    return ['success' => true, 'error' => null];
}

