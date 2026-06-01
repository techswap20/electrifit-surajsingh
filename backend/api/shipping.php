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
            // Get single shipping zone
            $id = intval($_GET['id']);
            $stmt = $conn->prepare("SELECT * FROM shipping_zones WHERE id = ?");
            $stmt->bind_param("i", $id);
            $stmt->execute();
            $result = $stmt->get_result();
            $zone = $result->fetch_assoc();
            
            if ($zone) {
                echo json_encode(['success' => true, 'data' => $zone]);
            } else {
                http_response_code(404);
                echo json_encode(['success' => false, 'message' => 'Shipping zone not found']);
            }
        } else {
            // Get all shipping zones
            $result = $conn->query("SELECT * FROM shipping_zones ORDER BY name");
            $zones = [];
            
            while ($row = $result->fetch_assoc()) {
                $zones[] = $row;
            }
            
            echo json_encode(['success' => true, 'data' => $zones, 'count' => count($zones)]);
        }
    } else {
        http_response_code(405);
        echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Error: ' . $e->getMessage()]);
}

switch($method) {
    case 'GET':
        if (isset($_GET['id'])) {
            getShippingZone($conn, $_GET['id']);
        } else {
            getShippingZones($conn);
        }
        break;

    case 'POST':
        createShippingZone($conn);
        break;

    case 'PUT':
        updateShippingZone($conn);
        break;

    case 'DELETE':
        if (isset($_GET['id'])) {
            deleteShippingZone($conn, $_GET['id']);
        } else {
            sendResponse(['success' => false, 'message' => 'Shipping Zone ID required'], 400);
        }
        break;

    default:
        sendResponse(['success' => false, 'message' => 'Method not allowed'], 405);
}

// Get all shipping zones
function getShippingZones($conn) {
    try {
        $stmt = $conn->prepare("
            SELECT * FROM shipping_zones
            WHERE is_active = 1
            ORDER BY display_order ASC
        ");
        $stmt->execute();
        $zones = $stmt->fetchAll();
        
        sendResponse(['success' => true, 'data' => $zones]);
    } catch(PDOException $e) {
        sendResponse(['success' => false, 'message' => $e->getMessage()], 500);
    }
}

// Get single shipping zone
function getShippingZone($conn, $id) {
    try {
        $stmt = $conn->prepare("SELECT * FROM shipping_zones WHERE id = ?");
        $stmt->execute([$id]);
        $zone = $stmt->fetch();
        
        if (!$zone) {
            sendResponse(['success' => false, 'message' => 'Shipping zone not found'], 404);
        }
        
        sendResponse(['success' => true, 'data' => $zone]);
    } catch(PDOException $e) {
        sendResponse(['success' => false, 'message' => $e->getMessage()], 500);
    }
}

// Create shipping zone
function createShippingZone($conn) {
    $data = json_decode(file_get_contents('php://input'), true);
    
    $required = ['name', 'states', 'flat_rate', 'free_shipping_threshold'];
    $missing = validateRequired($data, $required);
    
    if (!empty($missing)) {
        sendResponse(['success' => false, 'message' => 'Missing fields: ' . implode(', ', $missing)], 400);
    }
    
    try {
        $stmt = $conn->prepare("
            INSERT INTO shipping_zones 
            (name, states, flat_rate, free_shipping_threshold, is_active, display_order)
            VALUES (?, ?, ?, ?, ?, ?)
        ");
        
        $stmt->execute([
            $data['name'],
            is_array($data['states']) ? json_encode($data['states']) : $data['states'],
            $data['flat_rate'],
            $data['free_shipping_threshold'],
            $data['is_active'] ?? 1,
            $data['display_order'] ?? 0
        ]);
        
        sendResponse(['success' => true, 'message' => 'Shipping zone created successfully']);
    } catch(PDOException $e) {
        sendResponse(['success' => false, 'message' => $e->getMessage()], 500);
    }
}

// Update shipping zone
function updateShippingZone($conn) {
    $data = json_decode(file_get_contents('php://input'), true);
    
    if (!isset($data['id'])) {
        sendResponse(['success' => false, 'message' => 'Shipping Zone ID required'], 400);
    }
    
    try {
        $fields = [];
        $params = [':id' => $data['id']];
        
        $allowedFields = ['name', 'states', 'flat_rate', 'free_shipping_threshold', 'is_active', 'display_order'];
        
        foreach ($allowedFields as $field) {
            if (isset($data[$field])) {
                $fields[] = "$field = :$field";
                if ($field === 'states') {
                    $params[":$field"] = is_array($data[$field]) ? json_encode($data[$field]) : $data[$field];
                } else {
                    $params[":$field"] = $data[$field];
                }
            }
        }
        
        if (empty($fields)) {
            sendResponse(['success' => false, 'message' => 'No fields to update'], 400);
        }
        
        $sql = "UPDATE shipping_zones SET " . implode(', ', $fields) . " WHERE id = :id";
        $stmt = $conn->prepare($sql);
        $stmt->execute($params);
        
        sendResponse(['success' => true, 'message' => 'Shipping zone updated successfully']);
    } catch(PDOException $e) {
        sendResponse(['success' => false, 'message' => $e->getMessage()], 500);
    }
}

// Delete shipping zone
function deleteShippingZone($conn, $id) {
    try {
        $stmt = $conn->prepare("DELETE FROM shipping_zones WHERE id = ?");
        $stmt->execute([$id]);
        
        if ($stmt->rowCount() > 0) {
            sendResponse(['success' => true, 'message' => 'Shipping zone deleted successfully']);
        } else {
            sendResponse(['success' => false, 'message' => 'Shipping zone not found'], 404);
        }
    } catch(PDOException $e) {
        sendResponse(['success' => false, 'message' => $e->getMessage()], 500);
    }
}

// Calculate shipping cost
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_GET['calculate'])) {
    calculateShipping($conn);
}

function calculateShipping($conn) {
    $data = json_decode(file_get_contents('php://input'), true);
    
    if (!isset($data['state']) || !isset($data['order_total'])) {
        sendResponse(['success' => false, 'message' => 'state and order_total required'], 400);
    }
    
    try {
        $stmt = $conn->prepare("
            SELECT * FROM shipping_zones 
            WHERE is_active = 1 
            AND states LIKE ?
            ORDER BY display_order ASC
            LIMIT 1
        ");
        $stmt->execute(['%' . $data['state'] . '%']);
        $zone = $stmt->fetch();
        
        if (!$zone) {
            sendResponse(['success' => false, 'message' => 'No shipping available for this state'], 400);
        }
        
        $shippingCost = 0;
        if ($data['order_total'] < $zone['free_shipping_threshold']) {
            $shippingCost = $zone['flat_rate'];
        }
        
        sendResponse(['success' => true, 'data' => [
            'zone_id' => $zone['id'],
            'zone_name' => $zone['name'],
            'shipping_cost' => $shippingCost,
            'free_shipping_threshold' => $zone['free_shipping_threshold']
        ]]);
        
    } catch(PDOException $e) {
        sendResponse(['success' => false, 'message' => $e->getMessage()], 500);
    }
}
?>
