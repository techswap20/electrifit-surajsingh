<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE');
header('Access-Control-Allow-Headers: Content-Type');

require_once __DIR__ . '/../config.php';
require_once __DIR__ . '/mock-data.php';

// Handle preflight requests
if (isset($_SERVER['REQUEST_METHOD']) && $_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Helper function for safe database quoting
function safeQuote($conn, $value) {
    if ($value === null) return 'NULL';
    return "'" . $conn->real_escape_string($value) . "'";
}

function buildPublicUploadPath($relativePath) {
    // Return relative path like /uploads/sliders/... 
    // This will be normalized on the frontend
    return '/' . ltrim($relativePath, '/');
}

function normalize_url_path($path) {
    if (empty($path)) return '';
    $parts = explode('/', $path);
    $resolved = [];
    foreach ($parts as $part) {
        if (!$part || $part === '.') continue;
        if ($part === '..') {
            if (!empty($resolved)) array_pop($resolved);
            continue;
        }
        $resolved[] = $part;
    }
    return '/' . implode('/', $resolved);
}

function normalize_image_url($url) {
    if (empty($url) || !is_string($url)) {
        return '';
    }

    $url = trim($url);

    // If it's a full URL, extract just the path part
    if (stripos($url, 'http://') === 0 || stripos($url, 'https://') === 0) {
        $parts = parse_url($url);
        if ($parts === false) {
            return '';
        }
        $path = $parts['path'] ?? '';
    } else {
        $path = $url;
    }

    // Normalize the path - ensure it's a relative path
    // Always strip /backend/ prefix if present since frontend accesses via /uploads/ directly
    if (strpos($path, '/backend/uploads/') === 0) {
        // Convert /backend/uploads/ to /uploads/
        $normalizedPath = normalize_url_path(str_replace('/backend/uploads/', '/uploads/', $path));
    } elseif (strpos($path, '/uploads/') === 0) {
        // Already in correct format - just normalize
        $normalizedPath = normalize_url_path($path);
    } else {
        $normalizedPath = normalize_url_path($path[0] === '/' ? $path : '/' . $path);
    }

    // ALWAYS return relative path - let frontend build full URL with its BACKEND_URL
    // This ensures images work correctly regardless of frontend/backend host/port differences
    return $normalizedPath;
}

$method = $_SERVER['REQUEST_METHOD'];

// ⚠️ Check database connection - if down, use mock data
$conn = getDBConnection();
if (!$conn || !isDbConnected($conn)) {
    // Database is unavailable - return mock data
    echo json_encode([
        'success' => true,
        'data' => getMockSliders(),
        'count' => count(getMockSliders()),
        'notice' => 'Mock data returned - MySQL database unavailable. Please start MySQL in WAMP!'
    ]);
    exit();
}

try {
    if ($method === 'GET') {
        // Get all sliders
        $sql = "SELECT * FROM sliders ORDER BY id DESC";
        $result = $conn->query($sql);
        
        if ($result) {
            $sliders = [];
            while ($row = $result->fetch_assoc()) {
                // Normalize image URLs to be consistent with frontend expectations
                if (!empty($row['image'])) {
                    $row['image'] = normalize_image_url($row['image']);
                }
                if (!empty($row['video'])) {
                    $row['video'] = normalize_image_url($row['video']);
                }
                $sliders[] = $row;
            }
            echo json_encode(['success' => true, 'data' => $sliders, 'count' => count($sliders)]);
        } else {
            http_response_code(500);
            echo json_encode(['success' => false, 'error' => 'Database error']);
        }
    } 
    else if ($method === 'POST') {
        // Create new slider - handle both FormData (file upload) and JSON
        $title = 'Slider ' . date('Y-m-d H:i:s');
        $content = '';
        $button_text = '';
        $button_link = '/';
        $image = null;
        $video = null;
        
        // Check if we have FormData with file upload
        if (isset($_FILES['media']) && $_FILES['media']['error'] === UPLOAD_ERR_OK) {
            // Handle file upload
            $file = $_FILES['media'];
            $allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/avif', 'video/mp4', 'video/webm'];
            $allowedExtensions = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'avif', 'mp4', 'webm'];
            $fileExtension = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
            
            if (!in_array($file['type'], $allowedTypes) && !in_array($fileExtension, $allowedExtensions)) {
                http_response_code(400);
                echo json_encode(['success' => false, 'error' => 'Invalid file type. Only images and videos allowed']);
                exit();
            }
            
            if ($file['size'] > 50 * 1024 * 1024) {
                http_response_code(400);
                echo json_encode(['success' => false, 'error' => 'File too large. Maximum 50MB']);
                exit();
            }
            
            if (!is_dir(__DIR__ . '/../../uploads/sliders')) {
                mkdir(__DIR__ . '/../../uploads/sliders', 0755, true);
            }
            
            $ext = pathinfo($file['name'], PATHINFO_EXTENSION);
            $filename = 'slider_' . uniqid() . '.' . $ext;
            $filepath = __DIR__ . '/../../uploads/sliders/' . $filename;
            
            if (move_uploaded_file($file['tmp_name'], $filepath)) {
                $publicPath = buildPublicUploadPath('uploads/sliders/' . $filename);
                if (strpos($file['type'], 'video/') === 0) {
                    $video = $publicPath;
                } else {
                    $image = $publicPath;
                }
            } else {
                http_response_code(500);
                echo json_encode(['success' => false, 'error' => 'Failed to save uploaded file']);
                exit();
            }
            
            if (isset($_POST['button_link']) && !empty($_POST['button_link'])) {
                $button_link = $_POST['button_link'];
            }
        } else {
            // Fall back to JSON input for base64 images
            $data = json_decode(file_get_contents('php://input'), true);
            
            $title = $data['title'] ?? $title;
            $content = $data['content'] ?? $content;
            $button_text = $data['button_text'] ?? $button_text;
            $button_link = $data['button_link'] ?? $button_link;
            $image_data = $data['image'] ?? null;
            
            if ($image_data && strpos($image_data, 'data:image') === 0) {
                $decoded = base64_decode(preg_replace('#^data:image/[^;]+;base64,#', '', $image_data));
                $filename = 'slider_' . time() . '.png';
                $filepath = __DIR__ . '/../../uploads/sliders/' . $filename;
                
                if (!is_dir(__DIR__ . '/../../uploads/sliders')) {
                    mkdir(__DIR__ . '/../../uploads/sliders', 0755, true);
                }
                
                if (file_put_contents($filepath, $decoded)) {
                    $image = buildPublicUploadPath('uploads/sliders/' . $filename);
                } else {
                    http_response_code(500);
                    echo json_encode(['success' => false, 'error' => 'Failed to save image']);
                    exit();
                }
            }
        }
        
        $stmt = $conn->prepare("INSERT INTO sliders (title, content, button_text, button_link, image, video) VALUES (?, ?, ?, ?, ?, ?)");
        if (!$stmt) {
            http_response_code(500);
            echo json_encode(['success' => false, 'error' => 'Database error: ' . $conn->error]);
            exit();
        }
        
        $stmt->bind_param('ssssss', $title, $content, $button_text, $button_link, $image, $video);
        
        if ($stmt->execute()) {
            http_response_code(201);
            echo json_encode(['success' => true, 'id' => $conn->insert_id]);
        } else {
            http_response_code(400);
            echo json_encode(['success' => false, 'error' => 'Failed to create slider', 'message' => $conn->error]);
        }
        $stmt->close();
    }
    else if ($method === 'PUT') {
        // Update slider
        $data = json_decode(file_get_contents('php://input'), true);
        
        $id = (int)($data['id'] ?? 0);
        if (!$id) {
            http_response_code(400);
            echo json_encode(['success' => false, 'error' => 'Missing slider ID']);
            exit();
        }
        
        $title = safeQuote($conn, $data['title'] ?? '');
        $content = safeQuote($conn, $data['content'] ?? '');
        $button_text = safeQuote($conn, $data['button_text'] ?? '');
        $button_link = safeQuote($conn, $data['button_link'] ?? '');
        $image = $data['image'] ?? null;
        
        // Handle image update
        if ($image && strpos($image, 'data:image') === 0) {
            $image_data = base64_decode(preg_replace('#^data:image/[^;]+;base64,#', '', $image));
            $filename = 'slider_' . time() . '.png';
            $filepath = __DIR__ . '/../../uploads/sliders/' . $filename;
            
            if (!is_dir(__DIR__ . '/../../uploads/sliders')) {
                mkdir(__DIR__ . '/../../uploads/sliders', 0755, true);
            }
            
            file_put_contents($filepath, $image_data);
            $image = safeQuote($conn, buildPublicUploadPath('uploads/sliders/' . $filename));
            $sql = "UPDATE sliders SET title=$title, content=$content, button_text=$button_text, 
                    button_link=$button_link, image=$image WHERE id=$id";
        } else {
            $sql = "UPDATE sliders SET title=$title, content=$content, button_text=$button_text, 
                    button_link=$button_link WHERE id=$id";
        }
        
        if ($conn->query($sql)) {
            echo json_encode(['success' => true]);
        } else {
            http_response_code(400);
            echo json_encode(['success' => false, 'error' => 'Failed to update slider', 'message' => $conn->error]);
        }
    }
    else if ($method === 'DELETE') {
        // Delete slider
        $id = (int)($_GET['id'] ?? 0);
        if (!$id) {
            http_response_code(400);
            echo json_encode(['success' => false, 'error' => 'Missing slider ID']);
            exit();
        }
        
        // Get image path to delete
        $sql = "SELECT image FROM sliders WHERE id=$id";
        $result = $conn->query($sql);
        if ($result && $row = $result->fetch_assoc()) {
            $paths = [];
            if (!empty($row['image'])) {
                $paths[] = $row['image'];
            }
            if (!empty($row['video'])) {
                $paths[] = $row['video'];
            }
            foreach ($paths as $path) {
                $relative = $path;
                if (strpos($relative, '/backend/') === 0) {
                    $relative = substr($relative, strlen('/backend/'));
                } else {
                    $relative = ltrim($relative, '/');
                }
                $filePath = __DIR__ . '/../' . $relative;
                if (file_exists($filePath)) {
                    @unlink($filePath);
                }
            }
        }
        
        $sql = "DELETE FROM sliders WHERE id=$id";
        
        if ($conn->query($sql)) {
            echo json_encode(['success' => true]);
        } else {
            http_response_code(400);
            echo json_encode(['success' => false, 'error' => 'Failed to delete slider', 'message' => $conn->error]);
        }
    }
    else {
        http_response_code(405);
        echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Error: ' . $e->getMessage()]);
}
?>
