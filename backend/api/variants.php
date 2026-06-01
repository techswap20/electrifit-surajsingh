<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once __DIR__ . '/../config.php';

// $conn is already created in config.php
$method = $_SERVER['REQUEST_METHOD'];

try {
    if ($method === 'GET') {
        if (isset($_GET['category_id'])) {
            // Get variants for a category
            $category_id = intval($_GET['category_id']);
            $stmt = $conn->prepare("
                SELECT DISTINCT variant_type, variant_value
                FROM variants 
                WHERE category_id = ?
                ORDER BY variant_type, variant_value
            ");
            $stmt->bind_param("i", $category_id);
            $stmt->execute();
            $result = $stmt->get_result();
            $variants = [];
            
            while ($row = $result->fetch_assoc()) {
                $variants[] = $row;
            }
            
            echo json_encode(['success' => true, 'data' => $variants, 'count' => count($variants)]);
        } else {
            // Get all variants
            $result = $conn->query("
                SELECT DISTINCT variant_type, variant_value
                FROM variants
                ORDER BY variant_type, variant_value
            ");
            $variants = [];
            
            while ($row = $result->fetch_assoc()) {
                $variants[] = $row;
            }
            
            echo json_encode(['success' => true, 'data' => $variants, 'count' => count($variants)]);
        }
    } else {
        http_response_code(405);
        echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Error: ' . $e->getMessage()]);
}

// Get all variants
function getAllVariants($conn) {
    try {
        $stmt = $conn->prepare("
            SELECT DISTINCT variant_type, variant_value
            FROM product_variants
            ORDER BY variant_type ASC, variant_value ASC
        ");
        $stmt->execute();
        $variants = $stmt->fetchAll();
        sendResponse(['success' => true, 'data' => $variants]);
    } catch(PDOException $e) {
        sendResponse(['success' => false, 'message' => $e->getMessage()], 500);
    }
}

// Get variants by category
function getCategoryVariants($conn, $categoryId) {
    try {
        $stmt = $conn->prepare("
            SELECT DISTINCT pv.variant_type, pv.variant_value
            FROM product_variants pv
            JOIN products p ON pv.product_id = p.id
            WHERE p.category_id = ?
            ORDER BY pv.variant_type ASC, pv.variant_value ASC
        ");
        $stmt->execute([$categoryId]);
        $variants = $stmt->fetchAll();
        
        // Group by variant type
        $grouped = [];
        foreach ($variants as $v) {
            $type = $v['variant_type'];
            if (!isset($grouped[$type])) {
                $grouped[$type] = [];
            }
            $grouped[$type][] = $v['variant_value'];
        }
        
        sendResponse(['success' => true, 'data' => $grouped]);
    } catch(PDOException $e) {
        sendResponse(['success' => false, 'message' => $e->getMessage()], 500);
    }
}

// Create variant
function createVariant($conn) {
    $data = json_decode(file_get_contents('php://input'), true);
    
    $required = ['product_id', 'variant_type', 'variant_value', 'variant_price'];
    $missing = validateRequired($data, $required);
    
    if (!empty($missing)) {
        sendResponse(['success' => false, 'message' => 'Missing fields: ' . implode(', ', $missing)], 400);
    }
    
    try {
        $stmt = $conn->prepare("
            INSERT INTO product_variants (product_id, variant_type, variant_value, variant_price)
            VALUES (?, ?, ?, ?)
        ");
        
        $stmt->execute([
            $data['product_id'],
            $data['variant_type'],
            $data['variant_value'],
            $data['variant_price']
        ]);
        
        sendResponse(['success' => true, 'message' => 'Variant created successfully']);
    } catch(PDOException $e) {
        sendResponse(['success' => false, 'message' => $e->getMessage()], 500);
    }
}

// Update variant
function updateVariant($conn) {
    $data = json_decode(file_get_contents('php://input'), true);
    
    if (!isset($data['id'])) {
        sendResponse(['success' => false, 'message' => 'Variant ID required'], 400);
    }
    
    try {
        $fields = [];
        $params = [':id' => $data['id']];
        
        $allowedFields = ['variant_type', 'variant_value', 'variant_price'];
        
        foreach ($allowedFields as $field) {
            if (isset($data[$field])) {
                $fields[] = "$field = :$field";
                $params[":$field"] = $data[$field];
            }
        }
        
        if (empty($fields)) {
            sendResponse(['success' => false, 'message' => 'No fields to update'], 400);
        }
        
        $sql = "UPDATE product_variants SET " . implode(', ', $fields) . " WHERE id = :id";
        $stmt = $conn->prepare($sql);
        $stmt->execute($params);
        
        sendResponse(['success' => true, 'message' => 'Variant updated successfully']);
    } catch(PDOException $e) {
        sendResponse(['success' => false, 'message' => $e->getMessage()], 500);
    }
}

// Delete variant
function deleteVariant($conn, $id) {
    try {
        $stmt = $conn->prepare("DELETE FROM product_variants WHERE id = ?");
        $stmt->execute([$id]);
        
        if ($stmt->rowCount() > 0) {
            sendResponse(['success' => true, 'message' => 'Variant deleted successfully']);
        } else {
            sendResponse(['success' => false, 'message' => 'Variant not found'], 404);
        }
    } catch(PDOException $e) {
        sendResponse(['success' => false, 'message' => $e->getMessage()], 500);
    }
}
?>
