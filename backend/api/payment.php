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
try {
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $data = json_decode(file_get_contents('php://input'), true);
        
        $required = ['order_id', 'amount', 'customer_email'];
        $missing = [];
        
        foreach ($required as $field) {
            if (empty($data[$field])) {
                $missing[] = $field;
            }
        }
        
        if (!empty($missing)) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Missing fields: ' . implode(', ', $missing)]);
            exit;
        }

        // Razorpay credentials (set these in environment or config)
        $razorpayKeyId = getenv('RAZORPAY_KEY_ID') ?: 'YOUR_RAZORPAY_KEY_ID';
        $razorpayKeySecret = getenv('RAZORPAY_KEY_SECRET') ?: 'YOUR_RAZORPAY_KEY_SECRET';
        
        // Return payment initialization response
        echo json_encode([
            'success' => true,
            'message' => 'Payment initialized',
            'order_id' => $data['order_id'],
            'amount' => $data['amount']
        ]);
    } else {
        http_response_code(405);
        echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Error: ' . $e->getMessage()]);
}
// Initialize Razorpay payment
function initializePayment($conn) {
    $data = json_decode(file_get_contents('php://input'), true);
    
    $required = ['order_id', 'amount', 'customer_email'];
    $missing = validateRequired($data, $required);
    
    if (!empty($missing)) {
        sendResponse(['success' => false, 'message' => 'Missing fields: ' . implode(', ', $missing)], 400);
    }
    
    try {
        // Razorpay credentials (set these in environment or config)
        $razorpayKeyId = getenv('RAZORPAY_KEY_ID') ?: 'YOUR_RAZORPAY_KEY_ID';
        $razorpayKeySecret = getenv('RAZORPAY_KEY_SECRET') ?: 'YOUR_RAZORPAY_KEY_SECRET';
        
        // Create Razorpay order
        $ch = curl_init();
        curl_setopt($ch, CURLOPT_URL, 'https://api.razorpay.com/v1/orders');
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_USERPWD, "$razorpayKeyId:$razorpayKeySecret");
        curl_setopt($ch, CURLOPT_POST, true);
        curl_setopt($ch, CURLOPT_POSTFIELDS, [
            'amount' => intval($data['amount'] * 100), // Amount in paise
            'currency' => 'INR',
            'receipt' => 'order_' . $data['order_id'],
            'notes' => [
                'order_id' => $data['order_id'],
                'customer_email' => $data['customer_email']
            ]
        ]);
        
        $response = curl_exec($ch);
        curl_close($ch);
        
        $razorpayOrder = json_decode($response, true);
        
        if (!isset($razorpayOrder['id'])) {
            sendResponse(['success' => false, 'message' => 'Failed to create Razorpay order'], 500);
        }
        
        // Update order with payment details
        $stmt = $conn->prepare("
            UPDATE orders 
            SET payment_method = 'razorpay', transaction_id = ?
            WHERE id = ?
        ");
        $stmt->execute([$razorpayOrder['id'], $data['order_id']]);
        
        sendResponse(['success' => true, 'data' => [
            'razorpay_order_id' => $razorpayOrder['id'],
            'razorpay_key_id' => $razorpayKeyId,
            'amount' => $data['amount'],
            'customer_email' => $data['customer_email'],
            'customer_name' => $data['customer_name'] ?? 'Customer'
        ]]);
        
    } catch(Exception $e) {
        sendResponse(['success' => false, 'message' => $e->getMessage()], 500);
    }
}

// Verify payment
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_GET['verify'])) {
    verifyPayment($conn);
}

function verifyPayment($conn) {
    $data = json_decode(file_get_contents('php://input'), true);
    
    $required = ['razorpay_order_id', 'razorpay_payment_id', 'razorpay_signature'];
    $missing = validateRequired($data, $required);
    
    if (!empty($missing)) {
        sendResponse(['success' => false, 'message' => 'Missing fields: ' . implode(', ', $missing)], 400);
    }
    
    try {
        $razorpayKeySecret = getenv('RAZORPAY_KEY_SECRET') ?: 'YOUR_RAZORPAY_KEY_SECRET';
        
        // Verify signature
        $signatureBody = $data['razorpay_order_id'] . '|' . $data['razorpay_payment_id'];
        $expectedSignature = hash_hmac('sha256', $signatureBody, $razorpayKeySecret);
        
        if ($expectedSignature !== $data['razorpay_signature']) {
            sendResponse(['success' => false, 'message' => 'Invalid payment signature'], 400);
        }
        
        // Update order status
        $stmt = $conn->prepare("
            UPDATE orders 
            SET payment_status = 'paid', status = 'processing'
            WHERE transaction_id = ?
        ");
        $stmt->execute([$data['razorpay_order_id']]);
        
        sendResponse(['success' => true, 'message' => 'Payment verified successfully']);
        
    } catch(Exception $e) {
        sendResponse(['success' => false, 'message' => $e->getMessage()], 500);
    }
}
?>
