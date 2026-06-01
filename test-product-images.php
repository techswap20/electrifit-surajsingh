<?php
require_once 'backend/config.php';

// Check what products exist
$sql = "SELECT id, name FROM products LIMIT 5";
$result = $conn->query($sql);

if ($result && $result->num_rows > 0) {
    echo "📋 Products in database:\n";
    while ($row = $result->fetch_assoc()) {
        echo "  - ID: " . $row['id'] . ", Name: " . $row['name'] . "\n";
    }
} else {
    echo "❌ No products found\n";
}

// Now check the lightning deals product
$sql2 = "SELECT id, name, images, image FROM products WHERE home_sections LIKE '%lightning_deals%' LIMIT 1";
$result2 = $conn->query($sql2);

if ($result2 && $result2->num_rows > 0) {
    $product = $result2->fetch_assoc();
    echo "\n🔍 Lightning Deal Product: " . $product['name'] . "\n";
    echo "📷 images field: " . ($product['images'] ? $product['images'] : 'NULL or empty') . "\n";
    echo "📷 image field: " . $product['image'] . "\n";
    
    // Try to parse
    if ($product['images']) {
        $parsed = json_decode($product['images'], true);
        echo "📷 Parsed images count: " . count($parsed ?? []) . "\n";
    }
} else {
    echo "❌ No lightning deals products found\n";
}

$conn->close();
?>
