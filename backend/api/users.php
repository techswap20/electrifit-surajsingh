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

// Ensure 'capabilities' column exists on users table (JSON/longtext)
if ($r = $conn->query("SHOW COLUMNS FROM users LIKE 'capabilities'")) {
    if ($r->num_rows === 0) {
        @ $conn->query("ALTER TABLE users ADD COLUMN capabilities LONGTEXT DEFAULT NULL");
    }
}

$method = $_SERVER['REQUEST_METHOD'];

try {
    if ($method === 'GET') {
        if (isset($_GET['id'])) {
            // Get single user
            $id = intval($_GET['id']);
            $stmt = $conn->prepare("
                SELECT id, name, email, phone, role, capabilities, created_at
                FROM users
                WHERE id = ?
            ");
            $stmt->bind_param("i", $id);
            $stmt->execute();
            $result = $stmt->get_result();
            $user = $result->fetch_assoc();

            if ($user) {
                echo json_encode(['success' => true, 'data' => $user]);
            } else {
                http_response_code(404);
                echo json_encode(['success' => false, 'message' => 'User not found']);
            }
        } else {
            // Get all users
            $result = $conn->query("
                SELECT id, name, email, phone, role, capabilities, created_at
                FROM users
                ORDER BY id DESC
            ");
            $users = [];
            
            while ($row = $result->fetch_assoc()) {
                $users[] = $row;
            }

            echo json_encode(['success' => true, 'data' => $users, 'count' => count($users)]);
        }
    } else if ($method === 'POST') {
        // Add user
        $data = json_decode(file_get_contents("php://input"), true);

        if (!isset($data['name']) || !isset($data['email']) || !isset($data['password']) || !isset($data['role'])) {
            http_response_code(422);
            echo json_encode(['success' => false, 'message' => 'Missing required fields: name, email, password, role']);
            exit();
        }

        // Email duplicate check
        $check = $conn->prepare("SELECT id FROM users WHERE email = ?");
        $check->bind_param("s", $data['email']);
        $check->execute();
        if ($check->get_result()->num_rows > 0) {
            http_response_code(409);
            echo json_encode(['success' => false, 'message' => 'Email already exists']);
            exit();
        }

        $stmt = $conn->prepare("
                INSERT INTO users (name, email, password, phone, role, capabilities, created_at)
                VALUES (?, ?, ?, ?, ?, ?, NOW())
        ");
        
        $hashed_password = password_hash($data['password'], PASSWORD_BCRYPT);
        $phone = $data['phone'] ?? null;
            $capabilities_json = isset($data['capabilities']) ? json_encode($data['capabilities']) : null;
        
        $stmt->bind_param("ssssss", 
            $data['name'], 
            $data['email'], 
            $hashed_password, 
            $phone, 
            $data['role'],
            $capabilities_json
        );

        if ($stmt->execute()) {
            echo json_encode(['success' => true, 'message' => 'User added successfully']);
        } else {
            http_response_code(500);
            echo json_encode(['success' => false, 'message' => 'Error adding user']);
        }
    } else if ($method === 'PUT') {
        // Update user role
        $data = json_decode(file_get_contents("php://input"), true);

            if (!isset($data['id'])) {
                http_response_code(422);
                echo json_encode(['success' => false, 'message' => 'Missing required field: id']);
                exit();
            }

            // Build dynamic update
            $fields = [];
            $params = [];
            $types = '';

            if (isset($data['role'])) {
                $fields[] = 'role = ?';
                $types .= 's';
                $params[] = $data['role'];
            }

            if (isset($data['capabilities'])) {
                $fields[] = 'capabilities = ?';
                $types .= 's';
                $params[] = json_encode($data['capabilities']);
            }

            if (empty($fields)) {
                echo json_encode(['success' => false, 'message' => 'No fields to update']);
                exit();
            }

            $types .= 'i';
            $params[] = $data['id'];

            $sql = 'UPDATE users SET ' . implode(', ', $fields) . ' WHERE id = ?';
            $stmt = $conn->prepare($sql);
            $stmt->bind_param($types, ...$params);
        
        if ($stmt->execute()) {
            echo json_encode(['success' => true, 'message' => 'User role updated']);
        } else {
            http_response_code(500);
            echo json_encode(['success' => false, 'message' => 'Error updating user']);
        }
    } else if ($method === 'DELETE') {
        // Delete user
        if (!isset($_GET['id'])) {
            http_response_code(422);
            echo json_encode(['success' => false, 'message' => 'User ID is required']);
            exit();
        }

        $id = intval($_GET['id']);
        $stmt = $conn->prepare("DELETE FROM users WHERE id = ?");
        $stmt->bind_param("i", $id);
        
        if ($stmt->execute()) {
            echo json_encode(['success' => true, 'message' => 'User deleted']);
        } else {
            http_response_code(500);
            echo json_encode(['success' => false, 'message' => 'Error deleting user']);
        }
    } else {
        http_response_code(405);
        echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Error: ' . $e->getMessage()]);
}
