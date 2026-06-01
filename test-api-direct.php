<?php
require 'backend/config.php';
$conn = getDBConnection();

echo "=== DIRECT API TEST - CREATE PRODUCT ===\n\n";

// Simulate what the frontend sends
$input = [
    'category_id' => 10,
    'subcategory_id' => null,
    'brand_id' => null,
    'brand_name' => 'Test Brand 2',
    'brand_logo' => null,
    'name' => 'Test Product 2 - Direct API Test',
    'slug' => 'test-product-2-' . time(),
    'sku' => 'TEST-SKU-2-' . time(),
    'description' => 'Test Description 2',
    'price' => 199.99,
    'compare_price' => null,
    'cost' => null,
    'stock' => 15,
    'is_featured' => 0,
    'is_bestseller' => 0,
    'is_trending' => 0,
    'meta_title' => 'Test Meta',
    'meta_description' => 'Test Description',
    'meta_keywords' => 'test',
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

echo "Input data:\n";
print_r($input);
echo "\n\n";

// Simulate extractFields function (from products.php)
function extractFields($input) {
    $name = $input['name'] ?? '';
    return [
        'category_id'        => isset($input['category_id'])    ? intval($input['category_id'])  : 0,
        'subcategory_id'     => (isset($input['subcategory_id']) && $input['subcategory_id']!=='') ? intval($input['subcategory_id']) : null,
        'brand_id'           => (isset($input['brand_id'])       && $input['brand_id']!=='')       ? intval($input['brand_id'])       : null,
        'brand_name'         => strval($input['brand_name'] ?? ''),
        'brand_logo'         => strval($input['brand_logo'] ?? ''),
        'name'               => strval($name),
        'slug'               => strval($input['slug'] ?? ''),
        'sku'                => strval($input['sku'] ?? ''),
        'description'        => strval($input['description'] ?? ''),
        'price'              => floatval($input['price'] ?? 0),
        'compare_price'      => $input['compare_price'] ? floatval($input['compare_price']) : null,
        'cost'               => $input['cost'] ? floatval($input['cost']) : null,
        'stock'              => intval($input['stock'] ?? 0),
        'is_featured'        => intval($input['is_featured'] ?? 0),
        'is_bestseller'      => intval($input['is_bestseller'] ?? 0),
        'is_trending'        => intval($input['is_trending'] ?? 0),
        'meta_title'         => strval($input['meta_title'] ?? ''),
        'meta_description'   => strval($input['meta_description'] ?? ''),
        'meta_keywords'      => strval($input['meta_keywords'] ?? ''),
        'variants_json'      => $input['variants'] ? json_encode($input['variants']) : null,
        'variations_json'    => $input['variations'] ? json_encode($input['variations']) : null,
        'home_sections_json' => $input['home_sections'] ? json_encode($input['home_sections']) : null,
        'operation_mode'     => strval($input['operation_mode'] ?? ''),
        'current_rating'     => strval($input['current_rating'] ?? ''),
        'operating_voltage'  => strval($input['operating_voltage'] ?? ''),
        'connector_type'     => strval($input['connector_type'] ?? ''),
        'power'              => strval($input['power'] ?? ''),
        'material'           => strval($input['material'] ?? ''),
        'weight'             => strval($input['weight'] ?? ''),
        'dimensions'         => strval($input['dimensions'] ?? ''),
        'rating'             => floatval($input['rating'] ?? 0),
        'related_products_json' => $input['related_products'] ? json_encode($input['related_products']) : null,
    ];
}

$f = extractFields($input);
echo "Extracted fields:\n";
echo "Category ID: " . $f['category_id'] . " (type: " . gettype($f['category_id']) . ")\n";
echo "Name: " . $f['name'] . "\n";
echo "SKU: " . $f['sku'] . "\n";
echo "Price: " . $f['price'] . "\n";
echo "Stock: " . $f['stock'] . "\n\n";

// Test insert
echo "Attempting INSERT...\n\n";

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
    $f['category_id'],
    $f['subcategory_id'],
    $f['brand_id'],
    $f['brand_name'],
    $f['brand_logo'],
    $f['name'],
    $f['slug'],
    $f['sku'],
    $f['description'],
    $f['price'],
    $f['compare_price'],
    $f['cost'],
    $f['stock'],
    $f['is_featured'],
    $f['is_bestseller'],
    $f['is_trending'],
    $f['meta_title'],
    $f['meta_description'],
    $f['meta_keywords'],
    $f['variants_json'],
    $f['variations_json'],
    $f['home_sections_json'],
    $f['operation_mode'],
    $f['current_rating'],
    $f['operating_voltage'],
    $f['connector_type'],
    $f['power'],
    $f['material'],
    $f['weight'],
    $f['dimensions'],
    $f['rating'],
    $f['related_products_json']
);

if ($stmt->execute()) {
    $lastId = $stmt->insert_id;
    echo "✅ Product inserted successfully! ID: " . $lastId . "\n";
    
    // Verify it was saved
    $verify = $conn->query("SELECT id, name, category_id, price, stock FROM products WHERE id=$lastId");
    if ($verify && $verify->num_rows > 0) {
        $row = $verify->fetch_assoc();
        echo "✅ Verified in database:\n";
        echo "   ID: " . $row['id'] . "\n";
        echo "   Name: " . $row['name'] . "\n";
        echo "   Category ID: " . $row['category_id'] . "\n";
        echo "   Price: " . $row['price'] . "\n";
        echo "   Stock: " . $row['stock'] . "\n";
    }
} else {
    echo "❌ Insert failed: " . $stmt->error . "\n";
}
?>
