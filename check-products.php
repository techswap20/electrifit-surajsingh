<?php
require 'backend/config.php';
$conn = getDBConnection();

echo "=== CHECKING LATEST PRODUCTS ===\n\n";

// Get the last 5 products added
$result = $conn->query("SELECT id, name, sku, category_id, price, stock, created_at FROM products ORDER BY id DESC LIMIT 5");
if ($result && $result->num_rows > 0) {
    echo "Latest products in database:\n\n";
    while ($row = $result->fetch_assoc()) {
        echo "ID: " . $row['id'] . " | Name: " . $row['name'] . " | SKU: " . $row['sku'];
        echo " | Category ID: " . ($row['category_id'] ?: 'NULL/EMPTY') . " | Price: " . $row['price'] . " | Stock: " . $row['stock'] . "\n";
    }
} else {
    echo "No products found\n";
}
?>
