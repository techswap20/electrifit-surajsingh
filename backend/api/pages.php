<?php
ini_set('display_errors', 0);
error_reporting(0);

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// ✅ HOSTINGER production DB credentials
// apna actual password yahan daalo
$conn = new mysqli('localhost', 'u924668490_electrifitin', 'Webcare@2025', 'u924668490_electrifitin');

if ($conn->connect_error) {
    echo json_encode(['success' => false, 'error' => 'DB Connection failed: ' . $conn->connect_error]);
    exit;
}

$conn->set_charset('utf8mb4');

$method = $_SERVER['REQUEST_METHOD'];

// ==================== GET ====================
if ($method === 'GET') {

    $pages = [
        'about' => json_encode([
            'title' => 'About ElectriFit',
            'description' => '', 'mission' => '', 'vision' => '', 'image' => '', 'team' => []
        ]),
        'terms'   => json_encode(['title' => 'Terms & Conditions', 'content' => '']),
        'privacy' => json_encode(['title' => 'Privacy Policy', 'content' => '']),
        'faq'     => json_encode([
            'title' => 'Frequently Asked Questions',
            'description' => 'Common questions and answers about our products and services',
            'faqs' => []
        ]),
        'contact' => json_encode([
            'title' => 'Contact Us', 'description' => 'Get in touch with our team',
            'phone' => '', 'email' => '', 'address' => '', 'hours' => ''
        ])
    ];

    $result = $conn->query("SELECT page_type, content FROM pages");

    if ($result) {
        while ($row = $result->fetch_assoc()) {
            $type    = $row['page_type'];
            $content = $row['content'];

            if (!array_key_exists($type, $pages) || empty($content)) continue;

            $decoded = json_decode($content, true);
            if (json_last_error() === JSON_ERROR_NONE && is_array($decoded)) {
                $pages[$type] = $content;
            } else {
                switch ($type) {
                    case 'terms':
                        $pages[$type] = json_encode(['title' => 'Terms & Conditions', 'content' => $content], JSON_UNESCAPED_UNICODE);
                        break;
                    case 'privacy':
                        $pages[$type] = json_encode(['title' => 'Privacy Policy', 'content' => $content], JSON_UNESCAPED_UNICODE);
                        break;
                    default:
                        $pages[$type] = $content;
                }
            }
        }
    }

    echo json_encode(['success' => true, 'data' => $pages]);
    $conn->close();
    exit;
}

// ==================== POST ====================
if ($method === 'POST') {

    $input = file_get_contents('php://input');

    if (empty(trim($input))) {
        echo json_encode(['success' => false, 'error' => 'Empty request body']);
        $conn->close();
        exit;
    }

    $data = json_decode($input, true);

    if (json_last_error() !== JSON_ERROR_NONE) {
        echo json_encode(['success' => false, 'error' => 'Invalid JSON: ' . json_last_error_msg()]);
        $conn->close();
        exit;
    }

    $page_type = isset($data['page_type']) ? trim($data['page_type']) : null;

    if (!$page_type) {
        echo json_encode(['success' => false, 'error' => 'page_type required']);
        $conn->close();
        exit;
    }

    if ($page_type === 'about' && isset($data['about_data'])) {
        $content = json_encode($data['about_data'], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    } elseif ($page_type === 'faq' && isset($data['faq_data'])) {
        $content = json_encode($data['faq_data'], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    } elseif ($page_type === 'terms' && isset($data['terms_data'])) {
        $content = json_encode($data['terms_data'], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    } elseif ($page_type === 'privacy' && isset($data['privacy_data'])) {
        $content = json_encode($data['privacy_data'], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    } elseif ($page_type === 'contact' && isset($data['contact_data'])) {
        $content = json_encode($data['contact_data'], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    } else {
        $content = isset($data['content']) ? $data['content'] : '';
    }

    $stmt = $conn->prepare("
        INSERT INTO pages (page_type, content) VALUES (?, ?)
        ON DUPLICATE KEY UPDATE content = VALUES(content), updated_at = NOW()
    ");

    if (!$stmt) {
        echo json_encode(['success' => false, 'error' => 'Prepare failed: ' . $conn->error]);
        $conn->close();
        exit;
    }

    $stmt->bind_param('ss', $page_type, $content);

    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'message' => $page_type . ' saved successfully']);
    } else {
        echo json_encode(['success' => false, 'error' => 'Execute failed: ' . $stmt->error]);
    }

    $stmt->close();
    $conn->close();
    exit;
}

echo json_encode(['success' => false, 'error' => 'Method not allowed']);
$conn->close();
exit;
?>