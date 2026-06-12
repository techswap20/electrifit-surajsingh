<?php
mysqli_report(MYSQLI_REPORT_OFF);

echo "Testing MySQL Connection...\n";
echo "==========================\n\n";

// Test 1: Direct connection
echo "1. Testing direct MySQL connection:\n";
$conn = @mysqli_connect('localhost', 'root', '', 'elect_22');

if ($conn) {
    echo "   ✓ CONNECTED!\n";
    
    // Test products count
    $result = $conn->query("SELECT COUNT(*) as count FROM products");
    if ($result) {
        $row = $result->fetch_assoc();
        echo "   ✓ Products in database: " . $row['count'] . "\n";
    }
    
    // Test categories
    $result = $conn->query("SELECT COUNT(*) as count FROM categories");
    if ($result) {
        $row = $result->fetch_assoc();
        echo "   ✓ Categories in database: " . $row['count'] . "\n";
    }
    
    // Test sliders
    $result = $conn->query("SELECT COUNT(*) as count FROM sliders");
    if ($result) {
        $row = $result->fetch_assoc();
        echo "   ✓ Sliders in database: " . $row['count'] . "\n";
    }
    
    $conn->close();
} else {
    echo "   ✗ FAILED to connect!\n";
    echo "   Error: " . mysqli_connect_error() . "\n";
}

echo "\n2. Testing config.php getDBConnection():\n";
require_once __DIR__ . '/backend/config.php';
$conn2 = getDBConnection();
if ($conn2) {
    echo "   ✓ Config.php connection works!\n";
    $conn2->close();
} else {
    echo "   ✗ Config.php connection failed!\n";
}

echo "\nDone.\n";
?>
