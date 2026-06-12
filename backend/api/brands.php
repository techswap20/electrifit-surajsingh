<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if (isset($_SERVER['REQUEST_METHOD']) && $_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit();
}

require __DIR__ . '/../config.php';

function normalizeUploadsUrl($url) {
    if (!$url || !is_string($url)) return $url;

    $url = trim($url);
    if (preg_match('#^https?://#i', $url)) {
        $parts = parse_url($url);
        if ($parts !== false) {
            $host = strtolower($parts['host'] ?? '');
            $path = $parts['path'] ?? $url;
            if (in_array($host, ['127.0.0.1', 'localhost'], true)) {
                $url = $path;
            } else {
                return $url;
            }
        } else {
            return $url;
        }
    }
    if (strpos($url, '/backend/uploads/') === 0) {
        return $url;
    }
    if (strpos($url, '/uploads/') === 0) {
        $relativePath = ltrim(substr($url, strlen('/uploads/')), '/');
        $rootFile = __DIR__ . '/../../uploads/' . $relativePath;
        if (file_exists($rootFile)) {
            return '/uploads/' . $relativePath;
        }
        $backendFile = __DIR__ . '/../uploads/' . $relativePath;
        if (file_exists($backendFile)) {
            return '/backend/uploads/' . $relativePath;
        }
    }
    return $url;
}

// Convert PHP warnings/notices/exceptions into JSON responses to avoid HTML pages
ini_set('display_errors', 0);
error_reporting(E_ALL);
set_error_handler(function($errno, $errstr, $errfile, $errline) {
    http_response_code(500);
    header('Content-Type: application/json');
    echo json_encode(['success' => false, 'message' => "PHP Error: $errstr in $errfile on line $errline"]);
    exit();
});
set_exception_handler(function($ex) {
    http_response_code(500);
    header('Content-Type: application/json');
    echo json_encode(['success' => false, 'message' => $ex->getMessage()]);
    exit();
});

// Ensure brands table exists (create if missing) to avoid JSON-breaking PHP/SQL errors
$createSql = "CREATE TABLE IF NOT EXISTS `brands` (
    `id` INT PRIMARY KEY AUTO_INCREMENT,
    `name` VARCHAR(255) NOT NULL,
    `slug` VARCHAR(255) DEFAULT NULL,
    `image` VARCHAR(500) DEFAULT NULL,
    `description` TEXT DEFAULT NULL,
    `color` VARCHAR(24) DEFAULT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
)";
@$conn->query($createSql);

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

// Helper: save base64 data URL to uploads folder and return public URL
function save_base64_image($dataUrl, $folder = 'brands') {
    if (strpos($dataUrl, 'data:') !== 0) return false;
    $parts = explode(',', $dataUrl, 2);
    if (count($parts) !== 2) return false;
    $meta = $parts[0]; $data = $parts[1];
    // get mime
    if (!preg_match('/data:(image\/[^;]+);base64/', $meta, $m)) return false;
    $mime = $m[1];
    $ext = 'png';
    if ($mime === 'image/jpeg') $ext = 'jpg';
    else if ($mime === 'image/png') $ext = 'png';
    else if ($mime === 'image/gif') $ext = 'gif';
    else if ($mime === 'image/webp') $ext = 'webp';

    $bin = base64_decode($data);
    if ($bin === false) return false;

    $uploadsDir = realpath(__DIR__ . '/../../uploads') ?: (__DIR__ . '/../../uploads');
    if (!is_dir($uploadsDir . '/' . $folder)) @mkdir($uploadsDir . '/' . $folder, 0777, true);
    $filename = uniqid('brand_') . '.' . $ext;
    $path = $uploadsDir . '/' . $folder . '/' . $filename;
    if (file_put_contents($path, $bin) === false) return false;

    // return public URL path
    $urlPath = '/uploads/' . $folder . '/' . $filename;
    return $urlPath;
}

// GET list or single
if ($method === 'GET') {
    if (isset($_GET['id'])) {
        $id = intval($_GET['id']);
        $stmt = $conn->prepare("SELECT * FROM brands WHERE id = ?");
        $stmt->bind_param('i', $id);
        $stmt->execute();
        $res = $stmt->get_result();
        $row = $res->fetch_assoc();
        if ($row) {
            $row['image'] = normalizeUploadsUrl($row['image']);
            $row['logo'] = normalizeUploadsUrl($row['logo'] ?? $row['image'] ?? '');
            echo json_encode(['success' => true, 'data' => $row]);
        }
        else { http_response_code(404); echo json_encode(['success' => false, 'message' => 'Brand not found']); }
        exit();
    }

    // Support querying by slug
    if (isset($_GET['slug'])) {
        $slug = $_GET['slug'];
        $stmt = $conn->prepare("SELECT * FROM brands WHERE slug = ? OR name = ?");
        $stmt->bind_param('ss', $slug, $slug);
        $stmt->execute();
        $res = $stmt->get_result();
        $row = $res->fetch_assoc();
        if ($row) {
            $row['image'] = normalizeUploadsUrl($row['image']);
            $row['logo'] = normalizeUploadsUrl($row['logo'] ?? $row['image'] ?? '');
            echo json_encode(['success' => true, 'data' => $row]);
        }
        else { http_response_code(404); echo json_encode(['success' => false, 'message' => 'Brand not found']); }
        exit();
    }

    $q = "SELECT * FROM brands ORDER BY id DESC";
    $result = $conn->query($q);
    $rows = [];
    if ($result) while ($r = $result->fetch_assoc()) {
        $r['image'] = normalizeUploadsUrl($r['image']);
        $r['logo'] = normalizeUploadsUrl($r['logo'] ?? $r['image'] ?? '');
        $rows[] = $r;
    }
    echo json_encode(['success' => true, 'data' => $rows]);
    exit();
}

// Create
if ($method === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    if (!$input || empty($input['name'])) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Invalid input']);
        exit();
    }
    $name = $conn->real_escape_string($input['name']);
    $slug = isset($input['slug']) && $input['slug'] !== '' ? $conn->real_escape_string($input['slug']) : preg_replace('/[^a-z0-9]+/i', '-', strtolower($name));
    $image = $input['image'] ?? ($input['logo'] ?? null);
    $description = $input['description'] ?? null;
    $color = $input['color'] ?? null;

    // If image is a data URL, decode and save it to uploads/brands
    if (!empty($image) && is_string($image) && strpos($image, 'data:') === 0) {
        $saved = save_base64_image($image, 'brands');
        if ($saved) $image = $saved; else $image = null;
    }

    $stmt = $conn->prepare("INSERT INTO brands (name, slug, image, description, color) VALUES (?, ?, ?, ?, ?)");
    
    // Check if prepare succeeded
    if (!$stmt) {
        http_response_code(500);
        echo json_encode([
            'success' => false, 
            'message' => 'Database prepare error: ' . $conn->error
        ]);
        exit();
    }
    
    $stmt->bind_param('sssss', $name, $slug, $image, $description, $color);
    if ($stmt->execute()) {
        $id = $stmt->insert_id;
        // Mirror into legacy `logo` column if present for backward compatibility
        $r = @$conn->query("SHOW COLUMNS FROM brands LIKE 'logo'");
        if ($r && $r->num_rows > 0 && !empty($image)) {
            $conn->query("UPDATE brands SET logo='" . $conn->real_escape_string($image) . "' WHERE id=" . intval($id));
        }
        echo json_encode(['success' => true, 'message' => 'Brand created', 'id' => $id]);
    } else {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Insert failed: ' . $stmt->error]);
    }
    exit();
}

// Update
if ($method === 'PUT') {
    $input = json_decode(file_get_contents('php://input'), true);
    if (!$input || empty($input['id']) || empty($input['name'])) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Invalid input']);
        exit();
    }

    $id = intval($input['id']);
    $name = $conn->real_escape_string($input['name']);
    $slug = isset($input['slug']) && $input['slug'] !== '' ? $conn->real_escape_string($input['slug']) : preg_replace('/[^a-z0-9]+/i', '-', strtolower($name));
    $image = $input['image'] ?? ($input['logo'] ?? null);
    $description = $input['description'] ?? null;
    $color = $input['color'] ?? null;

    // Handle base64 image sent from frontend editor
    if (!empty($image) && is_string($image) && strpos($image, 'data:') === 0) {
        $saved = save_base64_image($image, 'brands');
        if ($saved) $image = $saved; else $image = null;
    }

    $stmt = $conn->prepare("UPDATE brands SET name = ?, slug = ?, image = ?, description = ?, color = ?, updated_at = NOW() WHERE id = ?");
    
    // Check if prepare succeeded
    if (!$stmt) {
        http_response_code(500);
        echo json_encode([
            'success' => false, 
            'message' => 'Database prepare error: ' . $conn->error
        ]);
        exit();
    }
    
    $stmt->bind_param('sssssi', $name, $slug, $image, $description, $color, $id);
    if ($stmt->execute()) {
        // Mirror into legacy `logo` column if present for backward compatibility
        $r = @$conn->query("SHOW COLUMNS FROM brands LIKE 'logo'");
        if ($r && $r->num_rows > 0 && !empty($image)) {
            $conn->query("UPDATE brands SET logo='" . $conn->real_escape_string($image) . "' WHERE id=" . intval($id));
        }
        echo json_encode(['success' => true, 'message' => 'Brand updated']);
    } else {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Update failed: ' . $stmt->error]);
    }
    exit();
}

// Delete
if ($method === 'DELETE') {
    if (!isset($_GET['id'])) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Missing id']);
        exit();
    }
    $id = intval($_GET['id']);
    $stmt = $conn->prepare("DELETE FROM brands WHERE id = ?");
    $stmt->bind_param('i', $id);
    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'message' => 'Brand deleted']);
    } else {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Delete failed: ' . $stmt->error]);
    }
    exit();
}

?>
