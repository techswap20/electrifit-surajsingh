<?php
error_reporting(E_ALL);
ini_set('display_errors', '1');

require 'backend/config.php';
$conn = getDBConnection();

// Check if products table exists
echo "=== DATABASE CONNECTION TEST ===\n\n";

$result = $conn->query('SELECT COUNT(*) as cnt FROM products');
if ($result) {
    $row = $result->fetch_assoc();
    echo "✅ Database connected\n";
    echo "Total products in DB: " . $row['cnt'] . "\n\n";
} else {
    echo "❌ Database error: " . $conn->error . "\n";
    exit;
}

// Try to insert a test product
echo "=== ATTEMPTING TO INSERT TEST PRODUCT ===\n\n";

$testData = [
    'category_id' => 1,
    'subcategory_id' => null,
    'brand_id' => null,
    'brand_name' => 'Test Brand',
    'brand_logo' => null,
    'name' => 'Test Product',
    'slug' => 'test-product',
    'sku' => 'TEST-SKU-' . time(),
    'description' => 'Test Description',
    'price' => 99.99,
    'compare_price' => null,
    'cost' => null,
    'stock' => 10,
    'is_featured' => 0,
    'is_bestseller' => 0,
    'is_trending' => 0,
    'meta_title' => null,
    'meta_description' => null,
    'meta_keywords' => null,
    'variants' => null,
    'variations' => null,
    'home_sections' => null,
    'operation_mode' => null,
    'current_rating' => null,
    'operating_voltage' => null,
    'connector_type' => null,
    'power' => null,
    'material' => null,
    'weight' => null,
    'dimensions' => null,
    'rating' => 0,
    'related_products' => null,
];

$stmt = $conn->prepare(
    "INSERT INTO products
     (category_id,subcategory_id,brand_id,brand_name,brand_logo,name,slug,sku,description,
      price,compare_price,cost,stock,is_featured,is_bestseller,is_trending,
      meta_title,meta_description,meta_keywords,variants,variations,home_sections,
      operation_mode,current_rating,operating_voltage,connector_type,power,material,weight,dimensions,rating,related_products)
     VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)"
);

if (!$stmt) {
    echo "❌ Prepare failed: " . $conn->error . "\n";
    exit;
}

$stmt->bind_param('iiissssssdddiiiissssssssssssssds',
    $testData['category_id'],
    $testData['subcategory_id'],
    $testData['brand_id'],
    $testData['brand_name'],
    $testData['brand_logo'],
    $testData['name'],
    $testData['slug'],
    $testData['sku'],
    $testData['description'],
    $testData['price'],
    $testData['compare_price'],
    $testData['cost'],
    $testData['stock'],
    $testData['is_featured'],
    $testData['is_bestseller'],
    $testData['is_trending'],
    $testData['meta_title'],
    $testData['meta_description'],
    $testData['meta_keywords'],
    $testData['variants'],
    $testData['variations'],
    $testData['home_sections'],
    $testData['operation_mode'],
    $testData['current_rating'],
    $testData['operating_voltage'],
    $testData['connector_type'],
    $testData['power'],
    $testData['material'],
    $testData['weight'],
    $testData['dimensions'],
    $testData['rating'],
    $testData['related_products']
);

if ($stmt->execute()) {
    $lastId = $stmt->insert_id;
    echo "✅ Product inserted successfully! ID: " . $lastId . "\n";
    
    // Verify it was saved
    $verify = $conn->query("SELECT * FROM products WHERE id=$lastId");
    if ($verify && $verify->num_rows > 0) {
        $row = $verify->fetch_assoc();
        echo "✅ Verified product saved in DB: " . $row['name'] . "\n";
    }
} else {
    echo "❌ Insert failed: " . $stmt->error . "\n";
}
?>
