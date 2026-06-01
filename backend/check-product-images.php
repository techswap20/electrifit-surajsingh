<?php
$conn = new mysqli('localhost', 'root', '', 'elect_22');

$result = $conn->query('SELECT id, image_path, sort_order FROM product_images WHERE product_id = 10 ORDER BY sort_order');

echo "Product Images for Product ID 10:\n";
echo "================================\n";
while($row = $result->fetch_assoc()) {
    echo "ID: " . $row['id'] . "\n";
    echo "Path: " . $row['image_path'] . "\n";
    echo "Sort Order: " . $row['sort_order'] . "\n";
    echo "---\n";
}

$conn->close();
?>
