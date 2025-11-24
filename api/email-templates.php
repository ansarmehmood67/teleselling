<?php
/**
 * Email template functions for admin and user emails
 */

require_once __DIR__ . '/config.php';

class EmailTemplates {
    
    /**
     * Get admin email HTML template
     */
    public static function getAdminEmailHTML($submission) {
        $industry = htmlspecialchars($submission['industry'] ?? 'N/A');
        $industryNote = !empty($submission['industry_note']) ? htmlspecialchars($submission['industry_note']) : 'None';
        $fullName = htmlspecialchars($submission['full_name'] ?? 'N/A');
        $email = htmlspecialchars($submission['email'] ?? 'N/A');
        $company = !empty($submission['company']) ? htmlspecialchars($submission['company']) : 'Not provided';
        $website = !empty($submission['website']) ? htmlspecialchars($submission['website']) : 'Not provided';
        $whatsapp = !empty($submission['whatsapp']) ? htmlspecialchars($submission['whatsapp']) : 'Not provided';
        $preferredTime = !empty($submission['preferred_time']) ? htmlspecialchars($submission['preferred_time']) : 'Not specified';
        $notes = !empty($submission['notes']) ? nl2br(htmlspecialchars($submission['notes'])) : 'None';
        $ipAddress = htmlspecialchars($submission['ip_address'] ?? 'N/A');
        $timestamp = htmlspecialchars($submission['timestamp'] ?? date('Y-m-d H:i:s'));
        
        // Parse JSON fields
        $goals = json_decode($submission['goals'] ?? '[]', true);
        $features = json_decode($submission['features'] ?? '{}', true);
        $integrations = json_decode($submission['integrations'] ?? '{}', true);
        $consents = json_decode($submission['consents'] ?? '{}', true);
        
        $goalsList = !empty($goals) && is_array($goals) ? $goals : [];
        $essentials = $features['essentials'] ?? [];
        $otherFeatures = $features['other'] ?? '';
        $integrationsPreset = $integrations['preset'] ?? '';
        $integrationsSelected = $integrations['selected'] ?? [];
        
        $html = <<<HTML
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>New Funnel Submission</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
    <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
        <h1 style="color: #2563eb; margin-top: 0;">New Funnel Submission</h1>
        <p style="margin: 0; color: #666;">A new submission has been received from your funnel.</p>
    </div>
    
    <div style="background-color: #ffffff; border: 1px solid #e5e7eb; border-radius: 8px; padding: 20px; margin-bottom: 20px;">
        <h2 style="color: #1f2937; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px; margin-top: 0;">Contact Information</h2>
        <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px 0; font-weight: bold; width: 150px;">Name:</td><td style="padding: 8px 0;">{$fullName}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold;">Email:</td><td style="padding: 8px 0;"><a href="mailto:{$email}">{$email}</a></td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold;">Company:</td><td style="padding: 8px 0;">{$company}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold;">Website:</td><td style="padding: 8px 0;">{$website}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold;">WhatsApp:</td><td style="padding: 8px 0;">{$whatsapp}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold;">Preferred Time:</td><td style="padding: 8px 0;">{$preferredTime}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold;">Notes:</td><td style="padding: 8px 0;">{$notes}</td></tr>
        </table>
    </div>
    
    <div style="background-color: #ffffff; border: 1px solid #e5e7eb; border-radius: 8px; padding: 20px; margin-bottom: 20px;">
        <h2 style="color: #1f2937; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px; margin-top: 0;">Selections</h2>
        
        <h3 style="color: #4b5563; margin-top: 20px;">Industry</h3>
        <p style="background-color: #f3f4f6; padding: 10px; border-radius: 4px; margin: 0;">{$industry}</p>
        {industryNote}
        
        <h3 style="color: #4b5563; margin-top: 20px;">Goals</h3>
        <ul style="margin: 0; padding-left: 20px;">
HTML;
        
        if (!empty($goalsList)) {
            foreach ($goalsList as $goal) {
                $goalEscaped = htmlspecialchars($goal);
                $html .= "<li style=\"margin: 5px 0;\">{$goalEscaped}</li>";
            }
        } else {
            $html .= "<li>No goals selected</li>";
        }
        
        $html .= <<<HTML
        </ul>
        
        <h3 style="color: #4b5563; margin-top: 20px;">Features</h3>
        <ul style="margin: 0; padding-left: 20px;">
HTML;
        
        if (!empty($essentials) && is_array($essentials)) {
            foreach ($essentials as $feature) {
                $featureEscaped = htmlspecialchars($feature);
                $html .= "<li style=\"margin: 5px 0;\">{$featureEscaped}</li>";
            }
        }
        
        if (!empty($otherFeatures)) {
            $otherEscaped = htmlspecialchars($otherFeatures);
            $html .= "<li style=\"margin: 5px 0; font-style: italic;\">Custom: {$otherEscaped}</li>";
        }
        
        $html .= <<<HTML
        </ul>
        
        <h3 style="color: #4b5563; margin-top: 20px;">Integrations</h3>
        <p style="background-color: #f3f4f6; padding: 10px; border-radius: 4px; margin: 0;">
HTML;
        
        if ($integrationsPreset === 'decide-later') {
            $html .= "Decide later";
        } elseif (!empty($integrationsSelected) && is_array($integrationsSelected)) {
            $html .= implode(', ', array_map('htmlspecialchars', $integrationsSelected));
        } else {
            $html .= "None selected";
        }
        
        $html .= <<<HTML
        </p>
    </div>
    
    <div style="background-color: #fef3c7; border: 1px solid #fbbf24; border-radius: 8px; padding: 15px; margin-bottom: 20px;">
        <h3 style="color: #92400e; margin-top: 0;">Consents</h3>
        <ul style="margin: 0; padding-left: 20px;">
            <li>Contact Agreement: {consentContact}</li>
            <li>Email Copy: {consentEmailCopy}</li>
            <li>NDA: {consentNDA}</li>
        </ul>
    </div>
    
    <div style="background-color: #f3f4f6; border: 1px solid #d1d5db; border-radius: 8px; padding: 15px; font-size: 12px; color: #6b7280;">
        <p style="margin: 5px 0;"><strong>IP Address:</strong> {$ipAddress}</p>
        <p style="margin: 5px 0;"><strong>Submitted:</strong> {$timestamp}</p>
    </div>
</body>
</html>
HTML;
        
        // Replace consent placeholders
        $html = str_replace('{consentContact}', ($consents['contactAgreed'] ?? false) ? '✓ Yes' : '✗ No', $html);
        $html = str_replace('{consentEmailCopy}', ($consents['emailCopy'] ?? false) ? '✓ Yes' : '✗ No', $html);
        $html = str_replace('{consentNDA}', ($consents['nda'] ?? false) ? '✓ Yes' : '✗ No', $html);
        
        // Replace industry note
        if (!empty($submission['industry_note'])) {
            $html = str_replace('{industryNote}', '<p style="margin-top: 10px; font-style: italic; color: #6b7280;">Note: ' . htmlspecialchars($submission['industry_note']) . '</p>', $html);
        } else {
            $html = str_replace('{industryNote}', '', $html);
        }
        
        return $html;
    }
    
    /**
     * Get admin email plain text template
     */
    public static function getAdminEmailText($submission) {
        $text = "New Funnel Submission\n\n";
        $text .= "Contact Information:\n";
        $text .= "Name: " . ($submission['full_name'] ?? 'N/A') . "\n";
        $text .= "Email: " . ($submission['email'] ?? 'N/A') . "\n";
        $text .= "Company: " . (!empty($submission['company']) ? $submission['company'] : 'Not provided') . "\n";
        $text .= "Website: " . (!empty($submission['website']) ? $submission['website'] : 'Not provided') . "\n";
        $text .= "WhatsApp: " . (!empty($submission['whatsapp']) ? $submission['whatsapp'] : 'Not provided') . "\n";
        $text .= "Preferred Time: " . (!empty($submission['preferred_time']) ? $submission['preferred_time'] : 'Not specified') . "\n";
        $text .= "Notes: " . (!empty($submission['notes']) ? $submission['notes'] : 'None') . "\n\n";
        
        $text .= "Selections:\n";
        $text .= "Industry: " . ($submission['industry'] ?? 'N/A') . "\n";
        if (!empty($submission['industry_note'])) {
            $text .= "Industry Note: " . $submission['industry_note'] . "\n";
        }
        
        $goals = json_decode($submission['goals'] ?? '[]', true);
        $text .= "Goals: " . (is_array($goals) ? implode(', ', $goals) : 'None') . "\n";
        
        $features = json_decode($submission['features'] ?? '{}', true);
        $essentials = $features['essentials'] ?? [];
        $text .= "Features: " . (is_array($essentials) ? implode(', ', $essentials) : 'None') . "\n";
        
        $integrations = json_decode($submission['integrations'] ?? '{}', true);
        $integrationsSelected = $integrations['selected'] ?? [];
        $text .= "Integrations: " . (is_array($integrationsSelected) ? implode(', ', $integrationsSelected) : 'None') . "\n\n";
        
        $text .= "IP Address: " . ($submission['ip_address'] ?? 'N/A') . "\n";
        $text .= "Submitted: " . ($submission['timestamp'] ?? date('Y-m-d H:i:s')) . "\n";
        
        return $text;
    }
    
    /**
     * Get user confirmation email HTML template
     */
    public static function getUserEmailHTML($submission) {
        $fullName = htmlspecialchars($submission['full_name'] ?? 'Valued Customer');
        $industry = htmlspecialchars($submission['industry'] ?? 'your industry');
        
        $html = <<<HTML
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Thank You for Your Submission</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
    <div style="background-color: #2563eb; color: white; padding: 30px; border-radius: 8px; text-align: center; margin-bottom: 20px;">
        <h1 style="margin: 0;">Thank You, {$fullName}!</h1>
    </div>
    
    <div style="background-color: #ffffff; border: 1px solid #e5e7eb; border-radius: 8px; padding: 20px; margin-bottom: 20px;">
        <p>We've received your submission and are excited to help you with your {$industry} needs.</p>
        
        <p>Our team will review your requirements and get back to you within 24 hours with:</p>
        <ul style="margin: 20px 0; padding-left: 20px;">
            <li>A tailored proposal</li>
            <li>Project timeline</li>
            <li>Pricing information</li>
            <li>A link to schedule a call</li>
        </ul>
        
        <p>If you have any urgent questions, please don't hesitate to reach out to us directly.</p>
    </div>
    
    <div style="background-color: #f3f4f6; border: 1px solid #d1d5db; border-radius: 8px; padding: 15px; font-size: 12px; color: #6b7280; text-align: center;">
        <p style="margin: 0;">This is an automated confirmation email. Please do not reply to this message.</p>
    </div>
</body>
</html>
HTML;
        
        return $html;
    }
    
    /**
     * Get user confirmation email plain text template
     */
    public static function getUserEmailText($submission) {
        $fullName = $submission['full_name'] ?? 'Valued Customer';
        $industry = $submission['industry'] ?? 'your industry';
        
        $text = "Thank You, {$fullName}!\n\n";
        $text .= "We've received your submission and are excited to help you with your {$industry} needs.\n\n";
        $text .= "Our team will review your requirements and get back to you within 24 hours with:\n";
        $text .= "- A tailored proposal\n";
        $text .= "- Project timeline\n";
        $text .= "- Pricing information\n";
        $text .= "- A link to schedule a call\n\n";
        $text .= "If you have any urgent questions, please don't hesitate to reach out to us directly.\n\n";
        $text .= "This is an automated confirmation email. Please do not reply to this message.\n";
        
        return $text;
    }
}

