<?php
require_once 'backend/config.php';

// Check product_images table for product 10
$sql = "SELECT * FROM product_images WHERE product_id = 10 ORDER BY display_order ASC";
$result = $conn->query($sql);

echo "📸 Product images in database for product 10:\n";
if ($result && $result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        echo "  - ID: " . $row['id'] . ", URL: " . $row['image_url'] . ", Primary: " . $row['is_primary'] . "\n";
    }
    echo "\nTotal: " . $result->num_rows . " images\n";
} else {
    echo "❌ No product images found for product 10\n";
}

$conn->close();
?>