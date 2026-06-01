<?php
// Image serving endpoint with CORS headers for dev server access
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: *');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$path = isset($_GET['path']) ? $_GET['path'] : '';

// Security: validate the path to prevent directory traversal
$path = str_replace(['../', '..\\'], '', $path);
if (strpos($path, '..') !== false || strpos($path, './') !== false) {
    http_response_code(400);
    exit('Invalid path');
}

// Build full file path
$filePath = __DIR__ . '/../' . $path;

// Check if file exists
if (!file_exists($filePath) || !is_file($filePath)) {
    http_response_code(404);
    exit('Image not found');
}

// Get MIME type
$mimeType = mime_content_type($filePath);
if (!$mimeType) {
    $ext = strtolower(pathinfo($filePath, PATHINFO_EXTENSION));
    $mimeTypes = [
        'jpg' => 'image/jpeg',
        'jpeg' => 'image/jpeg',
        'png' => 'image/png',
        'gif' => 'image/gif',
        'webp' => 'image/webp',
        'avif' => 'image/avif',
        'svg' => 'image/svg+xml',
    ];
    $mimeType = $mimeTypes[$ext] ?? 'application/octet-stream';
}

header('Content-Type: ' . $mimeType);
header('Content-Length: ' . filesize($filePath));
header('Cache-Control: public, max-age=31536000');

readfile($filePath);
?>
