<?php
// ---------- HEADERS ----------
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// ---------- PREFLIGHT ----------
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// ---------- FILE CHECK ----------
if (!isset($_FILES['image'])) {
    echo json_encode([
        "success" => false,
        "message" => "No image file received"
    ]);
    exit;
}

$file = $_FILES['image'];

// ---------- UPLOAD ERROR ----------
if ($file['error'] !== UPLOAD_ERR_OK) {
    echo json_encode([
        "success" => false,
        "message" => "Upload error code: " . $file['error']
    ]);
    exit;
}

// ---------- VALIDATION ----------
$allowedExtensions = ['jpg', 'jpeg', 'png', 'gif', 'webp'];
$fileExtension = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));

if (!in_array($fileExtension, $allowedExtensions)) {
    echo json_encode([
        "success" => false,
        "message" => "Invalid file extension. Only JPG, PNG, GIF, and WebP allowed"
    ]);
    exit;
}

// Verify it's actually an image using getimagesize
$imageInfo = @getimagesize($file['tmp_name']);
if ($imageInfo === false) {
    echo json_encode([
        "success" => false,
        "message" => "File is not a valid image"
    ]);
    exit;
}

if ($file['size'] > 5 * 1024 * 1024) {
    echo json_encode([
        "success" => false,
        "message" => "Image size must be under 5MB"
    ]);
    exit;
}

// ---------- UPLOAD PATH ----------
$uploadDir = __DIR__ . '/../../uploads/products/';

if (!is_dir($uploadDir)) {
    mkdir($uploadDir, 0777, true);
}

// ---------- FILE NAME ----------
$ext = pathinfo($file['name'], PATHINFO_EXTENSION);
$filename = uniqid('product_', true) . '.' . $ext;
$targetPath = $uploadDir . $filename;

// ---------- MOVE FILE ----------
if (!move_uploaded_file($file['tmp_name'], $targetPath)) {
    echo json_encode([
        "success" => false,
        "message" => "Failed to move uploaded file"
    ]);
    exit;
}
// Prefer a configured public base URL when available (set via backend/config.php or env var)
// Include config to pick up PUBLIC_BASE_URL if it's defined
@include_once __DIR__ . '/../config.php';

$publicBase = (defined('PUBLIC_BASE_URL') && PUBLIC_BASE_URL) ? rtrim(PUBLIC_BASE_URL, '/') : '';

if ($publicBase) {
    $imageUrl = $publicBase . '/uploads/products/' . $filename;
} else {
    // ---------- PUBLIC URL (inferred) ----------
    $scheme = 'http';
    if (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') {
        $scheme = 'https';
    } elseif (!empty($_SERVER['HTTP_X_FORWARDED_PROTO'])) {
        $scheme = explode(',', $_SERVER['HTTP_X_FORWARDED_PROTO'])[0];
    } elseif (!empty($_SERVER['REQUEST_SCHEME'])) {
        $scheme = $_SERVER['REQUEST_SCHEME'];
    } elseif (!empty($_SERVER['SERVER_PORT']) && $_SERVER['SERVER_PORT'] == 443) {
        $scheme = 'https';
    }
    $host = $_SERVER['HTTP_X_FORWARDED_HOST'] ?? $_SERVER['HTTP_HOST'] ?? $_SERVER['SERVER_NAME'] ?? 'localhost';
    $host = trim(explode(',', $host)[0]);

    $scriptName = $_SERVER['SCRIPT_NAME'] ?? '';
    $scriptDir = rtrim(str_replace('\\', '/', dirname($scriptName)), '/');
    $basePath = '';
    if (substr($scriptDir, -12) === '/backend/api') {
        $basePath = substr($scriptDir, 0, -12);
    } elseif (substr($scriptDir, -4) === '/api') {
        $basePath = substr($scriptDir, 0, -4);
    } else {
        $basePath = $scriptDir;
    }
    $basePath = rtrim($basePath, '/');
    $imageUrl = $scheme . '://' . $host . ($basePath ? $basePath : '') . '/uploads/products/' . $filename;
}

// ---------- RESPONSE ----------
// Return relative path - let frontend build full URL using its BACKEND_URL
// This ensures images work correctly regardless of frontend/backend host/port differences
$relativePath = '/uploads/products/' . $filename;

echo json_encode([
    "success" => true,
    "url" => $relativePath,
    "image_url" => $relativePath
]);
