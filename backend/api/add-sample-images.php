<?php
header('Content-Type: application/json');
require_once __DIR__ . '/../config.php';

// $conn is already created in config.php
// Add sample images for product 16
$productId = 16;

// Sample image URLs (using placeholder service)
$images = [
    'products/sample_product_1.jpg',
    'products/sample_product_2.jpg',
    'products/sample_product_3.jpg',
    'products/sample_product_4.jpg',
    'products/sample_product_5.jpg',
];

try {
    $conn->beginTransaction();
    
    // Delete existing images for this product
    $deleteStmt = $conn->prepare("DELETE FROM product_images WHERE product_id = ?");
    $deleteStmt->execute([$productId]);
    
    // Insert new images
    $insertStmt = $conn->prepare("
        INSERT INTO product_images (product_id, image_url, display_order, is_primary) 
        VALUES (?, ?, ?, ?)
    ");
    
    foreach ($images as $index => $image) {
        $insertStmt->execute([
            $productId,
            $image,
            $index,
            $index === 0 ? 1 : 0
        ]);
    }
    
    $conn->commit();
    echo json_encode(['success' => true, 'message' => 'Sample images added successfully']);
} catch (Exception $e) {
    $conn->rollBack();
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
?>
