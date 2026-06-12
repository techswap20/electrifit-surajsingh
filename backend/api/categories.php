<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once __DIR__ . '/../config.php';
require_once __DIR__ . '/mock-data.php';

function normalizeUploadsUrl($url) {
    if (!$url || !is_string($url)) return $url;

    $url = trim($url);

    // If the URL is already absolute, normalize local dev hosts to use the current backend scheme.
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

    // Prefer the exact backend uploads path when possible.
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

$method = $_SERVER['REQUEST_METHOD'];

// ⚠️ Check database connection - if down, use mock data
$conn = getDBConnection();
if (!$conn || !isDbConnected($conn)) {
    // Database is unavailable - return mock data
    echo json_encode([
        'success' => true,
        'data' => getMockCategories(),
        'count' => count(getMockCategories()),
        'notice' => 'Mock data returned - MySQL database unavailable. Please start MySQL in WAMP!'
    ]);
    exit();
}

try {
    if ($method === 'GET') {
        if (isset($_GET['id'])) {
            // Get single category with subcategories
            $id = intval($_GET['id']);
            $sql = "SELECT c.*, COUNT(DISTINCT p.id) as product_count
                    FROM categories c
                    LEFT JOIN products p ON c.id = p.category_id
                    WHERE c.id = ? AND c.is_active = 1
                    GROUP BY c.id";
            
            $stmt = $conn->prepare($sql);
            $stmt->bind_param("i", $id);
            $stmt->execute();
            $result = $stmt->get_result();
            $category = $result->fetch_assoc();
            
            if ($category) {
                $category['image_url'] = normalizeUploadsUrl($category['image_url']);
                // Get subcategories for this category
                        $subSql = "SELECT c.*, COUNT(p.id) as product_count
                              FROM categories c
                              LEFT JOIN products p ON c.id = p.category_id
                              WHERE c.parent_id = ? AND c.is_active = 1
                              GROUP BY c.id
                              ORDER BY c.name ASC";
                
                $subStmt = $conn->prepare($subSql);
                $subStmt->bind_param("i", $id);
                $subStmt->execute();
                $subResult = $subStmt->get_result();
                $subcategories = [];
                while ($row = $subResult->fetch_assoc()) {
                    $subcategories[] = $row;
                }
                $category['subcategories'] = $subcategories;
                
                echo json_encode(['success' => true, 'data' => $category]);
            } else {
                http_response_code(404);
                echo json_encode(['success' => false, 'message' => 'Category not found']);
            }
        } else {
            // Get all categories
            $includeSubcategories = isset($_GET['subcategories']) && $_GET['subcategories'] === 'true';
            
            $sql = "SELECT c.*, COUNT(DISTINCT p.id) as product_count
                    FROM categories c
                    LEFT JOIN products p ON c.id = p.category_id
                    WHERE c.is_active = 1 AND c.parent_id IS NULL
                    GROUP BY c.id
                    ORDER BY c.name ASC";
            
            $result = $conn->query($sql);
            $categories = [];
            
            while ($row = $result->fetch_assoc()) {
                $row['image_url'] = normalizeUploadsUrl($row['image_url']);
                if ($includeSubcategories) {
                    // Get subcategories from the subcategories table
                    $subSql = "SELECT s.id, s.category_id, s.name, s.slug, s.description, s.is_active, s.display_order,
                              COUNT(p.id) as product_count
                              FROM subcategories s
                              LEFT JOIN products p ON s.id = p.subcategory_id
                              WHERE s.category_id = ? AND s.is_active = 1
                              GROUP BY s.id
                              ORDER BY s.display_order, s.name ASC";
                    
                    $subStmt = $conn->prepare($subSql);
                    $catId = $row['id'];
                    $subStmt->bind_param("i", $catId);
                    $subStmt->execute();
                    $subResult = $subStmt->get_result();
                    $subcategories = [];
                    while ($subRow = $subResult->fetch_assoc()) {
                        $subcategories[] = $subRow;
                    }
                    $row['subcategories'] = $subcategories;
                }
                $categories[] = $row;
            }
            
            echo json_encode([
                'success' => true, 
                'data' => $categories, 
                'count' => count($categories)
            ]);
        }
    } else if ($method === 'POST') {
        // Create category
        $data = json_decode(file_get_contents('php://input'), true);
        
        if (!isset($data['name']) || !isset($data['slug'])) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Missing required fields: name, slug']);
            exit();
        }
        
        $name = $data['name'];
        $slug = $data['slug'];
        $image_url = $data['image_url'] ?? null;
        $description = $data['description'] ?? null;
        $parent_id = isset($data['parent_id']) && $data['parent_id'] !== '' ? intval($data['parent_id']) : null;
        
        $sql = "INSERT INTO categories (name, slug, image_url, description, parent_id, is_active)
                VALUES (?, ?, ?, ?, ?, 1)";
        
        $stmt = $conn->prepare($sql);
        
        // Check if prepare succeeded
        if (!$stmt) {
            http_response_code(500);
            echo json_encode([
                'success' => false, 
                'message' => 'Database prepare error: ' . $conn->error,
                'sql' => $sql
            ]);
            exit();
        }
        
        // Properly bind parameters with correct types
        $parentParam = is_null($parent_id) ? null : $parent_id;
        $stmt->bind_param("ssssi", $name, $slug, $image_url, $description, $parentParam);
        
        if ($stmt->execute()) {
            echo json_encode([
                'success' => true, 
                'message' => 'Category created successfully',
                'id' => $conn->insert_id
            ]);
        } else {
            http_response_code(500);
            echo json_encode([
                'success' => false, 
                'message' => 'Error creating category: ' . $stmt->error,
                'sql' => $sql,
                'debug' => [
                    'name' => $name,
                    'slug' => $slug,
                    'image_url' => $image_url,
                    'description' => $description,
                    'parent_id' => $parentParam
                ]
            ]);
        }
    } else if ($method === 'PUT') {
        // Update category
        $data = json_decode(file_get_contents('php://input'), true);
        
        if (!isset($data['id'])) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Category ID required']);
            exit();
        }
        
        $id = $data['id'];
        $name = $data['name'] ?? null;
        $slug = $data['slug'] ?? null;
        $image_url = $data['image_url'] ?? null;
        $description = $data['description'] ?? null;
        $parent_id = isset($data['parent_id']) && $data['parent_id'] !== '' ? intval($data['parent_id']) : null;
        $is_active = $data['is_active'] ?? 1;
        
        $updates = [];
        $types = "";
        $values = [];
        
        if ($name !== null) {
            $updates[] = "name = ?";
            $types .= "s";
            $values[] = $name;
        }
        if ($slug !== null) {
            $updates[] = "slug = ?";
            $types .= "s";
            $values[] = $slug;
        }
        if ($image_url !== null) {
            $updates[] = "image_url = ?";
            $types .= "s";
            $values[] = $image_url;
        }
        if ($description !== null) {
            $updates[] = "description = ?";
            $types .= "s";
            $values[] = $description;
        }
        if (array_key_exists('parent_id', $data)) {
            $updates[] = "parent_id = ?";
            $types .= "i";
            $values[] = is_null($parent_id) ? null : $parent_id;
        }
        
        $updates[] = "is_active = ?";
        $types .= "i";
        $values[] = $is_active;
        
        if (empty($updates)) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'No fields to update']);
            exit();
        }
        
        $sql = "UPDATE categories SET " . implode(", ", $updates) . " WHERE id = ?";
        $types .= "i";
        $values[] = $id;
        
        $stmt = $conn->prepare($sql);
        
        // Check if prepare succeeded
        if (!$stmt) {
            http_response_code(500);
            echo json_encode([
                'success' => false, 
                'message' => 'Database prepare error: ' . $conn->error,
                'sql' => $sql
            ]);
            exit();
        }
        
        $stmt->bind_param($types, ...$values);
        
        if ($stmt->execute()) {
            echo json_encode(['success' => true, 'message' => 'Category updated successfully']);
        } else {
            http_response_code(500);
            echo json_encode([
                'success' => false, 
                'message' => 'Error updating category: ' . $stmt->error,
                'sql' => $sql,
                'id' => $id
            ]);
        }
    } else if ($method === 'DELETE') {
        // Delete category
        if (!isset($_GET['id'])) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Category ID required']);
            exit();
        }
        
        $id = intval($_GET['id']);
        $sql = "DELETE FROM categories WHERE id = ?";
        
        $stmt = $conn->prepare($sql);
        $stmt->bind_param("i", $id);
        
        if ($stmt->execute() && $stmt->affected_rows > 0) {
            echo json_encode(['success' => true, 'message' => 'Category deleted successfully']);
        } else {
            http_response_code(404);
            echo json_encode(['success' => false, 'message' => 'Category not found']);
        }
    } else {
        http_response_code(405);
        echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Error: ' . $e->getMessage()]);
}
?>