<?php
// Database Setup Script
header('Content-Type: application/json');

$host = 'localhost';
$user = 'root';
$pass = '';

try {
    // Connect to MySQL without database
    $conn = new PDO("mysql:host=$host;charset=utf8mb4", $user, $pass);
    
    // Read and execute SQL file
    $sqlFile = __DIR__ . '/setup-database.sql';
    
    if (!file_exists($sqlFile)) {
        echo json_encode(['success' => false, 'message' => 'SQL file not found']);
        exit();
    }
    
    $sql = file_get_contents($sqlFile);
    
    // Execute SQL statements
    $conn->exec($sql);
    
    echo json_encode([
        'success' => true,
        'message' => 'Database setup completed successfully! All tables and sample data created.'
    ]);
    
} catch (PDOException $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Error: ' . $e->getMessage()
    ]);
}
?>
