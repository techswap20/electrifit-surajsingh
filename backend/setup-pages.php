<?php
header('Content-Type: application/json');

$host = 'localhost';
$user = 'root';
$pass = '';
$db_name = 'electrifit';

try {
    $conn = new mysqli($host, $user, $pass, $db_name);
    
    if ($conn->connect_error) {
        die(json_encode(['success' => false, 'message' => 'Connection failed: ' . $conn->connect_error]));
    }

    // Create pages table if not exists
    $pages_sql = "CREATE TABLE IF NOT EXISTS pages (
        id INT PRIMARY KEY AUTO_INCREMENT,
        page_type VARCHAR(50) NOT NULL UNIQUE,
        content LONGTEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )";

    if (!$conn->query($pages_sql)) {
        throw new Exception("Error creating pages table: " . $conn->error);
    }

    // Insert default pages if not exist
    $default_pages = [
        ['type' => 'home', 'content' => 'Welcome to ElectriFit - Premium Electrical Products for Your Home'],
        ['type' => 'about', 'content' => 'Welcome to ElectriFit! We are a leading provider of high-quality electrical products and solutions.'],
        ['type' => 'terms', 'content' => 'Terms and Conditions - Please read carefully before making any purchases.'],
        ['type' => 'privacy', 'content' => 'Privacy Policy - Your privacy is important to us.'],
        ['type' => 'faq', 'content' => 'Frequently Asked Questions - Find answers to common questions about our products and services.']
    ];

    $inserted = 0;
    foreach ($default_pages as $page) {
        $page_type = $conn->real_escape_string($page['type']);
        $content = $conn->real_escape_string($page['content']);

        // Check if page already exists
        $check_sql = "SELECT id FROM pages WHERE page_type='$page_type'";
        $check_result = $conn->query($check_sql);
        
        if ($check_result && $check_result->num_rows == 0) {
            $sql = "INSERT INTO pages (page_type, content) VALUES ('$page_type', '$content')";
            if ($conn->query($sql)) {
                $inserted++;
            }
        }
    }

    echo json_encode([
        'success' => true,
        'message' => 'Pages table created and default content inserted',
        'inserted' => $inserted
    ]);

    $conn->close();

} catch (Exception $e) {
    echo json_encode(['success' => false, 'message' => 'Error: ' . $e->getMessage()]);
}
?>
