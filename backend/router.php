<?php
/**
 * Router for PHP Development Server
 * Handles API requests and serves static files
 */

$request_uri = $_SERVER['REQUEST_URI'];
$request_method = $_SERVER['REQUEST_METHOD'];

// Handle CORS
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS, PUT, DELETE');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($request_method === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Parse the request URI to extract the API endpoint
$parsed_url = parse_url($request_uri);
$path = $parsed_url['path'];

// Handle API requests - support both /api/ and /backend/api/ paths
if (strpos($path, '/backend/api/') === 0) {
    // Extract endpoint: /backend/api/products.php -> products.php
    $api_endpoint = substr($path, 13);
    
    // Build the file path
    $api_file = __DIR__ . '/api/' . $api_endpoint;
    
    // Check if file exists and include it
    if (file_exists($api_file) && is_file($api_file)) {
        require $api_file;
        exit();
    }
    
    // File not found - return error
    header('Content-Type: application/json');
    http_response_code(404);
    echo json_encode([
        'success' => false, 
        'error' => 'API endpoint not found: ' . $api_endpoint,
        'requested_file' => $api_file
    ]);
    exit();
}

if (strpos($path, '/api/') === 0) {
    // Extract endpoint: /api/products.php -> products.php
    $api_endpoint = substr($path, 5);
    
    // Build the file path
    $api_file = __DIR__ . '/api/' . $api_endpoint;
    
    // Check if file exists and include it
    if (file_exists($api_file) && is_file($api_file)) {
        require $api_file;
        exit();
    }
    
    // File not found - return error
    header('Content-Type: application/json');
    http_response_code(404);
    echo json_encode([
        'success' => false, 
        'error' => 'API endpoint not found: ' . $api_endpoint,
        'requested_file' => $api_file
    ]);
    exit();
}

// Serve uploaded files from /uploads/ directory (also support legacy /backend/uploads/ URLs)
if (strpos($request_uri, '/uploads/') === 0 || strpos($request_uri, '/backend/uploads/') === 0) {
    $normalizedUri = preg_replace('#^/backend/uploads/#', '/uploads/', $request_uri);
    $candidatePaths = [
        __DIR__ . $normalizedUri,
        __DIR__ . '/..' . $normalizedUri,
    ];
    $file_path = null;

    foreach ($candidatePaths as $candidate) {
        if (file_exists($candidate) && is_file($candidate)) {
            $file_path = $candidate;
            break;
        }
    }

    if ($file_path !== null) {
        // Set appropriate headers for file types
        $mime_types = [
            'jpg' => 'image/jpeg',
            'jpeg' => 'image/jpeg',
            'png' => 'image/png',
            'gif' => 'image/gif',
            'webp' => 'image/webp',
            'mp4' => 'video/mp4',
            'webm' => 'video/webm',
            'svg' => 'image/svg+xml',
        ];
        
        $ext = strtolower(pathinfo($file_path, PATHINFO_EXTENSION));
        if (isset($mime_types[$ext])) {
            header('Content-Type: ' . $mime_types[$ext]);
        }
        
        readfile($file_path);
        exit;
    } else {
        // If request was for an uploads file but not found, return 404 instead of serving SPA index
        http_response_code(404);
        header('Content-Type: text/plain; charset=utf-8');
        echo '404 Not Found';
        exit;
    }
}

// Serve static files from dist
$file_path = __DIR__ . '/../dist' . $request_uri;

// Check if file exists and serve it
if (file_exists($file_path)) {
    // Set appropriate headers for file types
    $mime_types = [
        'css' => 'text/css',
        'js' => 'application/javascript',
        'json' => 'application/json',
        'png' => 'image/png',
        'jpg' => 'image/jpeg',
        'jpeg' => 'image/jpeg',
        'gif' => 'image/gif',
        'svg' => 'image/svg+xml',
        'woff' => 'font/woff',
        'woff2' => 'font/woff2',
        'ttf' => 'font/ttf',
        'eot' => 'application/vnd.ms-fontobject',
    ];
    
    $ext = strtolower(pathinfo($file_path, PATHINFO_EXTENSION));
    if (isset($mime_types[$ext])) {
        header('Content-Type: ' . $mime_types[$ext]);
    }
    
    readfile($file_path);
    exit;
}

// Serve index.html for SPA routing
$index_file = __DIR__ . '/../dist/index.html';
if (file_exists($index_file)) {
    header('Content-Type: text/html; charset=utf-8');
    readfile($index_file);
    exit;
}

// 404
http_response_code(404);
echo '404 Not Found';
exit;
?>
