<?php
// Test what the API returns when we POST a product

$url = 'http://127.0.0.1:8000/backend/api/products.php';

$data = [
    'category_id' => 10,
    'subcategory_id' => null,
    'brand_id' => null,
    'brand_name' => 'Test Brand 3',
    'brand_logo' => null,
    'name' => 'Test Product 3 - Via API',
    'slug' => 'test-product-3-' . time(),
    'sku' => 'TEST-SKU-3-' . time(),
    'description' => 'Test Description 3',
    'price' => 299.99,
    'compare_price' => null,
    'cost' => null,
    'stock' => 25,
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

echo "=== TESTING API ENDPOINT ===\n\n";
echo "URL: $url\n";
echo "Method: POST\n";
echo "Content-Type: application/json\n\n";
echo "Sending data:\n";
print_r($data);
echo "\n";

$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, $url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));
curl_setopt($ch, CURLOPT_TIMEOUT, 5);

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$error = curl_error($ch);
curl_close($ch);

echo "HTTP Status: $httpCode\n\n";

if ($error) {
    echo "❌ CURL Error: $error\n";
} else {
    echo "Response:\n";
    $decoded = json_decode($response, true);
    if ($decoded) {
        print_r($decoded);
        if ($decoded['success']) {
            echo "\n✅ SUCCESS - Product ID: " . $decoded['id'] . "\n";
        } else {
            echo "\n❌ FAILED - Message: " . $decoded['message'] . "\n";
        }
    } else {
        echo "Raw response:\n" . $response . "\n";
    }
}
?>
