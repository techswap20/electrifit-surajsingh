<?php
/**
 * Product Images API
 * Fresh endpoint to fetch product gallery images without OPcache interference
 */
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Cache-Control: no-cache, no-store, must-revalidate');
header('Pragma: no-cache');
header('Expires: 0');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit();
}

require '../config.php';
$conn = getDBConnection();

// Get product ID from query parameter
$product_id = intval($_GET['id'] ?? 0);
if ($product_id <= 0) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Missing or invalid product ID']);
    exit();
}

// Fetch product with images
$product_sql = "SELECT p.*, c.name as category_name 
                FROM products p 
                LEFT JOIN categories c ON p.category_id=c.id 
                WHERE p.id=$product_id LIMIT 1";

$result = $conn->query($product_sql);
if (!$result || $result->num_rows === 0) {
    http_response_code(404);
    echo json_encode(['success' => false, 'message' => 'Product not found']);
    exit();
}

$product = $result->fetch_assoc();

// Fetch all gallery images
$images = [];
$images_sql = "SELECT image_url FROM product_images WHERE product_id=$product_id ORDER BY display_order ASC";
$images_result = $conn->query($images_sql);
if ($images_result) {
    while ($img_row = $images_result->fetch_assoc()) {
        $images[] = normalize_image_url($img_row['image_url']);
    }
}

// Return product with images array
echo json_encode([
    'success' => true,
    'data' => [
        'id' => $product['id'],
        'name' => $product['name'],
        'image' => normalize_image_url($product['image'] ?? ''),
        'images' => !empty($images) ? $images : ((!empty($product['image'])) ? [normalize_image_url($product['image'])] : []),
        'images_count' => count($images),
        'category_name' => $product['category_name']
    ]
], JSON_UNESCAPED_SLASHES);
?>
