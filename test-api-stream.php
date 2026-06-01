<?php
// Test the API using stream context (file_get_contents)

$url = 'http://127.0.0.1:8000/backend/api/products.php';

$data = [
    'category_id' => 10,
    'subcategory_id' => null,
    'brand_id' => null,
    'brand_name' => 'Test Brand 4',
    'brand_logo' => null,
    'name' => 'Test Product 4 - Stream Context',
    'slug' => 'test-product-4-' . time(),
    'sku' => 'TEST-SKU-4-' . time(),
    'description' => 'Test Description 4',
    'price' => 399.99,
    'compare_price' => null,
    'cost' => null,
    'stock' => 35,
    'is_featured' => 0,
    'is_bestseller' => 0,
    'is_trending' => 0,
    'meta_title' => null,
    'meta_description' => null,
    'meta_keywords' => null,
    'variants' => null,
    'variations' => null,
    'home_sections' => [],
    'operation_mode' => null,
    'current_rating' => null,
    'operating_voltage' => null,
    'connector_type' => null,
    'power' => null,
    'material' => null,
    'weight' => null,
    'dimensions' => null,
    'rating' => 0,
    'related_products' => [],
];

echo "=== TESTING API ENDPOINT WITH STREAM CONTEXT ===\n\n";
echo "URL: $url\n\n";

$payload = json_encode($data);
echo "Payload size: " . strlen($payload) . " bytes\n\n";

$context = stream_context_create([
    'http' => [
        'method' => 'POST',
        'header' => "Content-Type: application/json\r\n",
        'content' => $payload,
        'timeout' => 5,
    ]
]);

try {
    $response = file_get_contents($url, false, $context);
    echo "✅ API Response received\n\n";
    
    $decoded = json_decode($response, true);
    if ($decoded) {
        echo "Response data:\n";
        print_r($decoded);
        
        if (isset($decoded['success'])) {
            if ($decoded['success']) {
                echo "\n✅ SUCCESS - Product created!\n";
                echo "Product ID: " . ($decoded['id'] ?? 'N/A') . "\n";
            } else {
                echo "\n❌ FAILED\n";
                echo "Message: " . ($decoded['message'] ?? 'Unknown error') . "\n";
            }
        }
    } else {
        echo "❌ Invalid JSON response\n";
        echo "Raw response:\n" . $response . "\n";
    }
} catch (Exception $e) {
    echo "❌ Error: " . $e->getMessage() . "\n";
}
?>
