<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);

echo "Debug - Testing products.php include\n\n";

// Test mock-data.php
echo "1. Testing mock-data.php...\n";
try {
    require_once __DIR__ . '/backend/api/mock-data.php';
    echo "✓ mock-data.php loaded\n";
    echo "  getMockProducts() exists: " . (function_exists('getMockProducts') ? 'YES' : 'NO') . "\n";
    echo "  isDbConnected() exists: " . (function_exists('isDbConnected') ? 'YES' : 'NO') . "\n";
} catch (Exception $e) {
    echo "✗ Error loading mock-data.php: " . $e->getMessage() . "\n";
}

echo "\n2. Testing config.php...\n";
try {
    require_once __DIR__ . '/backend/config.php';
    echo "✓ config.php loaded\n";
    echo "  getDBConnection() exists: " . (function_exists('getDBConnection') ? 'YES' : 'NO') . "\n";
    $conn = @getDBConnection();
    echo "  Connection result: " . ($conn ? 'Object' : 'NULL') . "\n";
} catch (Exception $e) {
    echo "✗ Error loading config.php: " . $e->getMessage() . "\n";
}

echo "\nDone.\n";
?>
