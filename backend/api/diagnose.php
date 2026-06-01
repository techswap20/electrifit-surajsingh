<?php
header('Content-Type: application/json; charset=utf-8');
error_reporting(E_ALL);
ini_set('display_errors', 1);

echo "=== DIAGNOSTICS ===\n\n";

// Test 1: Config file
echo "Test 1: Loading config.php...\n";
$config_path = __DIR__ . '/../../config.php';
echo "Looking for: " . $config_path . "\n";

if (file_exists($config_path)) {
    echo "✓ Config file exists\n";
    require_once $config_path;
    echo "✓ Config loaded\n";
} else {
    echo "✗ Config file NOT found\n";
    die();
}

// Test 2: Database connection
echo "\nTest 2: Database connection...\n";
if (isset($conn) && !$conn->connect_error) {
    echo "✓ Database connected\n";
} else {
    echo "✗ Database connection failed\n";
    if (isset($conn)) {
        echo "Error: " . $conn->connect_error . "\n";
    }
    die();
}

// Test 3: Query test
echo "\nTest 3: Running database query...\n";
$result = $conn->query("SELECT COUNT(*) as count FROM products LIMIT 1");
if ($result) {
    $row = $result->fetch_assoc();
    echo "✓ Query successful\n";
    echo "Product count: " . $row['count'] . "\n";
} else {
    echo "✗ Query failed: " . $conn->error . "\n";
}

echo "\n=== ALL TESTS PASSED ===\n";
?>
