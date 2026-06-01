<?php
require 'backend/config.php';
$conn = getDBConnection();

echo "=== TESTING PRODUCT INSERT WITH VALID CATEGORY ===\n\n";

$testData = [
    'category_id' => 10,  // Use valid category ID
    'subcategory_id' => null,
    'brand_id' => null,
    'brand_name' => 'Test Brand',
    'brand_logo' => null,
    'name' => 'Test Product with Valid Category',
    'slug' => 'test-product-' . time(),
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

// First check if category exists
$catCheck = $conn->query("SELECT id, name FROM categories WHERE id = 10");
if ($catCheck && $catCheck->num_rows > 0) {
    $cat = $catCheck->fetch_assoc();
    echo "✅ Category found: ID=" . $cat['id'] . ", Name=" . $cat['name'] . "\n\n";
} else {
    echo "❌ Category ID 10 not found!\n";
    exit;
}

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
    echo "Product Name: " . $testData['name'] . "\n";
    
    // Verify it was saved
    $verify = $conn->query("SELECT * FROM products WHERE id=$lastId");
    if ($verify && $verify->num_rows > 0) {
        echo "✅ Verified product saved in DB!\n";
    }
} else {
    echo "❌ Insert failed: " . $stmt->error . "\n";
}
?>
