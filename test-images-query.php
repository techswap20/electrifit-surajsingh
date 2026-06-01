<?php
require 'backend/config.php';
$conn = getDBConnection();

// Direct query test
$result = $conn->query("SELECT COUNT(*) as total FROM product_images");
$row = $result->fetch_assoc();
echo "Total images in table: " . $row['total'] . "\n";

// Test prepared statement
$stmt = $conn->prepare("SELECT image_url FROM product_images WHERE product_id=? ORDER BY display_order ASC");
if (!$stmt) {
    echo "Prepare failed: " . $conn->error . "\n";
    exit;
}

$product_id = 10;
$stmt->bind_param('i', $product_id);
echo "Binding param with id: " . $product_id . "\n";

if (!$stmt->execute()) {
    echo "Execute failed: " . $stmt->error . "\n";
    exit;
}

$result = $stmt->get_result();
echo "Result object: " . get_class($result) . "\n";

if (!$result) {
    echo "Get_result failed!\n";
    exit;
}

$count = 0;
while ($img = $result->fetch_assoc()) {
    echo "Image: " . $img['image_url'] . "\n";
    $count++;
}
echo "Total fetched: " . $count . "\n";
?>
