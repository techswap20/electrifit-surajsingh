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
        if (isset($_GET['id'])) {
            // Get single coupon
            $id = intval($_GET['id']);
            $stmt = $conn->prepare("SELECT * FROM coupons WHERE id = ?");
            $stmt->bind_param("i", $id);
            $stmt->execute();
            $result = $stmt->get_result();
            $coupon = $result->fetch_assoc();
            
            if ($coupon) {
                echo json_encode(['success' => true, 'data' => $coupon]);
            } else {
                http_response_code(404);
                echo json_encode(['success' => false, 'message' => 'Coupon not found']);
            }
        } else {
            // Get all active coupons
            $sql = "SELECT * FROM coupons WHERE 1=1";
            
            if (isset($_GET['active'])) {
                $sql .= " AND is_active = 1";
            }
            
            $sql .= " ORDER BY created_at DESC";
            $result = $conn->query($sql);
            $coupons = [];
            
            while ($row = $result->fetch_assoc()) {
                $coupons[] = $row;
            }
            
            echo json_encode(['success' => true, 'data' => $coupons, 'count' => count($coupons)]);
        }
    } else {
        http_response_code(405);
        echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Error: ' . $e->getMessage()]);
}

// Get all coupons
function getCoupons($conn) {
    try {
        $isActive = $_GET['active'] ?? null;
        
        $sql = "SELECT * FROM coupons WHERE 1=1";
        $params = [];
        
        if ($isActive !== null) {
            $sql .= " AND is_active = ?";
            $params[] = $isActive === 'true' ? 1 : 0;
        }
        
        $sql .= " ORDER BY created_at DESC";
        
        $stmt = $conn->prepare($sql);
        $stmt->execute($params);
        $coupons = $stmt->fetchAll();
        
        sendResponse(['success' => true, 'data' => $coupons]);
    } catch(PDOException $e) {
        sendResponse(['success' => false, 'message' => $e->getMessage()], 500);
    }
}

// Get single coupon
function getCoupon($conn, $id) {
    try {
        $stmt = $conn->prepare("SELECT * FROM coupons WHERE id = ? OR code = ?");
        $stmt->execute([$id, $id]);
        $coupon = $stmt->fetch();
        
        if (!$coupon) {
            sendResponse(['success' => false, 'message' => 'Coupon not found'], 404);
        }
        
        sendResponse(['success' => true, 'data' => $coupon]);
    } catch(PDOException $e) {
        sendResponse(['success' => false, 'message' => $e->getMessage()], 500);
    }
}

// Create coupon
function createCoupon($conn) {
    $data = json_decode(file_get_contents('php://input'), true);
    
    $required = ['code', 'discount_type', 'discount_value'];
    $missing = validateRequired($data, $required);
    
    if (!empty($missing)) {
        sendResponse(['success' => false, 'message' => 'Missing fields: ' . implode(', ', $missing)], 400);
    }
    
    try {
        $stmt = $conn->prepare("
            INSERT INTO coupons 
            (code, discount_type, discount_value, max_use, min_order_amount, valid_from, valid_until, is_active)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        ");
        
        $stmt->execute([
            strtoupper($data['code']),
            $data['discount_type'],
            $data['discount_value'],
            $data['max_use'] ?? null,
            $data['min_order_amount'] ?? null,
            $data['valid_from'] ?? null,
            $data['valid_until'] ?? null,
            $data['is_active'] ?? 1
        ]);
        
        sendResponse(['success' => true, 'message' => 'Coupon created successfully']);
    } catch(PDOException $e) {
        sendResponse(['success' => false, 'message' => $e->getMessage()], 500);
    }
}

// Update coupon
function updateCoupon($conn) {
    $data = json_decode(file_get_contents('php://input'), true);
    
    if (!isset($data['id'])) {
        sendResponse(['success' => false, 'message' => 'Coupon ID required'], 400);
    }
    
    try {
        $fields = [];
        $params = [':id' => $data['id']];
        
        $allowedFields = ['code', 'discount_type', 'discount_value', 'max_use', 'min_order_amount', 'valid_from', 'valid_until', 'is_active'];
        
        foreach ($allowedFields as $field) {
            if (isset($data[$field])) {
                $fields[] = "$field = :$field";
                $params[":$field"] = $field === 'code' ? strtoupper($data[$field]) : $data[$field];
            }
        }
        
        if (empty($fields)) {
            sendResponse(['success' => false, 'message' => 'No fields to update'], 400);
        }
        
        $sql = "UPDATE coupons SET " . implode(', ', $fields) . " WHERE id = :id";
        $stmt = $conn->prepare($sql);
        $stmt->execute($params);
        
        sendResponse(['success' => true, 'message' => 'Coupon updated successfully']);
    } catch(PDOException $e) {
        sendResponse(['success' => false, 'message' => $e->getMessage()], 500);
    }
}

// Delete coupon
function deleteCoupon($conn, $id) {
    try {
        $stmt = $conn->prepare("DELETE FROM coupons WHERE id = ?");
        $stmt->execute([$id]);
        
        if ($stmt->rowCount() > 0) {
            sendResponse(['success' => true, 'message' => 'Coupon deleted successfully']);
        } else {
            sendResponse(['success' => false, 'message' => 'Coupon not found'], 404);
        }
    } catch(PDOException $e) {
        sendResponse(['success' => false, 'message' => $e->getMessage()], 500);
    }
}

// Verify coupon
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_GET['verify'])) {
    verifyCoupon($conn);
}

function verifyCoupon($conn) {
    $data = json_decode(file_get_contents('php://input'), true);
    
    if (!isset($data['code']) || !isset($data['order_total'])) {
        sendResponse(['success' => false, 'message' => 'Code and order_total required'], 400);
    }
    
    try {
        $stmt = $conn->prepare("
            SELECT * FROM coupons 
            WHERE code = ? 
            AND is_active = 1 
            AND (valid_from IS NULL OR valid_from <= NOW())
            AND (valid_until IS NULL OR valid_until >= NOW())
        ");
        $stmt->execute([strtoupper($data['code'])]);
        $coupon = $stmt->fetch();
        
        if (!$coupon) {
            sendResponse(['success' => false, 'message' => 'Invalid or expired coupon'], 400);
        }
        
        // Check max usage
        if ($coupon['max_use'] && $coupon['current_use'] >= $coupon['max_use']) {
            sendResponse(['success' => false, 'message' => 'Coupon usage limit exceeded'], 400);
        }
        
        // Check minimum order amount
        if ($coupon['min_order_amount'] && $data['order_total'] < $coupon['min_order_amount']) {
            sendResponse(['success' => false, 'message' => 'Order total must be at least ' . $coupon['min_order_amount']], 400);
        }
        
        // Calculate discount
        $discount = 0;
        if ($coupon['discount_type'] === 'percentage') {
            $discount = ($data['order_total'] * $coupon['discount_value']) / 100;
        } else {
            $discount = $coupon['discount_value'];
        }
        
        sendResponse(['success' => true, 'data' => [
            'coupon_id' => $coupon['id'],
            'discount_type' => $coupon['discount_type'],
            'discount_value' => $coupon['discount_value'],
            'discount_amount' => $discount
        ]]);
        
    } catch(PDOException $e) {
        sendResponse(['success' => false, 'message' => $e->getMessage()], 500);
    }
}
?>
