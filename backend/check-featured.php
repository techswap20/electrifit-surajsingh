<?php
include 'config.php';

$result = $conn->query('SELECT id, name, featured_image FROM products WHERE id = 10');
if (!$result) {
    die("Query failed: " . $conn->error);
}

$row = $result->fetch_assoc();
if ($row) {
    echo "Product ID: " . $row['id'] . "\n";
    echo "Product Name: " . $row['name'] . "\n";
    echo "Featured Image Value: " . $row['featured_image'] . "\n";
    echo "Is HTTP URL: " . (strpos($row['featured_image'], 'http') !== false ? 'YES' : 'NO') . "\n";
    echo "Is Relative Path: " . (strpos($row['featured_image'], '/') === 0 ? 'YES' : 'NO') . "\n";
} else {
    echo "Product not found\n";
}
?>
