<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once __DIR__ . '/../config.php';

$method = $_SERVER['REQUEST_METHOD'];

try {
    if ($method === 'GET') {
        if (isset($_GET['id'])) {
            // Get single order with details
            $id = intval($_GET['id']);
            $stmt = $conn->prepare("
                SELECT o.*, 
                       COUNT(DISTINCT oi.id) as total_items,
                       u.name as customer_name,
                       u.email as customer_email
                FROM orders o
                LEFT JOIN order_items oi ON o.id = oi.order_id
                LEFT JOIN users u ON o.user_id = u.id
                WHERE o.id = ?
                GROUP BY o.id
            ");
            $stmt->bind_param("i", $id);
            $stmt->execute();
            $result = $stmt->get_result();
            $order = $result->fetch_assoc();
            
            if ($order) {
                echo json_encode(['success' => true, 'data' => $order]);
            } else {
                http_response_code(404);
                echo json_encode(['success' => false, 'message' => 'Order not found']);
            }
        } else {
            // Get all orders
            $user_id = isset($_GET['user_id']) ? intval($_GET['user_id']) : null;
            $status = $_GET['status'] ?? null;
            
            $sql = "SELECT o.*, 
                           COUNT(DISTINCT oi.id) as total_items,
                           u.name as customer_name,
                           u.email as customer_email
                    FROM orders o
                    LEFT JOIN order_items oi ON o.id = oi.order_id
                    LEFT JOIN users u ON o.user_id = u.id
                    WHERE 1=1";
            
            $params = [];
            $types = "";
            
            if ($user_id) {
                $sql .= " AND o.user_id = ?";
                $params[] = $user_id;
                $types .= "i";
            }
            
            if ($status) {
                $sql .= " AND o.status = ?";
                $params[] = $status;
                $types .= "s";
            }
            
            $sql .= " GROUP BY o.id ORDER BY o.created_at DESC";
            
            if (!empty($params)) {
                $stmt = $conn->prepare($sql);
                $stmt->bind_param($types, ...$params);
                $stmt->execute();
                $result = $stmt->get_result();
            } else {
                $result = $conn->query($sql);
            }
            
            $orders = [];
            while ($row = $result->fetch_assoc()) {
                $orders[] = $row;
            }
            
            echo json_encode(['success' => true, 'data' => $orders, 'count' => count($orders)]);
        }
    } else if ($method === 'POST') {
        // Create order
        $data = json_decode(file_get_contents("php://input"), true);
        
        if (!isset($data['user_id']) || !isset($data['items'])) {
            http_response_code(422);
            echo json_encode(['success' => false, 'message' => 'Missing required fields']);
            exit();
        }
        
        $user_id = intval($data['user_id']);
        $total_amount = floatval($data['total_amount'] ?? 0);
        $status = $data['status'] ?? 'pending';
        $shipping_address = $data['shipping_address'] ?? '';
        
        $stmt = $conn->prepare("
            INSERT INTO orders (user_id, total_amount, status, shipping_address, created_at)
            VALUES (?, ?, ?, ?, NOW())
        ");
        
        $stmt->bind_param("idss", $user_id, $total_amount, $status, $shipping_address);
        
        if ($stmt->execute()) {
            $order_id = $conn->insert_id;
            echo json_encode(['success' => true, 'message' => 'Order created', 'id' => $order_id]);
        } else {
            http_response_code(500);
            echo json_encode(['success' => false, 'message' => 'Error creating order']);
        }
    } else if ($method === 'PUT') {
        // Update order status
        $data = json_decode(file_get_contents("php://input"), true);
        
        if (!isset($data['id']) || !isset($data['status'])) {
            http_response_code(422);
            echo json_encode(['success' => false, 'message' => 'Missing required fields']);
            exit();
        }
        
        $stmt = $conn->prepare("UPDATE orders SET status = ? WHERE id = ?");
        $stmt->bind_param("si", $data['status'], $data['id']);
        
        if ($stmt->execute()) {
            echo json_encode(['success' => true, 'message' => 'Order updated']);
        } else {
            http_response_code(500);
            echo json_encode(['success' => false, 'message' => 'Error updating order']);
        }
    } else if ($method === 'DELETE') {
        // Delete order
        if (!isset($_GET['id'])) {
            http_response_code(422);
            echo json_encode(['success' => false, 'message' => 'Order ID required']);
            exit();
        }
        
        $id = intval($_GET['id']);
        
        // Delete order items first
        $conn->query("DELETE FROM order_items WHERE order_id = $id");
        
        // Delete order
        $stmt = $conn->prepare("DELETE FROM orders WHERE id = ?");
        $stmt->bind_param("i", $id);
        
        if ($stmt->execute()) {
            echo json_encode(['success' => true, 'message' => 'Order deleted']);
        } else {
            http_response_code(500);
            echo json_encode(['success' => false, 'message' => 'Error deleting order']);
        }
    } else {
        http_response_code(405);
        echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Error: ' . $e->getMessage()]);
}

// Get all orders
function getOrders($conn) {
    $status = $_GET['status'] ?? null;
    $userId = $_GET['user_id'] ?? null;
    $limit = isset($_GET['limit']) ? (int)$_GET['limit'] : null;

    $sql = "SELECT o.*,
            COUNT(oi.id) as total_items,
            u.name as customer_name,
            u.email as customer_email
            FROM orders o
            LEFT JOIN order_items oi ON o.id = oi.order_id
            LEFT JOIN users u ON o.user_id = u.id
            WHERE 1=1";

    $params = [];

    if ($status) {
        $sql .= " AND o.status = :status";
        $params[':status'] = $status;
    }

    if ($userId) {
        $sql .= " AND o.user_id = :user_id";
        $params[':user_id'] = $userId;
    }

    $sql .= " GROUP BY o.id ORDER BY o.created_at DESC";

    if ($limit) {
        $sql .= " LIMIT :limit";
    }

    try {
        $stmt = $conn->prepare($sql);

        foreach ($params as $key => $value) {
            $stmt->bindValue($key, $value);
        }

        if ($limit) {
            $stmt->bindValue(':limit', $limit, PDO::PARAM_INT);
        }

        $stmt->execute();
        $orders = $stmt->fetchAll();

        sendResponse(['success' => true, 'data' => $orders]);

    } catch(PDOException $e) {
        sendResponse(['success' => false, 'message' => $e->getMessage()], 500);
    }
}

// Get single order with items
function getOrderDetails($conn, $id) {
    try {
        // Get order details
        $stmt = $conn->prepare("
            SELECT o.*,
            u.name as customer_name,
            u.email as customer_email,
            u.phone as customer_phone
            FROM orders o
            LEFT JOIN users u ON o.user_id = u.id
            WHERE o.id = ?
        ");
        $stmt->execute([$id]);
        $order = $stmt->fetch();

        if (!$order) {
            sendResponse(['success' => false, 'message' => 'Order not found'], 404);
            return;
        }

        // Get order items
        $itemStmt = $conn->prepare("
            SELECT oi.*,
            p.name as product_name,
            p.sku as product_sku,
            (SELECT image_url FROM product_images WHERE product_id = p.id AND is_primary = 1 LIMIT 1) as product_image
            FROM order_items oi
            LEFT JOIN products p ON oi.product_id = p.id
            WHERE oi.order_id = ?
        ");
        $itemStmt->execute([$id]);
        $order['items'] = $itemStmt->fetchAll();

        sendResponse(['success' => true, 'data' => $order]);

    } catch(PDOException $e) {
        sendResponse(['success' => false, 'message' => $e->getMessage()], 500);
    }
}

// Create new order
function createOrder($conn) {
    try {
        $data = json_decode(file_get_contents('php://input'), true);

        if (json_last_error() !== JSON_ERROR_NONE) {
            sendResponse(['success' => false, 'message' => 'Invalid JSON data'], 400);
            return;
        }

        $required = ['user_id', 'total_amount', 'payment_method', 'shipping_address', 'shipping_city', 'shipping_state', 'shipping_pincode', 'items'];
        $missing = validateRequired($data, $required);

        if (!empty($missing)) {
            sendResponse(['success' => false, 'message' => 'Missing required fields: ' . implode(', ', $missing)], 400);
            return;
        }

        if (empty($data['items']) || !is_array($data['items'])) {
            sendResponse(['success' => false, 'message' => 'Order must contain at least one item'], 400);
            return;
        }

        $conn->beginTransaction();

        // Generate order number
        $orderNumber = 'ORD-' . strtoupper(uniqid());

        // Insert order
        $stmt = $conn->prepare("
            INSERT INTO orders (
                order_number, user_id, total_amount, payment_method, payment_status,
                status, shipping_address, shipping_city, shipping_state, shipping_pincode, notes
            ) VALUES (
                :order_number, :user_id, :total_amount, :payment_method, :payment_status,
                :status, :shipping_address, :shipping_city, :shipping_state, :shipping_pincode, :notes
            )
        ");

        $stmt->execute([
            ':order_number' => $orderNumber,
            ':user_id' => $data['user_id'],
            ':total_amount' => $data['total_amount'],
            ':payment_method' => $data['payment_method'],
            ':payment_status' => $data['payment_status'] ?? 'Pending',
            ':status' => $data['status'] ?? 'Pending',
            ':shipping_address' => $data['shipping_address'],
            ':shipping_city' => $data['shipping_city'],
            ':shipping_state' => $data['shipping_state'],
            ':shipping_pincode' => $data['shipping_pincode'],
            ':notes' => $data['notes'] ?? null
        ]);

        $orderId = $conn->lastInsertId();

        // Insert order items
        $itemStmt = $conn->prepare("
            INSERT INTO order_items (order_id, product_id, quantity, price, subtotal)
            VALUES (?, ?, ?, ?, ?)
        ");

        foreach ($data['items'] as $item) {
            if (!isset($item['product_id']) || !isset($item['quantity']) || !isset($item['price'])) {
                throw new Exception('Invalid item data');
            }

            $subtotal = $item['quantity'] * $item['price'];
            $itemStmt->execute([
                $orderId,
                $item['product_id'],
                $item['quantity'],
                $item['price'],
                $subtotal
            ]);

            // Update product stock (optional - comment out if stock management not needed)
            // $stockStmt = $conn->prepare("UPDATE products SET stock = stock - ? WHERE id = ?");
            // $stockStmt->execute([$item['quantity'], $item['product_id']]);
        }

        $conn->commit();
        sendResponse([
            'success' => true,
            'message' => 'Order created successfully',
            'order_id' => $orderId,
            'order_number' => $orderNumber
        ]);

    } catch(Exception $e) {
        if ($conn->inTransaction()) {
            $conn->rollBack();
        }
        sendResponse(['success' => false, 'message' => $e->getMessage()], 500);
    }
}

// Update order
function updateOrder($conn) {
    try {
        $data = json_decode(file_get_contents('php://input'), true);

        if (json_last_error() !== JSON_ERROR_NONE) {
            sendResponse(['success' => false, 'message' => 'Invalid JSON data'], 400);
            return;
        }

        if (!isset($data['id'])) {
            sendResponse(['success' => false, 'message' => 'Order ID required'], 400);
            return;
        }

        $fields = [];
        $params = [':id' => $data['id']];

        $allowedFields = ['status', 'payment_status', 'shipping_address', 'shipping_city', 'shipping_state', 'shipping_pincode', 'notes'];

        foreach ($allowedFields as $field) {
            if (isset($data[$field])) {
                $fields[] = "$field = :$field";
                $params[":$field"] = $data[$field];
            }
        }

        if (empty($fields)) {
            sendResponse(['success' => false, 'message' => 'No fields to update'], 400);
            return;
        }

        $sql = "UPDATE orders SET " . implode(', ', $fields) . " WHERE id = :id";
        $stmt = $conn->prepare($sql);
        $stmt->execute($params);

        sendResponse(['success' => true, 'message' => 'Order updated successfully']);

    } catch(PDOException $e) {
        sendResponse(['success' => false, 'message' => $e->getMessage()], 500);
    }
}

// Delete order
function deleteOrder($conn, $id) {
    try {
        $conn->beginTransaction();

        // Delete order items first
        $stmt = $conn->prepare("DELETE FROM order_items WHERE order_id = ?");
        $stmt->execute([$id]);

        // Delete order
        $stmt = $conn->prepare("DELETE FROM orders WHERE id = ?");
        $stmt->execute([$id]);

        if ($stmt->rowCount() > 0) {
            $conn->commit();
            sendResponse(['success' => true, 'message' => 'Order deleted successfully']);
        } else {
            $conn->rollBack();
            sendResponse(['success' => false, 'message' => 'Order not found'], 404);
        }

    } catch(PDOException $e) {
        if ($conn->inTransaction()) {
            $conn->rollBack();
        }
        sendResponse(['success' => false, 'message' => $e->getMessage()], 500);
    }
}
?>