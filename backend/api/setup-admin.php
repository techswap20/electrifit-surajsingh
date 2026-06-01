<?php
// Create Admin User Script
require_once __DIR__ . '/../config.php';

try {
    // $conn is already created in config.php
    
    // Check if admin user already exists
    $checkStmt = $conn->prepare("SELECT * FROM users WHERE email = ?");
    $checkStmt->execute(['admin@electrifit.com']);
    $existingUser = $checkStmt->fetch();
    
    if ($existingUser) {
        echo json_encode([
            'success' => true,
            'message' => 'Admin user already exists',
            'user' => [
                'id' => $existingUser['id'],
                'email' => $existingUser['email'],
                'name' => $existingUser['name']
            ]
        ]);
        exit;
    }
    
    // Hash password using bcrypt
    $password = 'admin123';
    $hashedPassword = password_hash($password, PASSWORD_BCRYPT, ['cost' => 10]);
    
    // Insert new admin user
    $insertStmt = $conn->prepare("
        INSERT INTO users (name, email, password, phone, role) 
        VALUES (?, ?, ?, ?, ?)
    ");
    
    $insertStmt->execute([
        'Administrator',
        'admin@electrifit.com',
        $hashedPassword,
        '9876543210',
        'admin'
    ]);
    
    echo json_encode([
        'success' => true,
        'message' => 'Admin user created successfully!',
        'credentials' => [
            'email' => 'admin@electrifit.com',
            'password' => 'admin123'
        ]
    ]);
    
} catch (PDOException $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Error: ' . $e->getMessage()
    ]);
}
?>
