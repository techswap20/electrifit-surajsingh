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

$method = $_SERVER['REQUEST_METHOD'];

try {
    if ($method === 'GET') {
        if (isset($_GET['id'])) {
            // Get single subcategory
            $id = intval($_GET['id']);
            $stmt = $conn->prepare("SELECT * FROM subcategories WHERE id = ?");
            $stmt->bind_param("i", $id);
            $stmt->execute();
            $result = $stmt->get_result();
            $subcategory = $result->fetch_assoc();
            
            if ($subcategory) {
                sendResponse(['success' => true, 'data' => $subcategory]);
            } else {
                sendResponse(['success' => false, 'message' => 'Subcategory not found'], 404);
            }
        } elseif (isset($_GET['category_id'])) {
            // Get subcategories for a category
            $category_id = intval($_GET['category_id']);
            $stmt = $conn->prepare("SELECT * FROM subcategories WHERE category_id = ? ORDER BY name");
            $stmt->bind_param("i", $category_id);
            $stmt->execute();
            $result = $stmt->get_result();
            $subcategories = [];
            
            while ($row = $result->fetch_assoc()) {
                $subcategories[] = $row;
            }
            
            sendResponse(['success' => true, 'data' => $subcategories, 'count' => count($subcategories)]);
        } else {
            // Get all subcategories
            $result = $conn->query("SELECT * FROM subcategories ORDER BY name");
            if (!$result) {
                sendResponse(['success' => false, 'message' => 'Database error: ' . $conn->error], 500);
            }

            $subcategories = [];
            while ($row = $result->fetch_assoc()) {
                $subcategories[] = $row;
            }

            sendResponse(['success' => true, 'data' => $subcategories, 'count' => count($subcategories)]);
        }
    } elseif ($method === 'POST') {
        createSubcategory($conn);
    } elseif ($method === 'PUT') {
        updateSubcategory($conn);
    } elseif ($method === 'DELETE') {
        if (!isset($_GET['id'])) {
            sendResponse(['success' => false, 'message' => 'Subcategory ID required'], 400);
        }
        deleteSubcategory($conn, intval($_GET['id']));
    } else {
        sendResponse(['success' => false, 'message' => 'Method not allowed'], 405);
    }
} catch (Exception $e) {
    sendResponse(['success' => false, 'message' => 'Error: ' . $e->getMessage()], 500);
}

// Get all subcategories
function getSubcategories($conn) {
    try {
        $stmt = $conn->prepare("
            SELECT s.*, 
                   c.name as category_name,
                   COUNT(p.id) as product_count
            FROM subcategories s
            LEFT JOIN categories c ON s.category_id = c.id
            LEFT JOIN products p ON s.id = p.subcategory_id
            WHERE s.is_active = 1
            GROUP BY s.id
            ORDER BY c.name, s.display_order, s.name
        ");
        $stmt->execute();
        $data = $stmt->fetchAll();
        sendResponse(['success' => true, 'data' => $data]);
    } catch(PDOException $e) {
        sendResponse(['success' => false, 'message' => $e->getMessage()], 500);
    }
}

// Get subcategories by category ID
function getSubcategoriesByCategory($conn, $categoryId) {
    try {
        $stmt = $conn->prepare("
            SELECT s.*, COUNT(p.id) as product_count
            FROM subcategories s
            LEFT JOIN products p ON s.id = p.subcategory_id
            WHERE s.category_id = ? AND s.is_active = 1
            GROUP BY s.id
            ORDER BY s.display_order ASC, s.name ASC
        ");
        $stmt->execute([$categoryId]);
        $data = $stmt->fetchAll();
        sendResponse(['success' => true, 'data' => $data]);
    } catch(PDOException $e) {
        sendResponse(['success' => false, 'message' => $e->getMessage()], 500);
    }
}

// Get single subcategory
function getSubcategory($conn, $id) {
    try {
        $stmt = $conn->prepare("
            SELECT s.*, c.name as category_name
            FROM subcategories s
            LEFT JOIN categories c ON s.category_id = c.id
            WHERE s.id = ? OR s.slug = ?
        ");
        $stmt->execute([$id, $id]);
        $data = $stmt->fetch();

        if (!$data) {
            sendResponse(['success' => false, 'message' => 'Subcategory not found'], 404);
        }

        sendResponse(['success' => true, 'data' => $data]);
    } catch(PDOException $e) {
        sendResponse(['success' => false, 'message' => $e->getMessage()], 500);
    }
}

// Create subcategory
function createSubcategory($conn) {
    $data = json_decode(file_get_contents('php://input'), true);

    if (!is_array($data)) {
        sendResponse(['success' => false, 'message' => 'Invalid input data'], 400);
    }

    $required = ['name', 'category_id'];
    $missing = validateRequired($data, $required);

    if (!empty($missing)) {
        sendResponse(['success' => false, 'message' => 'Missing fields: ' . implode(', ', $missing)], 400);
    }

    $slug = generateSlug($data['name']);
    $displayOrder = isset($data['display_order']) ? intval($data['display_order']) : 0;
    $description = $data['description'] ?? '';
    $categoryId = intval($data['category_id']);

    $stmt = $conn->prepare(
        'INSERT INTO subcategories (category_id, name, slug, description, display_order, is_active) VALUES (?, ?, ?, ?, ?, 1)'
    );

    if (!$stmt) {
        sendResponse(['success' => false, 'message' => 'Database prepare error: ' . $conn->error], 500);
    }

    $stmt->bind_param('isssi', $categoryId, $data['name'], $slug, $description, $displayOrder);

    if ($stmt->execute()) {
        sendResponse([
            'success' => true,
            'message' => 'Subcategory created successfully',
            'id' => $conn->insert_id
        ], 201);
    }

    sendResponse(['success' => false, 'message' => 'Error creating subcategory: ' . $stmt->error], 500);
}

// Update subcategory
function updateSubcategory($conn) {
    $data = json_decode(file_get_contents('php://input'), true);

    if (!is_array($data) || empty($data['id'])) {
        sendResponse(['success' => false, 'message' => 'ID is required'], 400);
    }

    $id = intval($data['id']);
    $updates = [];
    $types = '';
    $values = [];

    if (isset($data['name'])) {
        $updates[] = 'name = ?';
        $types .= 's';
        $values[] = $data['name'];
        $updates[] = 'slug = ?';
        $types .= 's';
        $values[] = generateSlug($data['name']);
    }
    if (isset($data['category_id'])) {
        $updates[] = 'category_id = ?';
        $types .= 'i';
        $values[] = intval($data['category_id']);
    }
    if (isset($data['description'])) {
        $updates[] = 'description = ?';
        $types .= 's';
        $values[] = $data['description'];
    }
    if (isset($data['display_order'])) {
        $updates[] = 'display_order = ?';
        $types .= 'i';
        $values[] = intval($data['display_order']);
    }
    if (isset($data['is_active'])) {
        $updates[] = 'is_active = ?';
        $types .= 'i';
        $values[] = intval($data['is_active']);
    }

    if (empty($updates)) {
        sendResponse(['success' => false, 'message' => 'Nothing to update'], 400);
    }

    $types .= 'i';
    $values[] = $id;

    $sql = 'UPDATE subcategories SET ' . implode(', ', $updates) . ' WHERE id = ?';
    $stmt = $conn->prepare($sql);

    if (!$stmt) {
        sendResponse(['success' => false, 'message' => 'Database prepare error: ' . $conn->error], 500);
    }

    $stmt->bind_param($types, ...$values);

    if ($stmt->execute()) {
        sendResponse(['success' => true, 'message' => 'Subcategory updated successfully']);
    }

    sendResponse(['success' => false, 'message' => 'Error updating subcategory: ' . $stmt->error], 500);
}

// Delete subcategory
function deleteSubcategory($conn, $id) {
    $id = intval($id);

    $checkStmt = $conn->prepare('SELECT COUNT(*) as count FROM products WHERE subcategory_id = ?');
    if (!$checkStmt) {
        sendResponse(['success' => false, 'message' => 'Database prepare error: ' . $conn->error], 500);
    }
    $checkStmt->bind_param('i', $id);
    $checkStmt->execute();
    $result = $checkStmt->get_result();
    $row = $result->fetch_assoc();

    if ($row && intval($row['count']) > 0) {
        sendResponse(['success' => false, 'message' => 'Cannot delete subcategory with products'], 400);
    }

    $stmt = $conn->prepare('UPDATE subcategories SET is_active = 0 WHERE id = ?');
    if (!$stmt) {
        sendResponse(['success' => false, 'message' => 'Database prepare error: ' . $conn->error], 500);
    }
    $stmt->bind_param('i', $id);

    if ($stmt->execute()) {
        sendResponse(['success' => true, 'message' => 'Subcategory deleted successfully']);
    }

    sendResponse(['success' => false, 'message' => 'Error deleting subcategory: ' . $stmt->error], 500);
}

// Helper function to generate slug
function generateSlug($text) {
    return strtolower(
        trim(
            preg_replace(
                '~[^\pL\d]+~u',
                '-',
                $text
            ),
            '-'
        )
    );
}
?>
