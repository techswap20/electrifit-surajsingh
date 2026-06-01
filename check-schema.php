<?php
require_once 'backend/config.php';

// Check the table structure
$sql = "DESCRIBE products";
$result = $conn->query($sql);

echo "🗂️ Products table columns:\n";
if ($result) {
    while ($row = $result->fetch_assoc()) {
        echo "  - " . $row['Field'] . " (" . $row['Type'] . ")\n";
    }
} else {
    echo "Error: " . $conn->error;
}

// Also check if there's a product_images table
$sql2 = "SHOW TABLES LIKE '%image%'";
$result2 = $conn->query($sql2);

echo "\n📊 Tables with 'image' in name:\n";
if ($result2 && $result2->num_rows > 0) {
    while ($row = $result2->fetch_assoc()) {
        $tableName = array_values($row)[0];
        echo "  - " . $tableName . "\n";
    }
} else {
    echo "  No image-related tables found\n";
}

$conn->close();
?>