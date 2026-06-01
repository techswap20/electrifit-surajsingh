<?php
header('Content-Type: application/json');

$host = 'localhost';
$user = 'root';
$pass = '';
$db_name = 'electrifit';

try {
    $conn = new mysqli($host, $user, $pass, $db_name);
    
    if ($conn->connect_error) {
        die(json_encode(['success' => false, 'message' => 'Connection failed: ' . $conn->connect_error]));
    }

    // Get sliders count
    $sliders_result = $conn->query("SELECT COUNT(*) as count FROM sliders");
    $sliders_count = $sliders_result->fetch_assoc()['count'];

    // Get pages
    $pages_result = $conn->query("SELECT page_type, content FROM pages");
    $pages = [];
    if ($pages_result) {
        while ($row = $pages_result->fetch_assoc()) {
            $pages[$row['page_type']] = $row['content'];
        }
    }

    echo json_encode([
        'success' => true,
        'sliders_count' => $sliders_count,
        'pages' => $pages
    ]);

    $conn->close();

} catch (Exception $e) {
    echo json_encode(['success' => false, 'message' => 'Error: ' . $e->getMessage()]);
}
?>
