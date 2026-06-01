<?php
require_once 'backend/config.php';

header('Content-Type: application/json');

// Get product 10 with all fields
$sql = "SELECT * FROM products WHERE id = 10 LIMIT 1";
$result = $conn->query($sql);

if ($result && $result->num_rows > 0) {
    $product = $result->fetch_assoc();
    echo json_encode([
        'product_id' => $product['id'],
        'product_name' => $product['name'],
        'images_raw' => $product['images'],
        'images_type' => gettype($product['images']),
        'images_length' => strlen($product['images'] ?? ''),
        'image_field' => $product['image']
    ], JSON_PRETTY_PRINT);
} else {
    echo json_encode(['error' => 'Product not found']);
}

$conn->close();
?>