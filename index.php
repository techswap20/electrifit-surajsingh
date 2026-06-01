<?php
/**
 * ElectriFit Frontend Router
 * Serves the dist/index.html for all frontend routes
 */

// Get the request path
$request_uri = $_SERVER['REQUEST_URI'];
$request_uri = parse_url($request_uri, PHP_URL_PATH);

// Check if requesting an API endpoint
if (strpos($request_uri, '/electrifit/backend/api/') !== false || 
    strpos($request_uri, '/electrifit/api/') !== false) {
    // Redirect API requests to backend
    $path = str_replace('/electrifit/', '', $request_uri);
    $_SERVER['REQUEST_URI'] = $path;
    include_once 'backend/router.php';
    exit();
}

// Check if it's a static asset
if (strpos($request_uri, '/electrifit/assets/') !== false) {
    $file = 'dist/' . str_replace('/electrifit/', '', $request_uri);
    if (file_exists($file)) {
        // Determine MIME type
        $ext = pathinfo($file, PATHINFO_EXTENSION);
        $mimes = [
            'js' => 'application/javascript',
            'css' => 'text/css',
            'jpg' => 'image/jpeg',
            'jpeg' => 'image/jpeg',
            'png' => 'image/png',
            'gif' => 'image/gif',
            'svg' => 'image/svg+xml',
            'avif' => 'image/avif',
            'woff' => 'font/woff',
            'woff2' => 'font/woff2'
        ];
        $mime = $mimes[$ext] ?? 'application/octet-stream';
        header('Content-Type: ' . $mime);
        header('Cache-Control: public, max-age=31536000');
        readfile($file);
        exit();
    }
}

// For all other requests, serve the SPA index.html
header('Content-Type: text/html; charset=UTF-8');
readfile('dist/index.html');
?>
