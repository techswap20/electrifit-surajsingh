<?php
require 'backend/config.php';
$conn = getDBConnection();

echo "=== TESTING PRODUCT FETCH ===\n\n";

// Fetch a product to see what fields are returned
$result = $conn->query("SELECT * FROM products WHERE id=61 LIMIT 1");
if ($result && $result->num_rows > 0) {
    $product = $result->fetch_assoc();
    echo "✅ Product found!\n\n";
    echo "=== PRODUCT DATA ===\n";
    echo "ID: " . $product['id'] . "\n";
    echo "Name: " . $product['name'] . "\n";
    echo "SKU: " . $product['sku'] . "\n";
    echo "Category ID: " . $product['category_id'] . "\n";
    echo "Price: " . $product['price'] . "\n";
    echo "Stock: " . $product['stock'] . "\n";
    echo "\n=== ALL FIELDS ===\n";
    print_r(array_keys($product));
} else {
    echo "❌ Product not found\n";
}

// Now test what the API returns
echo "\n\n=== TESTING API RESPONSE ===\n";
echo "URL: http://127.0.0.1:8000/backend/api/products.php?id=61\n\n";

$response = file_get_contents('http://127.0.0.1:8000/backend/api/products.php?id=61');
$data = json_decode($response, true);

if ($data && $data['success']) {
    echo "✅ API returned success\n";
    if (isset($data['data'])) {
        echo "Product data returned\n";
        echo "Category ID: " . ($data['data']['category_id'] ?? 'MISSING') . "\n";
        echo "Price: " . ($data['data']['price'] ?? 'MISSING') . "\n";
        echo "Stock: " . ($data['data']['stock'] ?? 'MISSING') . "\n";
    }
} else {
    echo "❌ API error: " . ($data['message'] ?? 'Unknown error') . "\n";
}
?>
