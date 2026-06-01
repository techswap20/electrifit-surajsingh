<?php
require 'backend/config.php';
$conn = getDBConnection();

echo "=== CATEGORIES IN DATABASE ===\n\n";
$result = $conn->query('SELECT id, name FROM categories LIMIT 20');
if ($result && $result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        echo "ID: " . $row['id'] . " | Name: " . $row['name'] . "\n";
    }
} else {
    echo "❌ No categories found or error: " . $conn->error . "\n";
}
?>
