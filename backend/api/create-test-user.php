<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once __DIR__ . '/../config.php';

// Accept JSON body
$data = json_decode(file_get_contents('php://input'), true) ?: [];

$name = isset($data['name']) && trim($data['name']) !== '' ? $data['name'] : 'Swapnil Shukla';
$email = isset($data['email']) && trim($data['email']) !== '' ? strtolower($data['email']) : 'techswap20@gmail.com';
$phone = isset($data['phone']) && trim($data['phone']) !== '' ? $data['phone'] : '9770075522';
$password = isset($data['password']) && trim($data['password']) !== '' ? $data['password'] : 'Test@1234';

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid email provided']);
    exit;
}

// Check if user already exists
$check = $conn->prepare('SELECT id FROM users WHERE email = ?');
if (!$check) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Prepare failed: ' . $conn->error]);
    exit;
}
$check->bind_param('s', $email);
$check->execute();
$res = $check->get_result();
if ($res && $res->num_rows > 0) {
    echo json_encode(['success' => false, 'message' => 'User already exists']);
    exit;
}

// Insert new user
$hashed = password_hash($password, PASSWORD_BCRYPT);
$role = 'customer';
$is_active = 1;
$stmt = $conn->prepare('INSERT INTO users (name, email, password, phone, role, is_active, created_at) VALUES (?, ?, ?, ?, ?, ?, NOW())');
if (!$stmt) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Prepare failed: ' . $conn->error]);
    exit;
}
$stmt->bind_param('sssssi', $name, $email, $hashed, $phone, $role, $is_active);
$executed = $stmt->execute();

if ($executed) {
    echo json_encode(['success' => true, 'message' => 'Test user created', 'credentials' => ['email' => $email, 'password' => $password]]);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Insert failed: ' . $stmt->error]);
}

?>
