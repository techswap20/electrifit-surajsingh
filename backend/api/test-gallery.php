<?php
require '../config.php';

$action = $_GET['action'] ?? 'test';

if ($action === 'get_images') {
    $product_id = intval($_GET['id'] ?? 0);
    if ($product_id <= 0) {
        die(json_encode(['error' => 'Invalid product ID']));
    }
    
    $conn = getDBConnection();
    $images = [];
    
    $stmt = $conn->prepare("SELECT image_url FROM product_images WHERE product_id=? ORDER BY display_order ASC");
    if ($stmt) {
        $stmt->bind_param('i', $product_id);
        $stmt->execute();
        $result = $stmt->get_result();
        while ($row = $result->fetch_assoc()) {
            $images[] = normalize_image_url($row['image_url']);
        }
    }
    
    echo json_encode([
        'product_id' => $product_id,
        'images' => $images,
        'count' => count($images)
    ]);
}
?>
