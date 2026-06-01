<?php
/**
 * Production Configuration - Deploy to Live Server
 * 
 * IMPORTANT: Update with YOUR live server credentials before deploying!
 * This file should be customized for each environment
 * 
 * For cPanel hosting:
 * - DB_HOST: Usually localhost (or provided by hosting)
 * - DB_USER: Your cPanel database username
 * - DB_PASS: Your database password
 * - DB_NAME: Your database name
 * 
 * For other hosting:
 * - Contact your hosting provider for database credentials
 */

// ===== DATABASE CONFIGURATION =====
// ⚠️ UPDATE THESE WITH YOUR LIVE SERVER CREDENTIALS
define('DB_HOST', 'localhost');                    // Database host
define('DB_USER', 'your_db_user_here');            // Database username
define('DB_PASS', 'your_db_password_here');        // Database password
define('DB_NAME', 'your_db_name_here');            // Database name

// ===== API CONFIGURATION =====
// ⚠️ UPDATE THESE WITH YOUR LIVE DOMAIN
define('API_URL', 'https://your-live-domain.com/backend/api');
define('FRONTEND_URL', 'https://your-live-domain.com');

// ===== UPLOAD CONFIGURATION =====
define('UPLOAD_BASE', dirname(__FILE__) . '/../uploads/');
define('UPLOAD_URL', 'https://your-live-domain.com/backend/uploads/');

// Environment
define('ENVIRONMENT', 'production');

// Debug mode (set to false in production)
define('DEBUG_MODE', false);

// Error reporting (off in production)
if (ENVIRONMENT === 'production') {
    ini_set('display_errors', 0);
    ini_set('log_errors', 1);
    ini_set('error_log', dirname(__FILE__) . '/error.log');
} else {
    ini_set('display_errors', 1);
    error_reporting(E_ALL);
}

// Create database connection
$conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);

// Check connection
if ($conn->connect_error) {
    if (DEBUG_MODE) {
        die(json_encode(['success' => false, 'error' => 'Connection failed: ' . $conn->connect_error]));
    } else {
        die(json_encode(['success' => false, 'error' => 'Database connection error']));
    }
}

// Set charset to utf8mb4
$conn->set_charset("utf8mb4");

// Allow CORS for your live domain
$allowed_origins = array(
    'https://yourdomain.com',
    'https://www.yourdomain.com',
    'http://localhost:5173', // Keep for local development
    'http://localhost:3000'
);

$origin = isset($_SERVER['HTTP_ORIGIN']) ? $_SERVER['HTTP_ORIGIN'] : '';

if (in_array($origin, $allowed_origins)) {
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Authorization');
}

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

?>
