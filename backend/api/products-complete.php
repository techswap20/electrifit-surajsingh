<?php
/**
 * Products API
 * Handles all product CRUD operations
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once '../config.php';

$method = $_SERVER['REQUEST_METHOD'];
$id = isset($_GET['id']) ? (int)$_GET['id'] : null;
$action = isset($_GET['action']) ? $_GET['action'] : null;

try {
    switch ($method) {
        case 'GET':
            if ($id) {
                getProductById($id);
            } else {
                getAllProducts();
            }
            break;

        case 'POST':
            createProduct();
            break;

        case 'PUT':
            updateProduct();
            break;

        case 'DELETE':
            deleteProduct($id);
            break;

        default:
            http_response_code(405);
            sendResponse(['success' => false, 'message' => 'Method not allowed']);
    }
} catch (Exception $e) {
    http_response_code(500);
    sendResponse([
        'success' => false,
        'message' => $e->getMessage(),
        'debug' => $_ENV['APP_DEBUG'] ?? false ? $e->getTraceAsString() : ''
    ]);
}

function getAllProducts() {
    global $conn;
    
    $query = "
        SELECT 
            p.*,
            c.name as category_name,
            b.name as brand_name,
            GROUP_CONCAT(DISTINCT pi.image_url SEPARATOR ',') as images,
            (SELECT COUNT(*) FROM product_images WHERE product_id = p.id) as image_count,
            (SELECT COUNT(*) FROM product_variants WHERE product_id = p.id) as variant_count,
            (SELECT COUNT(*) FROM reviews WHERE product_id = p.id AND is_active = 1) as review_count,
            (SELECT AVG(rating) FROM reviews WHERE product_id = p.id AND is_active = 1) as avg_rating
        FROM products p
        LEFT JOIN categories c ON p.category_id = c.id
        LEFT JOIN brands b ON p.brand_id = b.id
        LEFT JOIN product_images pi ON p.id = pi.product_id
        WHERE p.is_active = 1
        GROUP BY p.id
        ORDER BY p.created_at DESC
    ";
    
    $result = $conn->query($query);
    
    if ($result) {
        $products = [];
        while ($row = $result->fetch_assoc()) {
            $row['images'] = $row['images'] ? explode(',', $row['images']) : [];
            $row['home_sections'] = $row['home_sections'] ? json_decode($row['home_sections'], true) : [];
            $products[] = $row;
        }
        sendResponse(['success' => true, 'data' => $products]);
    } else {
        throw new Exception($conn->error);
    }
}

function getProductById($id) {
    global $conn;
    
    $query = "
        SELECT 
            p.*,
            c.name as category_name,
            b.name as brand_name
        FROM products p
        LEFT JOIN categories c ON p.category_id = c.id
        LEFT JOIN brands b ON p.brand_id = b.id
        WHERE p.id = ?
    ";
    
    $stmt = $conn->prepare($query);
    $stmt->bind_param('i', $id);
    $stmt->execute();
    $result = $stmt->get_result();
    
    if ($row = $result->fetch_assoc()) {
        // Get product images
        $imagesQuery = "SELECT * FROM product_images WHERE product_id = ? ORDER BY display_order";
        $imagesStmt = $conn->prepare($imagesQuery);
        $imagesStmt->bind_param('i', $id);
        $imagesStmt->execute();
        $row['images'] = $imagesStmt->get_result()->fetch_all(MYSQLI_ASSOC);
        
        // Get variants
        $variantsQuery = "SELECT * FROM product_variants WHERE product_id = ?";
        $variantsStmt = $conn->prepare($variantsQuery);
        $variantsStmt->bind_param('i', $id);
        $variantsStmt->execute();
        $row['variants'] = $variantsStmt->get_result()->fetch_all(MYSQLI_ASSOC);
        
        // Get related products
        $relatedQuery = "
            SELECT rp.* FROM products rp
            INNER JOIN product_relations pr ON rp.id = pr.related_product_id
            WHERE pr.product_id = ?
        ";
        $relatedStmt = $conn->prepare($relatedQuery);
        $relatedStmt->bind_param('i', $id);
        $relatedStmt->execute();
        $row['related_products'] = $relatedStmt->get_result()->fetch_all(MYSQLI_ASSOC);
        
        // Decode JSON fields
        $row['home_sections'] = $row['home_sections'] ? json_decode($row['home_sections'], true) : [];
        
        sendResponse(['success' => true, 'data' => $row]);
    } else {
        sendResponse(['success' => false, 'message' => 'Product not found'], 404);
    }
}

function createProduct() {
    global $conn;
    
    $data = json_decode(file_get_contents('php://input'), true);
    
    // Validate required fields
    if (empty($data['name']) || empty($data['sku']) || empty($data['category_id']) || !isset($data['price'])) {
        sendResponse(['success' => false, 'message' => 'Missing required fields'], 400);
        return;
    }
    
    $query = "
        INSERT INTO products (
            name, sku, slug, category_id, brand_id, price, old_price, 
            compare_price, cost, discount_percentage, stock, description,
            short_description, seo_url, meta_title, meta_description, meta_keywords,
            operation_mode, current_rating, operating_voltage, connector_type,
            power, material, weight, dimensions, is_featured, is_bestseller,
            is_trending, is_active, home_sections
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ";
    
    $stmt = $conn->prepare($query);
    
    $slug = generateSlug($data['name']);
    $home_sections = json_encode($data['home_sections'] ?? []);
    $is_featured = $data['is_featured'] ?? 0;
    $is_bestseller = $data['is_bestseller'] ?? 0;
    $is_trending = $data['is_trending'] ?? 0;
    $is_active = $data['is_active'] ?? 1;
    
    $stmt->bind_param(
        'sssiidddddissssssssssssiiiii',
        $data['name'],
        $data['sku'],
        $slug,
        $data['category_id'],
        $data['brand_id'] ?? null,
        $data['price'],
        $data['old_price'] ?? null,
        $data['compare_price'] ?? null,
        $data['cost'] ?? null,
        $data['discount_percentage'] ?? 0,
        $data['stock'] ?? 0,
        $data['description'] ?? '',
        $data['short_description'] ?? '',
        $data['seo_url'] ?? '',
        $data['meta_title'] ?? '',
        $data['meta_description'] ?? '',
        $data['meta_keywords'] ?? '',
        $data['operation_mode'] ?? '',
        $data['current_rating'] ?? null,
        $data['operating_voltage'] ?? '',
        $data['connector_type'] ?? '',
        $data['power'] ?? '',
        $data['material'] ?? '',
        $data['weight'] ?? '',
        $data['dimensions'] ?? '',
        $is_featured,
        $is_bestseller,
        $is_trending,
        $is_active,
        $home_sections
    );
    
    if ($stmt->execute()) {
        $product_id = $conn->insert_id;
        
        // Add images if provided
        if (!empty($data['images']) && is_array($data['images'])) {
            foreach ($data['images'] as $index => $image) {
                $is_primary = $index === 0 ? 1 : 0;
                $imgStmt = $conn->prepare("
                    INSERT INTO product_images (product_id, image_url, is_primary, display_order)
                    VALUES (?, ?, ?, ?)
                ");
                $imgStmt->bind_param('isii', $product_id, $image, $is_primary, $index);
                $imgStmt->execute();
            }
        }
        
        // Add variants if provided
        if (!empty($data['variants']) && is_array($data['variants'])) {
            foreach ($data['variants'] as $variant) {
                $varStmt = $conn->prepare("
                    INSERT INTO product_variants (product_id, variant_type, variant_value, variant_sku, variant_price, variant_stock)
                    VALUES (?, ?, ?, ?, ?, ?)
                ");
                $varStmt->bind_param(
                    'isssdi',
                    $product_id,
                    $variant['variant_type'],
                    $variant['variant_value'],
                    $variant['variant_sku'] ?? null,
                    $variant['variant_price'] ?? null,
                    $variant['variant_stock'] ?? 0
                );
                $varStmt->execute();
            }
        }
        
        sendResponse(['success' => true, 'message' => 'Product created successfully', 'id' => $product_id], 201);
    } else {
        throw new Exception($stmt->error);
    }
}

function updateProduct() {
    global $conn;
    
    $data = json_decode(file_get_contents('php://input'), true);
    
    if (empty($data['id'])) {
        sendResponse(['success' => false, 'message' => 'Product ID is required'], 400);
        return;
    }
    
    $id = $data['id'];
    
    $query = "
        UPDATE products SET
            name = ?, category_id = ?, brand_id = ?, price = ?, old_price = ?,
            compare_price = ?, cost = ?, discount_percentage = ?, stock = ?,
            description = ?, short_description = ?, seo_url = ?, meta_title = ?,
            meta_description = ?, meta_keywords = ?, operation_mode = ?,
            current_rating = ?, operating_voltage = ?, connector_type = ?,
            power = ?, material = ?, weight = ?, dimensions = ?,
            is_featured = ?, is_bestseller = ?, is_trending = ?, is_active = ?, home_sections = ?
        WHERE id = ?
    ";
    
    $stmt = $conn->prepare($query);
    
    $home_sections = json_encode($data['home_sections'] ?? []);
    
    $stmt->bind_param(
        'siiidddddissssssssssssiiiiisi',
        $data['name'],
        $data['category_id'],
        $data['brand_id'] ?? null,
        $data['price'],
        $data['old_price'] ?? null,
        $data['compare_price'] ?? null,
        $data['cost'] ?? null,
        $data['discount_percentage'] ?? 0,
        $data['stock'] ?? 0,
        $data['description'] ?? '',
        $data['short_description'] ?? '',
        $data['seo_url'] ?? '',
        $data['meta_title'] ?? '',
        $data['meta_description'] ?? '',
        $data['meta_keywords'] ?? '',
        $data['operation_mode'] ?? '',
        $data['current_rating'] ?? null,
        $data['operating_voltage'] ?? '',
        $data['connector_type'] ?? '',
        $data['power'] ?? '',
        $data['material'] ?? '',
        $data['weight'] ?? '',
        $data['dimensions'] ?? '',
        $data['is_featured'] ?? 0,
        $data['is_bestseller'] ?? 0,
        $data['is_trending'] ?? 0,
        $data['is_active'] ?? 1,
        $home_sections,
        $id
    );
    
    if ($stmt->execute()) {
        sendResponse(['success' => true, 'message' => 'Product updated successfully']);
    } else {
        throw new Exception($stmt->error);
    }
}

function deleteProduct($id) {
    global $conn;
    
    if (!$id) {
        sendResponse(['success' => false, 'message' => 'Product ID is required'], 400);
        return;
    }
    
    // Delete related records first
    $conn->query("DELETE FROM product_images WHERE product_id = $id");
    $conn->query("DELETE FROM product_variants WHERE product_id = $id");
    $conn->query("DELETE FROM product_relations WHERE product_id = $id OR related_product_id = $id");
    $conn->query("DELETE FROM reviews WHERE product_id = $id");
    $conn->query("DELETE FROM wishlist WHERE product_id = $id");
    $conn->query("DELETE FROM cart WHERE product_id = $id");
    
    // Delete product
    $stmt = $conn->prepare("DELETE FROM products WHERE id = ?");
    $stmt->bind_param('i', $id);
    
    if ($stmt->execute()) {
        sendResponse(['success' => true, 'message' => 'Product deleted successfully']);
    } else {
        throw new Exception($stmt->error);
    }
}

function generateSlug($text) {
    $text = strtolower(trim($text));
    $text = preg_replace('/[^a-z0-9\s-]/', '', $text);
    $text = preg_replace('/[\s-]+/', '-', $text);
    return trim($text, '-');
}

function sendResponse($data, $statusCode = 200) {
    http_response_code($statusCode);
    echo json_encode($data);
    exit;
}
?>
