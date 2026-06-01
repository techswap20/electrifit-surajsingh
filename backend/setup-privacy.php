<?php
// Setup Privacy Policy content with JSON structure

$conn = new mysqli('localhost', 'root', '', 'electrifit');

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Privacy Policy data structure
$privacyData = [
    'title' => 'Privacy Policy',
    'content' => '<h2>Privacy Policy</h2>

<h3>1. Information We Collect</h3>
<p>We collect information you provide directly, such as when you create an account, make a purchase, or contact us. This includes your name, email address, postal address, phone number, and payment information. We also automatically collect certain information about your device when you use our website, including IP address, browser type, and usage data.</p>

<h3>2. How We Use Your Information</h3>
<p>We use your information to process orders, communicate with you, improve our services, and comply with legal obligations. Your information helps us personalize your shopping experience and send you relevant updates about products and promotions. We may also use analytics to understand how customers interact with our website.</p>

<h3>3. Information Sharing</h3>
<p>We do not sell or rent your personal information to third parties. We may share information with trusted service providers who assist us in operating our website and conducting our business, such as payment processors and shipping partners. All service providers are bound by confidentiality agreements.</p>

<h3>4. Data Security</h3>
<p>We implement appropriate technical and organizational measures to protect your information against unauthorized access, alteration, disclosure, or destruction. This includes encryption, secure servers, and regular security audits. However, no method of internet transmission is 100% secure.</p>

<h3>5. Your Rights and Choices</h3>
<p>You have the right to access, update, or delete your personal information at any time by logging into your account or contacting us. You can opt out of marketing communications, although we will still send you transactional emails related to your orders. You may also request a copy of your data in a portable format.</p>

<h3>6. Cookies and Tracking</h3>
<p>We use cookies and similar tracking technologies to enhance your experience. These help us remember your preferences, understand how you use our site, and deliver personalized content. You can control cookie settings through your browser, though some features may not work properly if cookies are disabled.</p>

<h3>7. Children\'s Privacy</h3>
<p>Our website is not directed to children under 13 years of age. We do not knowingly collect personal information from children under 13. If we become aware that we have collected such information, we will take steps to delete it and terminate the child\'s account.</p>

<h3>8. Third-Party Links</h3>
<p>Our website may contain links to third-party websites. We are not responsible for their privacy practices. We encourage you to review the privacy policies of any external sites before providing personal information.</p>

<h3>9. Policy Changes</h3>
<p>We may update this privacy policy from time to time. Changes will be posted on this page with an updated effective date. We encourage you to review this policy periodically for any changes.</p>

<h3>10. Contact Us</h3>
<p>If you have questions about our privacy practices or this policy, please contact us at:</p>
<p><strong>ElectriFit Customer Support</strong><br/>
Email: privacy@electrifit.com<br/>
Phone: 1-800-ELECTRO<br/>
Address: 123 Tech Street, Silicon Valley, CA 94000</p>'
];

// Check if privacy record exists
$check_sql = "SELECT id FROM pages WHERE page_type = 'privacy'";
$check_result = $conn->query($check_sql);

$privacy_json = json_encode($privacyData);
$escaped_content = $conn->real_escape_string($privacy_json);

if ($check_result && $check_result->num_rows > 0) {
    // Update existing
    $sql = "UPDATE pages SET content = '$escaped_content' WHERE page_type = 'privacy'";
    echo "Updating existing privacy policy...\n";
} else {
    // Insert new
    $sql = "INSERT INTO pages (page_type, content) VALUES ('privacy', '$escaped_content')";
    echo "Creating new privacy policy...\n";
}

if ($conn->query($sql) === TRUE) {
    echo "✅ Privacy Policy setup completed successfully!\n";
    echo "Privacy Policy has been initialized with sample content.\n";
} else {
    echo "❌ Error: " . $conn->error . "\n";
}

$conn->close();
?>
