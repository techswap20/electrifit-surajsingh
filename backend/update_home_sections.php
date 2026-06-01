<?php
require_once __DIR__ . '/config.php';

try {
    echo "Updating home sections for products...\n";

    // Assign products to lightning_deals (8 products)
    $conn->exec("UPDATE products SET home_sections = '[\"lightning_deals\"]' WHERE id IN (1, 2, 3, 4, 5, 6, 7, 8)");

    // Assign products to featured (8 products)
    $conn->exec("UPDATE products SET home_sections = '[\"featured\"]' WHERE id IN (1, 2, 3, 4, 5, 6, 7, 8, 9, 10)");

    // Some products in multiple sections
    $conn->exec("UPDATE products SET home_sections = '[\"lightning_deals\", \"featured\"]' WHERE id IN (1, 2, 3)");
    $conn->exec("UPDATE products SET home_sections = '[\"top_products\", \"featured\"]' WHERE id IN (4, 5)");

    echo "✅ Home sections updated successfully!\n\n";

    // Show the results
    $stmt = $conn->query("SELECT id, name, home_sections FROM products ORDER BY id");
    $products = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo "Current product assignments:\n";
    echo str_repeat("=", 60) . "\n";
    foreach ($products as $product) {
        $sections = json_decode($product['home_sections'], true);
        $sectionsStr = is_array($sections) ? implode(', ', $sections) : 'none';
        echo sprintf("%2d: %-30s | %s\n", $product['id'], substr($product['name'], 0, 30), $sectionsStr);
    }

    echo "\n✅ Lightning Deals should now show 8 products\n";
    echo "✅ Featured Products should now show 8 products\n";

} catch (Exception $e) {
    echo "❌ Error: " . $e->getMessage() . "\n";
}
?>