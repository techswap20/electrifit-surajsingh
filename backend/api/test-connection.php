<?php
header('Content-Type: text/plain; charset=utf-8');

echo "Testing database connection...\n";
echo "================================\n\n";

// Show PHP info
echo "PHP Version: " . phpversion() . "\n";
echo "PHP SAPI: " . php_sapi_name() . "\n\n";

// Try to include config
echo "Including config.php...\n";
try {
    require_once __DIR__ . '/../config.php';
    echo "✓ Config loaded\n\n";
} catch (Exception $e) {
    echo "✗ Error loading config: " . $e->getMessage() . "\n";
    exit(1);
}

// Show database config
echo "Database Configuration:\n";
echo "Host: " . DB_HOST . "\n";
echo "Database: " . DB_NAME . "\n";
echo "User: " . DB_USER . "\n\n";

// Try to connect
echo "Attempting to connect to database...\n";
try {
    $conn = getDBConnection();
    if ($conn) {
        echo "✓ Connected successfully!\n";
        echo "MySQL Version: " . $conn->server_info . "\n";
        
        // Test a simple query
        $result = $conn->query("SELECT 1 as test");
        if ($result) {
            echo "✓ Query test successful\n";
        }
    } else {
        echo "✗ Connection failed\n";
    }
} catch (Exception $e) {
    echo "✗ Connection error: " . $e->getMessage() . "\n";
}

echo "\n================================\n";
echo "If you see errors above, check:\n";
echo "1. Is MariaDB/MySQL service running? (Start it from WAMP)\n";
echo "2. Does database 'elect_22' exist?\n";
echo "3. Check WAMP panel for service status\n";
?>
