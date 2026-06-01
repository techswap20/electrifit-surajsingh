<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if (isset($_SERVER['REQUEST_METHOD']) && $_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit();
}

require __DIR__ . '/../config.php';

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

// ─── Ensure banners table exists ─────────────────────────────────────────────
$conn->query("CREATE TABLE IF NOT EXISTS `banners` (
    `id`           INT PRIMARY KEY AUTO_INCREMENT,
    `title`        VARCHAR(255) NOT NULL,
    `subtitle`     VARCHAR(500) DEFAULT NULL,
    `tag_line`     VARCHAR(255) DEFAULT NULL,
    `badge_text`   VARCHAR(100) DEFAULT NULL,
    `button_text`  VARCHAR(100) DEFAULT NULL,
    `button_link`  VARCHAR(500) DEFAULT NULL,
    `image`        MEDIUMTEXT DEFAULT NULL,
    `bg_color`     VARCHAR(50) DEFAULT '#1e293b',
    `text_color`   VARCHAR(50) DEFAULT '#ffffff',
    `accent_color` VARCHAR(50) DEFAULT '#06b6d4',
    `position`     ENUM('top','middle','bottom','sidebar') DEFAULT 'middle',
    `banner_type`  ENUM('promotional','savings','sale','featured','custom') DEFAULT 'promotional',
    `is_active`    TINYINT(1) DEFAULT 1,
    `sort_order`   INT DEFAULT 0,
    `created_at`   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at`   TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
)");

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

// ─── GET ─────────────────────────────────────────────────────────────────────
if ($method === 'GET') {
    if (isset($_GET['id'])) {
        $id   = intval($_GET['id']);
        $stmt = $conn->prepare("SELECT * FROM banners WHERE id = ?");
        $stmt->bind_param('i', $id);
        $stmt->execute();
        $row = $stmt->get_result()->fetch_assoc();
        if ($row) echo json_encode(['success' => true, 'data' => $row]);
        else { http_response_code(404); echo json_encode(['success' => false, 'message' => 'Banner not found']); }
        exit();
    }

    $active = isset($_GET['active']) ? " WHERE is_active = 1" : "";
    $type   = isset($_GET['type'])   ? " AND banner_type = '" . $conn->real_escape_string($_GET['type']) . "'" : "";
    $result = $conn->query("SELECT * FROM banners{$active}{$type} ORDER BY sort_order ASC, id DESC");
    $rows   = [];
    if ($result) while ($r = $result->fetch_assoc()) $rows[] = $r;
    echo json_encode(['success' => true, 'data' => $rows, 'total' => count($rows)]);
    exit();
}

// ─── POST (Create) ───────────────────────────────────────────────────────────
if ($method === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    if (!$input || empty($input['title'])) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Banner title is required']);
        exit();
    }

    $title       = $conn->real_escape_string(trim($input['title']));
    $subtitle    = isset($input['subtitle'])    ? $conn->real_escape_string($input['subtitle'])    : null;
    $tag_line    = isset($input['tag_line'])    ? $conn->real_escape_string($input['tag_line'])    : null;
    $badge_text  = isset($input['badge_text'])  ? $conn->real_escape_string($input['badge_text'])  : null;
    $button_text = isset($input['button_text']) ? $conn->real_escape_string($input['button_text']) : 'Shop Now';
    $button_link = isset($input['button_link']) ? $conn->real_escape_string($input['button_link']) : '/shop';
    $image       = isset($input['image'])       ? $input['image']                                  : null;
    $bg_color    = isset($input['bg_color'])    ? $conn->real_escape_string($input['bg_color'])    : '#1e293b';
    $text_color  = isset($input['text_color'])  ? $conn->real_escape_string($input['text_color'])  : '#ffffff';
    $accent_color= isset($input['accent_color'])? $conn->real_escape_string($input['accent_color']): '#06b6d4';
    $position    = isset($input['position'])    ? $conn->real_escape_string($input['position'])    : 'middle';
    $banner_type = isset($input['banner_type']) ? $conn->real_escape_string($input['banner_type']) : 'promotional';
    $is_active   = isset($input['is_active'])   ? intval($input['is_active'])                      : 1;
    $sort_order  = isset($input['sort_order'])  ? intval($input['sort_order'])                     : 0;

    $stmt = $conn->prepare("INSERT INTO banners (title, subtitle, tag_line, badge_text, button_text, button_link, image, bg_color, text_color, accent_color, position, banner_type, is_active, sort_order) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)");
    $stmt->bind_param('ssssssssssssii', $title, $subtitle, $tag_line, $badge_text, $button_text, $button_link, $image, $bg_color, $text_color, $accent_color, $position, $banner_type, $is_active, $sort_order);
    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'message' => 'Banner created successfully', 'id' => $stmt->insert_id]);
    } else {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Insert failed: ' . $stmt->error]);
    }
    exit();
}

// ─── PUT (Update) ────────────────────────────────────────────────────────────
if ($method === 'PUT') {
    $input = json_decode(file_get_contents('php://input'), true);
    if (!$input || empty($input['id']) || empty($input['title'])) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'id and title are required']);
        exit();
    }

    $id          = intval($input['id']);
    $title       = $conn->real_escape_string(trim($input['title']));
    $subtitle    = isset($input['subtitle'])    ? $conn->real_escape_string($input['subtitle'])    : null;
    $tag_line    = isset($input['tag_line'])    ? $conn->real_escape_string($input['tag_line'])    : null;
    $badge_text  = isset($input['badge_text'])  ? $conn->real_escape_string($input['badge_text'])  : null;
    $button_text = isset($input['button_text']) ? $conn->real_escape_string($input['button_text']) : 'Shop Now';
    $button_link = isset($input['button_link']) ? $conn->real_escape_string($input['button_link']) : '/shop';
    $image       = isset($input['image'])       ? $input['image']                                  : null;
    $bg_color    = isset($input['bg_color'])    ? $conn->real_escape_string($input['bg_color'])    : '#1e293b';
    $text_color  = isset($input['text_color'])  ? $conn->real_escape_string($input['text_color'])  : '#ffffff';
    $accent_color= isset($input['accent_color'])? $conn->real_escape_string($input['accent_color']): '#06b6d4';
    $position    = isset($input['position'])    ? $conn->real_escape_string($input['position'])    : 'middle';
    $banner_type = isset($input['banner_type']) ? $conn->real_escape_string($input['banner_type']) : 'promotional';
    $is_active   = isset($input['is_active'])   ? intval($input['is_active'])                      : 1;
    $sort_order  = isset($input['sort_order'])  ? intval($input['sort_order'])                     : 0;

    $stmt = $conn->prepare("UPDATE banners SET title=?,subtitle=?,tag_line=?,badge_text=?,button_text=?,button_link=?,image=?,bg_color=?,text_color=?,accent_color=?,position=?,banner_type=?,is_active=?,sort_order=?,updated_at=NOW() WHERE id=?");
    $stmt->bind_param('ssssssssssssiiii', $title,$subtitle,$tag_line,$badge_text,$button_text,$button_link,$image,$bg_color,$text_color,$accent_color,$position,$banner_type,$is_active,$sort_order,$id);
    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'message' => 'Banner updated successfully']);
    } else {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Update failed: ' . $stmt->error]);
    }
    exit();
}

// ─── DELETE ──────────────────────────────────────────────────────────────────
if ($method === 'DELETE') {
    if (!isset($_GET['id'])) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Missing id']);
        exit();
    }
    $id   = intval($_GET['id']);
    $stmt = $conn->prepare("DELETE FROM banners WHERE id = ?");
    $stmt->bind_param('i', $id);
    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'message' => 'Banner deleted']);
    } else {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Delete failed: ' . $stmt->error]);
    }
    exit();
}