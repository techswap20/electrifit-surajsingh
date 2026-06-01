<?php
// Quick test to verify Terms data is in database

$conn = new mysqli('localhost', 'root', '', 'electrifit');

if ($conn->connect_error) {
    die('Connection failed: ' . $conn->connect_error);
}

$sql = "SELECT page_type, content FROM pages WHERE page_type IN ('terms', 'about', 'faq')";
$result = $conn->query($sql);

echo "Database Contents:\n";
echo "==================\n";

if ($result && $result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        echo "Page Type: " . $row['page_type'] . "\n";
        
        // Try to parse as JSON
        $parsed = json_decode($row['content'], true);
        if (is_array($parsed)) {
            echo "  Status: ✅ Valid JSON\n";
            if (isset($parsed['title'])) {
                echo "  Title: " . $parsed['title'] . "\n";
            }
            if (isset($parsed['content']) && !empty($parsed['content'])) {
                echo "  Content: " . substr($parsed['content'], 0, 100) . "...\n";
            }
            if (isset($parsed['faqs'])) {
                echo "  FAQ Items: " . count($parsed['faqs']) . "\n";
            }
        } else {
            echo "  Status: Plain text\n";
            echo "  Content: " . substr($row['content'], 0, 100) . "...\n";
        }
        echo "\n";
    }
} else {
    echo "No pages found in database!\n";
}

$conn->close();
?>
