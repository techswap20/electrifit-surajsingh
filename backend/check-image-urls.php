<?php
$mysqli = new mysqli('localhost', 'root', '', 'elect_22');
if ($mysqli->connect_error) { die('Connection failed: ' . $mysqli->connect_error); }

echo "=== PRODUCTS TABLE STRUCTURE ===\n";
$result = $mysqli->query('DESCRIBE products');
while($row = $result->fetch_assoc()) {
    echo $row['Field'] . ' (' . $row['Type'] . ")\n";
}

echo "\n=== PRODUCT_IMAGES TABLE STRUCTURE ===\n";
$result = $mysqli->query('DESCRIBE product_images');
while($row = $result->fetch_assoc()) {
    echo $row['Field'] . ' (' . $row['Type'] . ")\n";
}

echo "\n=== PRODUCT_IMAGES TABLE (first 10 entries) ===\n";
$result = $mysqli->query('SELECT product_id, image_url FROM product_images LIMIT 10');
while($row = $result->fetch_assoc()) {
    echo 'Product ID: ' . $row['product_id'] . ' | URL: ' . $row['image_url'] . "\n";
}

echo "\n=== CHECKING PRODUCT 10 ===\n";
$result = $mysqli->query('SELECT image_url FROM product_images WHERE product_id = 10');
echo "Gallery Images for product 10:\n";
while($row = $result->fetch_assoc()) {
    echo '  - ' . $row['image_url'] . "\n";
}

$mysqli->close();
?>
