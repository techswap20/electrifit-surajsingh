<?php
require 'config.php';

$conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Get first product
$sql = "SELECT * FROM products LIMIT 1";
$result = $conn->query($sql);
if (!$result) {
    echo "Query error: " . $conn->error . "\n";
    $conn->close();
    die();
}
if ($result->num_rows === 0) {
    echo "NO PRODUCTS FOUND!\n";
    $conn->close();
    die();
}
$product = $result->fetch_assoc();

echo "=== FIRST PRODUCT ===\n";
echo "ID: " . $product['id'] . "\n";
echo "Name: " . $product['name'] . "\n\n";

$product_id = $product['id'];

// Get all images for this product
$sql = "SELECT id, image_url, is_primary, display_order FROM product_images WHERE product_id = " . $product_id . " ORDER BY display_order";
$result = $conn->query($sql);

echo "=== PRODUCT_IMAGES TABLE (product_id=" . $product_id . ") ===\n";
if ($result->num_rows > 0) {
    echo "IMAGES FOUND:\n";
    while ($row = $result->fetch_assoc()) {
        echo "  ID: " . $row['id'] . " | URL: " . $row['image_url'] . " | Primary: " . $row['is_primary'] . " | Order: " . $row['display_order'] . "\n";
    }
} else {
    echo "NO IMAGES FOUND IN product_images TABLE\n";
}

$conn->close();
?>
