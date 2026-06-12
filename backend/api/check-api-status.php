<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

$response = [
    'timestamp' => date('Y-m-d H:i:s'),
    'php_version' => phpversion(),
    'php_sapi' => php_sapi_name(),
    'database' => [],
    'tables' => [],
    'sample_data' => []
];

// Test database connection
try {
    require_once __DIR__ . '/../config.php';
    
    $conn = getDBConnection();
    if ($conn) {
        $response['database']['status'] = 'CONNECTED ✓';
        $response['database']['version'] = $conn->server_info;
        
        // Check tables
        $result = $conn->query("SHOW TABLES");
        if ($result) {
            $tables = [];
            while ($row = $result->fetch_row()) {
                $tables[] = $row[0];
            }
            $response['tables'] = $tables;
        }
        
        // Check products count
        $result = $conn->query("SELECT COUNT(*) as count FROM products");
        if ($result) {
            $row = $result->fetch_assoc();
            $response['sample_data']['products_count'] = $row['count'];
        }
        
        // Check categories count
        $result = $conn->query("SELECT COUNT(*) as count FROM categories");
        if ($result) {
            $row = $result->fetch_assoc();
            $response['sample_data']['categories_count'] = $row['count'];
        }
        
        // Check sliders count
        $result = $conn->query("SELECT COUNT(*) as count FROM sliders");
        if ($result) {
            $row = $result->fetch_assoc();
            $response['sample_data']['sliders_count'] = $row['count'];
        }
        
        $conn->close();
    } else {
        $response['database']['status'] = 'FAILED ✗';
        $response['database']['error'] = 'Could not connect to database';
    }
} catch (Exception $e) {
    $response['database']['status'] = 'ERROR ✗';
    $response['database']['error'] = $e->getMessage();
}

echo json_encode($response, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
?>
