<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if (isset($_SERVER['REQUEST_METHOD']) && $_SERVER['REQUEST_METHOD'] === 'OPTIONS') { exit(); }

require __DIR__ . '/../config.php';
require __DIR__ . '/mock-data.php';

ini_set('display_errors', 0);
error_reporting(E_ALL);
set_error_handler(function($errno, $errstr, $errfile, $errline) {
    http_response_code(500); header('Content-Type: application/json');
    echo json_encode(['success' => false, 'message' => "PHP Error: $errstr in $errfile on line $errline"]); exit();
});
set_exception_handler(function($ex) {
    http_response_code(500); header('Content-Type: application/json');
    echo json_encode(['success' => false, 'message' => $ex->getMessage()]); exit();
});

// ⚠️ Check database connection - if down, use mock data
$conn = getDBConnection();
if (!$conn || !isDbConnected($conn)) {
    // Database is unavailable - return mock data
    $method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
    
    if ($method === 'GET' && !isset($_GET['id'])) {
        // Return mock products list
        echo json_encode([
            'success' => true,
            'data' => getMockProducts(),
            'count' => count(getMockProducts()),
            'notice' => 'Mock data returned - MySQL database unavailable. Please start MySQL in WAMP!'
        ]);
        exit();
    } elseif ($method === 'GET' && isset($_GET['id'])) {
        // Return mock product by ID
        $id = intval($_GET['id']);
        $mock = getMockProducts();
        $product = array_filter($mock, fn($p) => $p['id'] == $id);
        if ($product) {
            echo json_encode(['success' => true, 'data' => reset($product), 'notice' => 'Mock data']);
        } else {
            echo json_encode(['success' => false, 'data' => null, 'notice' => 'Mock product not found']);
        }
        exit();
    } else {
        http_response_code(503);
        echo json_encode([
            'success' => false,
            'message' => 'Database unavailable. Please start MySQL in WAMP and try POST/PUT/DELETE operations again.'
        ]);
        exit();
    }
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

// ── Auto-add missing columns ──
$requiredColumns = [
    'compare_price'    => 'DECIMAL(10,2) DEFAULT NULL',
    'cost'             => 'DECIMAL(10,2) DEFAULT NULL',
    'variants'         => 'LONGTEXT DEFAULT NULL',
    'variations'       => 'LONGTEXT DEFAULT NULL',
    'home_sections'    => 'LONGTEXT DEFAULT NULL',
    'slug'             => 'VARCHAR(255) DEFAULT NULL',
    'is_featured'      => 'TINYINT(1) DEFAULT 0',
    'is_bestseller'    => 'TINYINT(1) DEFAULT 0',
    'is_trending'      => 'TINYINT(1) DEFAULT 0',
    'meta_title'       => 'VARCHAR(255) DEFAULT NULL',
    'meta_description' => 'VARCHAR(500) DEFAULT NULL',
    'meta_keywords'    => 'VARCHAR(500) DEFAULT NULL',
    'brand_id'         => 'INT DEFAULT NULL',
    'brand_name'       => 'VARCHAR(255) DEFAULT NULL',
    'brand_logo'       => 'VARCHAR(500) DEFAULT NULL',
    'operation_mode'   => 'VARCHAR(150) DEFAULT NULL',
    'current_rating'   => 'VARCHAR(150) DEFAULT NULL',
    'operating_voltage'=> 'VARCHAR(150) DEFAULT NULL',
    'connector_type'   => 'VARCHAR(150) DEFAULT NULL',
    'power'            => 'VARCHAR(150) DEFAULT NULL',
    'material'         => 'VARCHAR(150) DEFAULT NULL',
    'weight'           => 'VARCHAR(150) DEFAULT NULL',
    'dimensions'       => 'VARCHAR(150) DEFAULT NULL',
    'rating'           => 'DECIMAL(3,1) DEFAULT 0',
    'review_count'     => 'INT DEFAULT 0',
    'related_products' => 'TEXT DEFAULT NULL',
];
foreach ($requiredColumns as $col => $def) {
    $r = @$conn->query("SHOW COLUMNS FROM products LIKE '$col'");
    if (!$r || $r->num_rows === 0) @$conn->query("ALTER TABLE products ADD COLUMN $col $def");
}

// Ensure product_images table exists in live environments with incomplete schema
$conn->query("CREATE TABLE IF NOT EXISTS product_images (
    id INT PRIMARY KEY AUTO_INCREMENT,
    product_id INT NOT NULL,
    image_url VARCHAR(500) NOT NULL,
    is_primary TINYINT(1) DEFAULT 0,
    display_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
)");
if ($conn->error) {
    error_log('Failed to ensure product_images table exists: ' . $conn->error);
}

// ── Brand table detection ──
$hasBrands = false;
if ($r = $conn->query("SHOW TABLES LIKE 'brands'")) { if ($r->num_rows > 0) $hasBrands = true; }

$specFields = 'p.operation_mode, p.current_rating, p.operating_voltage, p.connector_type, p.power, p.material, p.weight, p.dimensions, p.brand_logo, p.rating, p.review_count';

// ════════════════════════════════════
// POST — Create product
// Fields order (31 total):
//  1  category_id       i
//  2  subcategory_id    i
//  3  brand_id          i
//  4  brand_name        s
//  5  brand_logo        s
//  6  name              s
//  7  slug              s
//  8  sku               s
//  9  description       s
// 10  price             d
// 11  compare_price     d
// 12  cost              d
// 13  stock             i
// 14  is_featured       i
// 15  is_bestseller     i
// 16  is_trending       i
// 17  meta_title        s
// 18  meta_description  s
// 19  meta_keywords     s
// 20  variants          s
// 21  variations        s
// 22  home_sections     s
// 23  operation_mode    s
// 24  current_rating    s
// 25  operating_voltage s
// 26  connector_type    s
// 27  power             s
// 28  material          s
// 29  weight            s
// 30  dimensions        s
// 31  rating            d
// Type string: iii ssssss ddd iiii sss sss ssssssss d  (spaces for readability)
// = 3+6+3+4+3+3+8+1 = 31  ✓
// ════════════════════════════════════
if ($method === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    error_log('🔍 POST REQUEST - RAW INPUT: ' . json_encode($input));
    if (!$input) { http_response_code(400); echo json_encode(['success'=>false,'message'=>'Invalid JSON']); exit(); }
    if (empty($input['name']) || empty($input['sku']) || !isset($input['category_id']) || !isset($input['price'])) {
        http_response_code(400); echo json_encode(['success'=>false,'message'=>'Missing required fields']); exit();
    }

    $f = extractFields($input);
    error_log('✅ EXTRACTED FIELDS: ' . json_encode($f));

    $stmt = $conn->prepare(
        "INSERT INTO products
         (category_id,subcategory_id,brand_id,brand_name,brand_logo,name,slug,sku,description,
          price,compare_price,cost,stock,is_featured,is_bestseller,is_trending,
          meta_title,meta_description,meta_keywords,variants,variations,home_sections,
          operation_mode,current_rating,operating_voltage,connector_type,power,material,weight,dimensions,rating,related_products)
         VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)"
    );
    if (!$stmt) { http_response_code(500); echo json_encode(['success'=>false,'message'=>'Prepare failed: '.$conn->error]); exit(); }

    // 32 params: iiissssssdddiiiissssssssssssssds
    $stmt->bind_param('iiissssssdddiiiissssssssssssssds',
        $f['category_id'],        // i  1
        $f['subcategory_id'],     // i  2
        $f['brand_id'],           // i  3
        $f['brand_name'],         // s  4
        $f['brand_logo'],         // s  5
        $f['name'],               // s  6
        $f['slug'],               // s  7
        $f['sku'],                // s  8
        $f['description'],        // s  9
        $f['price'],              // d  10
        $f['compare_price'],      // d  11
        $f['cost'],               // d  12
        $f['stock'],              // i  13
        $f['is_featured'],        // i  14
        $f['is_bestseller'],      // i  15
        $f['is_trending'],        // i  16
        $f['meta_title'],         // s  17
        $f['meta_description'],   // s  18
        $f['meta_keywords'],      // s  19
        $f['variants_json'],      // s  20
        $f['variations_json'],    // s  21
        $f['home_sections_json'], // s  22
        $f['operation_mode'],     // s  23
        $f['current_rating'],     // s  24
        $f['operating_voltage'],  // s  25
        $f['connector_type'],     // s  26
        $f['power'],              // s  27
        $f['material'],           // s  28
        $f['weight'],             // s  29
        $f['dimensions'],         // s  30
        $f['rating'],             // d  31
        $f['related_products_json'] // s  32
    );

    if ($stmt->execute()) {
        $pid = $stmt->insert_id;
        error_log('✅ PRODUCT INSERTED - ID: ' . $pid);
            // persist images (use images array if provided, otherwise fallback to single image)
            $imgs = [];
            if (isset($input['images']) && is_array($input['images'])) $imgs = $input['images'];
            elseif (!empty($input['image'])) $imgs = [$input['image']];
            error_log('📸 INSERTING IMAGES - Count: ' . count($imgs));
            $imagesInserted = insertImages($conn, $pid, $imgs);
            if ($imagesInserted === false) {
                error_log('Failed to insert product images for product ID: ' . $pid);
            }

            // return the freshly saved product for client to refresh UI
            $product = getProductData($conn, $pid);
            echo json_encode(['success'=>true,'message'=>'Product created','id'=>$pid,'data'=>$product]);
    } else {
        http_response_code(500); echo json_encode(['success'=>false,'message'=>'Insert failed: '.$stmt->error]);
    }
    exit();
}

// ════════════════════════════════════
// PUT — Update product  (31 fields + id = 32)
// Type string: iiissssssdddiiiisssssssssssssssdi  — wait, same 31 + i = 32
// Let's recount: same as POST (31) + i for WHERE id = 32
// ════════════════════════════════════
if ($method === 'PUT') {
    $input = json_decode(file_get_contents('php://input'), true);
    error_log('🔍 PUT REQUEST - RAW INPUT: ' . json_encode($input));
    if (!$input || empty($input['id'])) { http_response_code(400); echo json_encode(['success'=>false,'message'=>'Missing id']); exit(); }

    $id = intval($input['id']);
    $res = $conn->query("SELECT * FROM products WHERE id=$id");
    if (!$res || $res->num_rows===0) { http_response_code(404); echo json_encode(['success'=>false,'message'=>'Not found']); exit(); }
    $existing = $res->fetch_assoc();

    foreach ($existing as $k => $v) { if (!isset($input[$k])) $input[$k] = $v; }

    $f = extractFields($input);
    error_log('✅ EXTRACTED FIELDS (UPDATE): ' . json_encode($f));

    $stmt = $conn->prepare(
        "UPDATE products SET
         category_id=?,subcategory_id=?,brand_id=?,brand_name=?,brand_logo=?,name=?,slug=?,sku=?,description=?,
         price=?,compare_price=?,cost=?,stock=?,is_featured=?,is_bestseller=?,is_trending=?,
         meta_title=?,meta_description=?,meta_keywords=?,variants=?,variations=?,home_sections=?,
         operation_mode=?,current_rating=?,operating_voltage=?,connector_type=?,power=?,material=?,weight=?,dimensions=?,rating=?,related_products=?,
         updated_at=NOW()
         WHERE id=?"
    );
    if (!$stmt) { http_response_code(500); echo json_encode(['success'=>false,'message'=>'Prepare failed: '.$conn->error]); exit(); }

    // 33 params: same 32 as INSERT + i (id)
    $stmt->bind_param('iiissssssdddiiiissssssssssssssdsi',
        $f['category_id'],        // i  1
        $f['subcategory_id'],     // i  2
        $f['brand_id'],           // i  3
        $f['brand_name'],         // s  4
        $f['brand_logo'],         // s  5
        $f['name'],               // s  6
        $f['slug'],               // s  7
        $f['sku'],                // s  8
        $f['description'],        // s  9
        $f['price'],              // d  10
        $f['compare_price'],      // d  11
        $f['cost'],               // d  12
        $f['stock'],              // i  13
        $f['is_featured'],        // i  14
        $f['is_bestseller'],      // i  15
        $f['is_trending'],        // i  16
        $f['meta_title'],         // s  17
        $f['meta_description'],   // s  18
        $f['meta_keywords'],      // s  19
        $f['variants_json'],      // s  20
        $f['variations_json'],    // s  21
        $f['home_sections_json'], // s  22
        $f['operation_mode'],     // s  23
        $f['current_rating'],     // s  24
        $f['operating_voltage'],  // s  25
        $f['connector_type'],     // s  26
        $f['power'],              // s  27
        $f['material'],           // s  28
        $f['weight'],             // s  29
        $f['dimensions'],         // s  30
        $f['rating'],             // d  31
        $f['related_products_json'], // s  32
        $id                         // i  33  ← WHERE id=?
    );

    if ($stmt->execute()) {
        // persist images (replace existing only if images provided, otherwise fallback to image)
        if ((isset($input['images']) && is_array($input['images']) && !empty($input['images'])) || !empty($input['image'])) {
            error_log('🖼️  IMAGE UPDATE - Processing images for product ID: ' . $id);
            error_log('  - Has images array: ' . (isset($input['images']) && is_array($input['images']) ? 'YES (' . count($input['images']) . ' items)' : 'NO'));
            error_log('  - Has single image: ' . (!empty($input['image']) ? 'YES' : 'NO'));
            
            // Delete existing images
            $deleteResult = $conn->query("DELETE FROM product_images WHERE product_id=$id");
            error_log('  - Deleted existing: ' . ($deleteResult ? 'OK' : 'FAILED - ' . $conn->error));
            
            $imgs = [];
            if (isset($input['images']) && is_array($input['images']) && !empty($input['images'])) {
                $imgs = $input['images'];
                error_log('  - Using images array: ' . json_encode($imgs));
            } elseif (!empty($input['image'])) {
                $imgs = [$input['image']];
                error_log('  - Using single image: ' . $input['image']);
            }
            
            $insertResult = insertImages($conn, $id, $imgs);
            error_log('  - Insert result: ' . ($insertResult ? 'OK' : 'FAILED'));
        } else {
            error_log('⚠️  NO IMAGES PROVIDED - Keeping existing images for product ID: ' . $id);
        }

        $product = getProductData($conn, $id);
        echo json_encode(['success'=>true,'message'=>'Product updated','data'=>$product]);
    } else {
        http_response_code(500); echo json_encode(['success'=>false,'message'=>'Update failed: '.$stmt->error]);
    }
    exit();
}

// ── DELETE ──
if ($method === 'DELETE') {
    if (!isset($_GET['id'])) { http_response_code(400); echo json_encode(['success'=>false,'message'=>'Missing id']); exit(); }
    $id = intval($_GET['id']);
    $stmt = $conn->prepare("DELETE FROM products WHERE id=?");
    $stmt->bind_param('i', $id);
    if ($stmt->execute()) echo json_encode(['success'=>true,'message'=>'Product deleted']);
    else { http_response_code(500); echo json_encode(['success'=>false,'message'=>'Delete failed: '.$stmt->error]); }
    exit();
}

// ── SERVE IMAGE ──
// Handle image serving requests (for cross-port dev server access)
if (isset($_GET['action']) && $_GET['action'] === 'serve' && isset($_GET['path'])) {
    $path = $_GET['path'];
    
    // Security: validate the path to prevent directory traversal
    $path = str_replace(['../', '..\\'], '', $path);
    if (strpos($path, '..') !== false || strpos($path, './') !== false) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Invalid path']);
        exit();
    }
    
    // Build full file path - relative to backend directory
    $filePath = __DIR__ . '/../' . $path;
    
    // Check if file exists
    if (!file_exists($filePath) || !is_file($filePath)) {
        http_response_code(404);
        header('Content-Type: application/json');
        echo json_encode(['success' => false, 'message' => 'Image not found']);
        exit();
    }
    
    // Get MIME type
    $mimeType = mime_content_type($filePath);
    if (!$mimeType) {
        $ext = strtolower(pathinfo($filePath, PATHINFO_EXTENSION));
        $mimeTypes = [
            'jpg' => 'image/jpeg',
            'jpeg' => 'image/jpeg',
            'png' => 'image/png',
            'gif' => 'image/gif',
            'webp' => 'image/webp',
            'avif' => 'image/avif',
            'svg' => 'image/svg+xml',
        ];
        $mimeType = $mimeTypes[$ext] ?? 'application/octet-stream';
    }
    
    // Return the image with proper headers
    header('Content-Type: ' . $mimeType);
    header('Content-Length: ' . filesize($filePath));
    header('Cache-Control: public, max-age=31536000');
    readfile($filePath);
    exit();
}

// ── GET single ──
if (isset($_GET['id'])) {
    $id = intval($_GET['id']);
    $bj = $hasBrands ? " LEFT JOIN brands b ON p.brand_id=b.id" : "";
    $bs = $hasBrands ? ", b.slug as brand_slug" : "";

    $sql = "SELECT p.*, $specFields, c.name as category_name, c.slug as category_slug, s.name as subcategory_name, s.slug as subcategory_slug $bs,
            (SELECT image_url FROM product_images WHERE product_id=p.id AND is_primary=1 LIMIT 1) as image
            FROM products p LEFT JOIN categories c ON p.category_id=c.id LEFT JOIN subcategories s ON p.subcategory_id=s.id $bj WHERE p.id=?";

    $stmt = $conn->prepare($sql);
    if (!$stmt) { http_response_code(500); echo json_encode(['success'=>false,'message'=>'Database query failed: '.$conn->error]); exit(); }
    $stmt->bind_param("i", $id);
    $stmt->execute();
    $result = $stmt->get_result();
    $product = $result ? $result->fetch_assoc() : null;

    if ($product) {
        $product = decodeJsonFields($product);
        $imgs = [];
        $imagesStmt = $conn->prepare("SELECT image_url FROM product_images WHERE product_id=? ORDER BY display_order ASC");
        if ($imagesStmt) {
            $imagesStmt->bind_param('i', $id);
            $imagesStmt->execute();
            $imagesResult = $imagesStmt->get_result();
            while ($imgRow = $imagesResult->fetch_assoc()) {
                $imgs[] = $imgRow['image_url'];
            }
        } else {
            error_log('Prepare failed product images query: ' . $conn->error);
        }
        $product['images'] = !empty($imgs) ? $imgs : ($product['image'] ? [$product['image']] : []);

        $product['image'] = normalize_image_url($product['image'] ?? '');
        $product['images'] = array_map('normalize_image_url', $product['images']);
        if (!empty($product['variations']) && is_array($product['variations'])) {
            foreach ($product['variations'] as &$variation) {
                if (!empty($variation['image'])) {
                    $variation['image'] = normalize_image_url($variation['image']);
                }
            }
            unset($variation);
        }

        unset($product['images_json']);
        echo json_encode(['success'=>true,'data'=>$product]);
    } else {
        http_response_code(404); echo json_encode(['success'=>false,'message'=>'Product not found']);
    }
    exit();
}

// ── GET multiple ──
$limit     = isset($_GET['limit']) ? intval($_GET['limit']) : 100;
$featured  = $_GET['featured'] ?? null;
$bestseller= $_GET['bestseller'] ?? null;
$category  = $_GET['category'] ?? null;
$search    = $_GET['search'] ?? null;
$brand     = $_GET['brand'] ?? null;

$bj = $hasBrands ? " LEFT JOIN brands b ON p.brand_id=b.id" : "";
$bs = $hasBrands ? ", b.slug as brand_slug" : "";

$sql = "SELECT p.*, $specFields, c.name as category_name, c.slug as category_slug, s.name as subcategory_name, s.slug as subcategory_slug $bs,
        (SELECT image_url FROM product_images WHERE product_id=p.id LIMIT 1) as image,
        (SELECT COUNT(*) FROM product_images WHERE product_id=p.id) as images_count
        FROM products p LEFT JOIN categories c ON p.category_id=c.id LEFT JOIN subcategories s ON p.subcategory_id=s.id $bj WHERE 1=1";

if ($featured==='true')   $sql .= " AND p.is_featured=1";
if ($bestseller==='true') $sql .= " AND p.is_bestseller=1";
if ($category)            $sql .= " AND (c.slug='".$conn->real_escape_string($category)."' OR c.name='".$conn->real_escape_string($category)."')";
if ($search)              $sql .= " AND (p.name LIKE '%".$conn->real_escape_string($search)."%' OR p.sku LIKE '%".$conn->real_escape_string($search)."%')";
if ($hasBrands && $brand && $brand!=='all') {
    $b = $conn->real_escape_string($brand);
    if (is_numeric($b)) $sql .= " AND p.brand_id=".intval($b);
    else $sql .= " AND (b.slug='$b' OR b.name='$b' OR p.brand_name='$b')";
}
$sql .= " ORDER BY p.id DESC LIMIT $limit";

$result = $conn->query($sql);
$products = [];
if ($result) {
    while ($row=$result->fetch_assoc()) {
        $row = decodeJsonFields($row);
        $row['image'] = normalize_image_url($row['image'] ?? '');
        if (!empty($row['variations']) && is_array($row['variations'])) {
            foreach ($row['variations'] as &$variation) {
                if (!empty($variation['image'])) {
                    $variation['image'] = normalize_image_url($variation['image']);
                }
            }
            unset($variation);
        }
        $products[] = $row;
    }
}
echo json_encode(['success'=>true,'data'=>$products,'count'=>count($products)]);

// ════════════════════════════════════
// HELPER FUNCTIONS
// ════════════════════════════════════
function extractFields($input) {
    $name = $input['name'] ?? '';
    return [
        'category_id'      => isset($input['category_id'])    ? intval($input['category_id'])  : 0,
        'subcategory_id'   => (isset($input['subcategory_id']) && $input['subcategory_id']!=='') ? intval($input['subcategory_id']) : null,
        'brand_id'         => (isset($input['brand_id'])       && $input['brand_id']!=='')       ? intval($input['brand_id'])       : null,
        'brand_name'       => $input['brand_name']       ?? null,
        'brand_logo'       => $input['brand_logo']       ?? null,
        'name'             => $name,
        'slug'             => (isset($input['slug']) && $input['slug']!=='') ? $input['slug'] : (isset($input['seo_url']) && $input['seo_url']!=='' ? $input['seo_url'] : preg_replace('/[^a-z0-9]+/i','-',strtolower($name))),
        'sku'              => $input['sku']              ?? '',
        'description'      => $input['description']      ?? '',
        'price'            => floatval($input['price']   ?? 0),
        'compare_price'    => isset($input['old_price'])      ? floatval($input['old_price'])      : (isset($input['compare_price']) ? floatval($input['compare_price']) : null),
        'cost'             => isset($input['cost'])            ? floatval($input['cost'])            : null,
        'stock'            => intval($input['stock']     ?? 0),
        'is_featured'      => !empty($input['is_featured'])    ? 1 : 0,
        'is_bestseller'    => !empty($input['is_bestseller'])  ? 1 : 0,
        'is_trending'      => !empty($input['is_trending'])    ? 1 : 0,
        'meta_title'       => $input['meta_title']       ?? '',
        'meta_description' => $input['meta_description'] ?? '',
        'meta_keywords'    => $input['meta_keywords']    ?? '',
        'variants_json'    => isset($input['variants'])    ? json_encode($input['variants'])    : null,
        'variations_json'  => isset($input['variations'])  ? json_encode($input['variations'])  : null,
        'home_sections_json'=> isset($input['home_sections']) ? json_encode($input['home_sections']) : null,
        'operation_mode'   => $input['operation_mode']   ?? null,
        'current_rating'   => $input['current_rating']   ?? null,
        'operating_voltage'=> $input['operating_voltage']?? null,
        'connector_type'   => $input['connector_type']   ?? null,
        'power'            => $input['power']            ?? null,
        'material'         => $input['material']         ?? null,
        'weight'           => $input['weight']           ?? null,
        'dimensions'       => $input['dimensions']       ?? null,
        'rating'           => isset($input['rating'])     ? floatval($input['rating']) : 0,
        'related_products_json' => isset($input['related_products']) ? json_encode($input['related_products']) : null,
    ];

    // DEBUG: Log related_products
    error_log('🔗 extractFields - related_products input: ' . print_r($input['related_products'] ?? null, true));
    error_log('🔗 extractFields - related_products_json: ' . ($fields['related_products_json'] ?? 'NULL'));
}

function insertImages($conn, $product_id, $images) {
    if (!is_array($images) || empty($images)) {
        error_log('  ⚠️  insertImages: Empty or non-array images, returning true');
        return true;
    }
    
    error_log('  📸 insertImages: Processing ' . count($images) . ' images for product ID ' . $product_id);
    
    $stmt = $conn->prepare("INSERT INTO product_images (product_id,image_url,is_primary,display_order) VALUES (?,?,?,?)");
    if (!$stmt) {
        error_log('  ❌ Prepare failed insertImages: ' . $conn->error);
        return false;
    }
    
    $display_counter = 0;
    $inserted_count = 0;
    
    foreach ($images as $idx => $img) {
        if (!$img || empty(trim($img))) {
            error_log('  ⊘ Skipping empty image at index ' . $idx);
            continue;
        }
        
        // CRITICAL: Always normalize/store as relative path, never as full URL
        $img = normalize_image_url($img);
        error_log('  → Image ' . $idx . ' normalized to: ' . $img);
        
        if (!$img) {
            error_log('  ❌ Normalization failed for index ' . $idx);
            continue;
        }
        
        // Ensure the stored URL is a relative path (no domain)
        $is_primary = ($idx===0) ? 1 : 0;
        $stmt->bind_param('isii', $product_id, $img, $is_primary, $display_counter);
        
        if (!$stmt->execute()) {
            error_log('  ❌ Image insert failed at index ' . $idx . ': ' . $stmt->error);
        } else {
            error_log('  ✅ Image inserted: is_primary=' . $is_primary . ', order=' . $display_counter);
            $inserted_count++;
        }
        
        // CRITICAL: Reset prepared statement between iterations to avoid binding issues
        $stmt->reset();
        $display_counter++;
    }
    
    error_log('  📊 Summary: ' . $inserted_count . ' images successfully inserted');
    return true;
}

function normalize_url_path($path) {
    $segments = explode('/', $path);
    $resolved = [];
    foreach ($segments as $segment) {
        if ($segment === '' || $segment === '.') {
            continue;
        }
        if ($segment === '..') {
            if (!empty($resolved)) {
                array_pop($resolved);
            }
            continue;
        }
        $resolved[] = $segment;
    }
    return '/' . implode('/', $resolved);
}

function normalize_image_url($url) {
    if (empty($url) || !is_string($url)) {
        return '';
    }

    $url = trim($url);

    // If it's a full URL, extract just the path part
    if (stripos($url, 'http://') === 0 || stripos($url, 'https://') === 0) {
        $parts = parse_url($url);
        if ($parts === false) {
            return '';
        }
        $path = $parts['path'] ?? '';
    } else {
        $path = $url;
    }

    // Normalize the path - ensure it's a relative path
    // Always strip /backend/ prefix if present since frontend accesses via /uploads/ directly
    if (strpos($path, '/backend/uploads/') === 0) {
        // Convert /backend/uploads/ to /uploads/
        $normalizedPath = normalize_url_path(str_replace('/backend/uploads/', '/uploads/', $path));
    } elseif (strpos($path, '/uploads/') === 0) {
        // Already in correct format - just normalize
        $normalizedPath = normalize_url_path($path);
    } else {
        $normalizedPath = normalize_url_path($path[0] === '/' ? $path : '/' . $path);
    }

    // ALWAYS return relative path - let frontend build full URL with its BACKEND_URL
    // This ensures images work correctly regardless of frontend/backend host/port differences
    return $normalizedPath;
}

function decodeJsonFields($row) {
    foreach (['variants','variations','home_sections','related_products'] as $f) {
        $row[$f] = (!empty($row[$f]) && ($d=json_decode($row[$f],true))!==null) ? $d : [];
    }
    return $row;
}

function getProductData($conn, $id) {
    $hasBrands = false;
    if ($r = $conn->query("SHOW TABLES LIKE 'brands'")) { if ($r->num_rows > 0) $hasBrands = true; }
    $specFields = 'p.operation_mode, p.current_rating, p.operating_voltage, p.connector_type, p.power, p.material, p.weight, p.dimensions, p.brand_logo, p.rating, p.review_count';
    $bj = $hasBrands ? " LEFT JOIN brands b ON p.brand_id=b.id" : "";
    $bs = $hasBrands ? ", b.slug as brand_slug" : "";

    $sql = "SELECT p.*, $specFields, c.name as category_name, c.slug as category_slug, s.name as subcategory_name, s.slug as subcategory_slug $bs,\n            (SELECT image_url FROM product_images WHERE product_id=p.id AND is_primary=1 LIMIT 1) as image\n            FROM products p LEFT JOIN categories c ON p.category_id=c.id LEFT JOIN subcategories s ON p.subcategory_id=s.id $bj WHERE p.id=?";

    $stmt = $conn->prepare($sql);
    if (!$stmt) {
        error_log('Prepare failed getProductData: ' . $conn->error);
        return null;
    }
    $stmt->bind_param('i', $id);
    $stmt->execute();
    $res = $stmt->get_result();
    $product = $res ? $res->fetch_assoc() : null;
    if (!$product) return null;
    $product = decodeJsonFields($product);
    $imgs = [];
    $imagesStmt = $conn->prepare("SELECT image_url FROM product_images WHERE product_id=? ORDER BY display_order ASC");
    if ($imagesStmt) {
        $imagesStmt->bind_param('i', $id);
        $imagesStmt->execute();
        $imagesResult = $imagesStmt->get_result();
        while ($imgRow = $imagesResult->fetch_assoc()) {
            $imgs[] = $imgRow['image_url'];
        }
    } else {
        error_log('Prepare failed getProductData image query: ' . $conn->error);
    }
    $product['images'] = !empty($imgs) ? $imgs : ($product['image'] ? [$product['image']] : []);
    $product['image'] = normalize_image_url($product['image'] ?? '');
    $product['images'] = array_map('normalize_image_url', $product['images']);
    if (!empty($product['variations']) && is_array($product['variations'])) {
        foreach ($product['variations'] as &$variation) {
            if (!empty($variation['image'])) {
                $variation['image'] = normalize_image_url($variation['image']);
            }
        }
        unset($variation);
    }
    return $product;
}
?>