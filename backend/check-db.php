<?php
require_once __DIR__ . '/config.php';

header('Content-Type: text/html; charset=utf-8');
echo "<!DOCTYPE html>
<html>
<head><title>Database Check</title></head>
<body>
<h1>Database Diagnostic</h1>";

try {
    $conn = getDBConnection();
    echo "<h2 style='color:green'>✓ Database Connection: SUCCESS</h2>";
    
    // Check tables
    $tables = ['products', 'categories', 'orders', 'users', 'product_images', 'product_variants'];
    echo "<h3>Tables Check:</h3><ul>";
    
    foreach ($tables as $table) {
        $stmt = $conn->query("SELECT COUNT(*) as count FROM $table");
        $result = $stmt->fetch();
        $count = $result['count'];
        echo "<li><strong>$table</strong>: $count records</li>";
    }
    echo "</ul>";
    
    // Try fetching products
    echo "<h3>Sample Products:</h3>";
    $stmt = $conn->query("SELECT id, name, price FROM products LIMIT 5");
    $products = $stmt->fetchAll();
    
    if (count($products) > 0) {
        echo "<ul>";
        foreach ($products as $p) {
            echo "<li>ID: {$p['id']}, Name: {$p['name']}, Price: {$p['price']}</li>";
        }
        echo "</ul>";
    } else {
        echo "<p style='color:orange'>⚠ No products found. Need to add sample data.</p>";
    }
    
} catch (Exception $e) {
    echo "<h2 style='color:red'>✗ Error: " . htmlspecialchars($e->getMessage()) . "</h2>";
}

echo "</body></html>";
?>
