<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Define sendResponse function if not already defined
if (!function_exists('sendResponse')) {
    function sendResponse($data, $statusCode = 200) {
        http_response_code($statusCode);
        echo json_encode($data);
        exit();
    }
}

// Now include config
require_once __DIR__ . '/../config.php';

// Validation function
function validateImageFile($file) {
    // Check file size (max 5MB)
    $maxSize = 5 * 1024 * 1024; // 5MB in bytes
    if ($file['size'] > $maxSize) {
        return ['valid' => false, 'message' => 'File size must be less than 5MB'];
    }

    // Check file extension
    $allowedExtensions = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'avif'];
    $fileExtension = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));

    if (!in_array($fileExtension, $allowedExtensions)) {
        return ['valid' => false, 'message' => 'Invalid file extension. Only JPG, PNG, GIF, WebP, and AVIF allowed'];
    }

    // Verify it's actually an image file using getimagesize
    $imageInfo = @getimagesize($file['tmp_name']);
    if ($imageInfo === false) {
        return ['valid' => false, 'message' => 'File is not a valid image'];
    }

    // Additional MIME type check if fileinfo is available
    if (function_exists('finfo_file')) {
        $allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'image/avif'];
        $finfo = finfo_open(FILEINFO_MIME_TYPE);
        $mimeType = finfo_file($finfo, $file['tmp_name']);
        finfo_close($finfo);

        if ($mimeType && !in_array($mimeType, $allowedTypes)) {
            return ['valid' => false, 'message' => 'Invalid file type. Only JPG, PNG, GIF, WebP, and AVIF allowed'];
        }
    }

    return ['valid' => true];
}

// Get upload error message
function getUploadErrorMessage($errorCode) {
    switch ($errorCode) {
        case UPLOAD_ERR_INI_SIZE:
        case UPLOAD_ERR_FORM_SIZE:
            return 'File is too large';
        case UPLOAD_ERR_PARTIAL:
            return 'File was only partially uploaded';
        case UPLOAD_ERR_NO_FILE:
            return 'No file was uploaded';
        case UPLOAD_ERR_NO_TMP_DIR:
            return 'Missing temporary folder';
        case UPLOAD_ERR_CANT_WRITE:
            return 'Failed to write file to disk';
        case UPLOAD_ERR_EXTENSION:
            return 'File upload stopped by extension';
        default:
            return 'Unknown upload error';
    }
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendResponse(['success' => false, 'message' => 'Only POST method allowed'], 405);
}

// Check if file was uploaded
if (!isset($_FILES['image']) || $_FILES['image']['error'] !== UPLOAD_ERR_OK) {
    $errorMsg = isset($_FILES['image']) ? getUploadErrorMessage($_FILES['image']['error']) : 'No file uploaded';
    sendResponse(['success' => false, 'message' => $errorMsg], 400);
}

$file = $_FILES['image'];
$folder = isset($_POST['folder']) ? $_POST['folder'] : 'general';

// Validate file
$validation = validateImageFile($file);
if (!$validation['valid']) {
    sendResponse(['success' => false, 'message' => $validation['message']], 400);
}

// Create upload directory structure using absolute paths based on this script's location
$uploadBaseDir = __DIR__ . '/../../uploads/';
$uploadDir = $uploadBaseDir . $folder . '/';

if (!is_dir($uploadBaseDir)) {
    mkdir($uploadBaseDir, 0755, true);
}

if (!is_dir($uploadDir)) {
    mkdir($uploadDir, 0755, true);
}

// Generate unique filename
$fileExtension = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
$uniqueFilename = uniqid() . '_' . time() . '.' . $fileExtension;
$uploadPath = $uploadDir . $uniqueFilename;

// Move uploaded file
if (move_uploaded_file($file['tmp_name'], $uploadPath)) {
    $relativePath = '/uploads/' . $folder . '/' . $uniqueFilename;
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
    $fileUrl = $scheme . '://' . $host . $relativePath;

    sendResponse([
        'success' => true,
        'message' => 'File uploaded successfully',
        'url' => $fileUrl,
        'path' => $relativePath,
        'filename' => $uniqueFilename
    ]);
} else {
    sendResponse(['success' => false, 'message' => 'Failed to move uploaded file'], 500);
}
?>