<?php
$conn = new mysqli('localhost', 'root', '', 'elect_22');
if ($conn->connect_error) {
  die('Connection failed: ' . $conn->connect_error);
}

// Get the product
$result = $conn->query("SELECT * FROM products WHERE id = 10");
$product = $result->fetch_assoc();

echo "=== PRODUCT 10 ===\n";
echo "ID: " . $product['id'] . "\n";
echo "Name: " . $product['name'] . "\n";
echo "Image: " . $product['image'] . "\n";
echo "Images: " . $product['images'] . "\n\n";

// Get the product images from the product_images table
echo "=== IMAGES FROM product_images TABLE ===\n";
$imgResult = $conn->query("SELECT * FROM product_images WHERE product_id = 10");
while ($img = $imgResult->fetch_assoc()) {
  echo "ID: " . $img['id'] . "\n";
  echo "Image URL: " . $img['image_url'] . "\n";
  echo "---\n";
}

$conn->close();
?>
