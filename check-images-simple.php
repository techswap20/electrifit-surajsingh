<?php
$conn = new mysqli('localhost', 'root', '', 'elect_22');
if ($conn->connect_error) {
  die('Connection failed: ' . $conn->connect_error);
}

$product_id = 10;
$result = $conn->query("SELECT * FROM product_images WHERE product_id = $product_id");

echo "Images for product $product_id:\n";
if ($result->num_rows > 0) {
  while ($row = $result->fetch_assoc()) {
    echo "Image URL: " . $row['image_url'] . "\n";
  }
} else {
  echo "No images found for product $product_id\n";
}

$conn->close();
?>
