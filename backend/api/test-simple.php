<?php
header('Content-Type: application/json');
require '../config.php';

$conn = getDBConnection();

// Test 1: Query database directly
$result = $conn->query("SELECT id, name FROM products LIMIT 1");
$product = $result->fetch_assoc();
$product_id = $product['id'];

// Test 2: Fetch images from database
$images_query = $conn->query("SELECT image_url FROM product_images WHERE product_id=$product_id ORDER BY display_order ASC");
$images = [];
while ($row = $images_query->fetch_assoc()) {
    $images[] = $row['image_url'];
}

// Test 3: Create response
$response = [
    'test' => 'diagnostic',
    'product_id' => $product_id,
    'product_name' => $product['name'],
    'images_array' => $images,
    'images_count' => count($images),
    'test_key' => 'this_should_appear',
    'direct_assignment_test' => ['a' => 1, 'b' => 2]
];

echo json_encode($response, JSON_UNESCAPED_SLASHES);
?>
