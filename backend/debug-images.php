<?php
header('Content-Type: application/json');
require 'config.php';

$result = $conn->query('SELECT p.id, p.name, p.image, COUNT(pi.id) as img_count FROM products p LEFT JOIN product_images pi ON p.id = pi.product_id GROUP BY p.id, p.name, p.image');

$products = [];
while ($row = $result->fetch_assoc()) {
    $products[] = $row;
}

// Get images for product 10
$images = $conn->query('SELECT id, product_id, image_url, is_primary, display_order FROM product_images WHERE product_id = 10 ORDER BY display_order');
$imgs = [];
while ($row = $images->fetch_assoc()) {
    $imgs[] = $row;
}

echo json_encode([
    'products' => $products,
    'product_10_images' => $imgs
], JSON_PRETTY_PRINT);
?>
