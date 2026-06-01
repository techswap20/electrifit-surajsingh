<?php
header('Content-Type: text/plain');
require __DIR__ . '/../config.php';

echo "=== PRODUCT IMAGES TABLE ===\n\n";
$result = $conn->query("SELECT * FROM product_images LIMIT 20");
if (!$result) {
    echo "Table doesn't exist or query error: " . $conn->error . "\n";
} else {
    echo "Found " . $result->num_rows . " images\n\n";
    while ($row = $result->fetch_assoc()) {
        echo "ID: {$row['id']}, Product: {$row['product_id']}, URL: {$row['image_url']}, Primary: {$row['is_primary']}\n";
    }
}

echo "\n\n=== PRODUCT 10 DATA ===\n";
$product = $conn->query("SELECT id, name, image, stock FROM products WHERE id = 10");
if ($product && $row = $product->fetch_assoc()) {
    echo "Product: {$row['name']}\n";
    echo "ID: {$row['id']}\n";
    echo "Image: {$row['image']}\n";
    echo "Stock: {$row['stock']}\n";
}

echo "\n\n=== PRODUCT 10 IMAGES ===\n";
$images = $conn->query("SELECT id, product_id, image_url, is_primary, display_order FROM product_images WHERE product_id = 10 ORDER BY display_order");
if ($images && $images->num_rows > 0) {
    echo "Found " . $images->num_rows . " images\n";
    while ($row = $images->fetch_assoc()) {
        echo "  - {$row['image_url']} (primary={$row['is_primary']}, order={$row['display_order']})\n";
    }
} else {
    echo "No images found for product 10\n";
}
?>
