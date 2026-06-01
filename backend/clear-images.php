<?php
$conn = new mysqli('localhost', 'root', '', 'elect_22');

// Delete old images for product 10
$result = $conn->query('DELETE FROM product_images WHERE product_id = 10');

if ($result) {
    echo "Old images deleted for product 10\n";
} else {
    echo "Error: " . $conn->error . "\n";
}

$conn->close();
?>
