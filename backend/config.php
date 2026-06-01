<?php
// Database Configuration - Auto-detect local vs production
$is_localhost = (
    (isset($_SERVER['HTTP_HOST']) && 
    (strpos($_SERVER['HTTP_HOST'], 'localhost') !== false || 
     strpos($_SERVER['HTTP_HOST'], '127.0.0.1') !== false ||
     $_SERVER['HTTP_HOST'] === 'localhost:8000'))
    || php_sapi_name() === 'cli'
);

if ($is_localhost) {
    // Local development configuration - XAMPP defaults
    define('DB_HOST', 'localhost');
    define('DB_USER', 'root');
    define('DB_PASS', '');  // XAMPP default: no password
    define('DB_NAME', 'elect_22');  // Local database name
} else {
    // Production configuration
    define('DB_HOST', 'localhost');
    define('DB_USER', 'u924668490_electrifitin');
    define('DB_PASS', 'Webcare@2025');
    define('DB_NAME', 'u924668490_electrifitin');
}

// Create database connection using MySQLi (for compatibility with existing code)
function getDBConnection() {
    mysqli_report(MYSQLI_REPORT_OFF);

    $hostsToTry = [DB_HOST];
    if (DB_HOST === 'localhost') {
        $hostsToTry[] = '127.0.0.1';
    }

    $lastError = null;
    foreach (array_unique($hostsToTry) as $host) {
        $conn = mysqli_init();
        if (!$conn) {
            $lastError = 'Failed to initialize MySQLi';
            continue;
        }

        $conn->options(MYSQLI_OPT_SSL_VERIFY_SERVER_CERT, false);
        if (@$conn->real_connect($host, DB_USER, DB_PASS, DB_NAME)) {
            $conn->set_charset('utf8mb4');
            return $conn;
        }

        $lastError = $conn->connect_error ?: 'Unknown MySQL connection error';
    }

    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Database connection failed: ' . $lastError,
        'debug' => [
            'host' => DB_HOST,
            'user' => DB_USER,
            'database' => DB_NAME
        ]
    ]);
    exit();
}

// CORS Headers
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Content-Type: application/json');

// Handle preflight requests
if (isset($_SERVER['REQUEST_METHOD']) && $_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Helper function to send JSON response
if (!function_exists('sendResponse')) {
    function sendResponse($data, $statusCode = 200) {
        http_response_code($statusCode);
        echo json_encode($data);
        exit();
    }
}

// ✅ FIXED Helper function (ARRAY SAFE)
function validateRequired($data, $fields) {
    $missing = [];

    foreach ($fields as $field) {

        // field missing
        if (!isset($data[$field])) {
            $missing[] = $field;
            continue;
        }

        // array field (like items)
        if (is_array($data[$field])) {
            if (empty($data[$field])) {
                $missing[] = $field;
            }
        }
        // string / number field
        else {
            if (trim((string)$data[$field]) === '') {
                $missing[] = $field;
            }
        }
    }

    return $missing;
}

// Create global database connection for use in API files
$conn = getDBConnection();

// ---------- PUBLIC BASE URL ----------
// Can be overridden via environment variable PUBLIC_BASE_URL (useful for production)
$publicBase = getenv('PUBLIC_BASE_URL') ?: null;
if (!$publicBase) {
    // Try to infer from the current request when not running on CLI
    if (isset($_SERVER['HTTP_HOST'])) {
        $scheme = 'http';
        if ((!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || (isset($_SERVER['SERVER_PORT']) && $_SERVER['SERVER_PORT'] == 443)) {
            $scheme = 'https';
        } elseif (!empty($_SERVER['HTTP_X_FORWARDED_PROTO'])) {
            $scheme = explode(',', $_SERVER['HTTP_X_FORWARDED_PROTO'])[0];
        }

        $scriptName = $_SERVER['SCRIPT_NAME'] ?? '';
        $scriptDir = rtrim(str_replace('\\', '/', dirname($scriptName)), '/');
        // If script is inside /backend/api or /api, remove that suffix to get the base path
        if (substr($scriptDir, -12) === '/backend/api') {
            $basePath = substr($scriptDir, 0, -12);
        } elseif (substr($scriptDir, -4) === '/api') {
            $basePath = substr($scriptDir, 0, -4);
        } else {
            $basePath = $scriptDir;
        }

        $host = trim(explode(',', $_SERVER['HTTP_X_FORWARDED_HOST'] ?? ($_SERVER['HTTP_HOST'] ?? ''))[0]);
        $publicBase = rtrim($scheme . '://' . $host . ($basePath ? $basePath : ''), '/');
    }
}

if (!$publicBase) $publicBase = '';
define('PUBLIC_BASE_URL', $publicBase);
?>

