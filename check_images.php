<?php
$conn = new mysqli('localhost', 'root', '', 'elect_22');
if ($conn->connect_error) die('Connection failed: ' . $conn->connect_error);

$result = $conn->query('SELECT COUNT(*) as cnt FROM product_images WHERE product_id=10');
$row = $result->fetch_assoc();
echo "Product ID 10 has " . $row['cnt'] . " gallery images\n";

$result = $conn->query('SELECT id, image_url, is_primary FROM product_images WHERE product_id=10 ORDER BY display_order');
echo "Gallery images for product 10:\n";
while($row = $result->fetch_assoc()) {
  echo "  - ID " . $row['id'] . ": " . $row['image_url'] . " (primary=" . $row['is_primary'] . ")\n";
}

$result = $conn->query('SELECT id FROM products WHERE id=10');
$row = $result->fetch_assoc();
echo "Product 10 exists: " . ($row ? 'YES' : 'NO') . "\n";
