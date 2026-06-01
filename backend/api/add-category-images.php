<?php
require_once __DIR__ . '/../config.php';

header('Content-Type: application/json');

// Category images mapped to actual uploaded images or placeholder URLs
// Format: 'Category Name' => 'http://localhost:8000/backend/uploads/categories/filename.jpg'
$categoryImages = [
    'Accessories' => 'http://localhost:8000/backend/uploads/categories/6977a9b554a33_1769449909.jpg',
    'Fans' => 'https://via.placeholder.com/400x300?text=Fans&bgcolor=3b82f6&color=fff',
    'Lighting' => 'https://via.placeholder.com/400x300?text=Lighting&bgcolor=fbbf24&color=000',
    'Power Outlets' => 'https://via.placeholder.com/400x300?text=Power+Outlets&bgcolor=ef4444&color=fff',
    'Safety' => 'https://via.placeholder.com/400x300?text=Safety&bgcolor=10b981&color=fff',
    'Smart Home' => 'https://via.placeholder.com/400x300?text=Smart+Home&bgcolor=8b5cf6&color=fff',
    'Switches' => 'https://via.placeholder.com/400x300?text=Switches&bgcolor=06b6d4&color=fff',
    'Water Heaters' => 'https://via.placeholder.com/400x300?text=Water+Heaters&bgcolor=f59e0b&color=000',
    'Wiring' => 'https://via.placeholder.com/400x300?text=Wiring&bgcolor=ec4899&color=fff'
];

try {
    // $conn is already created in config.php
    
    $updatedCount = 0;
    
    foreach ($categoryImages as $categoryName => $imageUrl) {
        $stmt = $conn->prepare("UPDATE categories SET image = ? WHERE name = ?");
        if ($stmt->execute([$imageUrl, $categoryName])) {
            $updatedCount += $stmt->rowCount();
        }
    }
    
    sendResponse([
        'success' => true,
        'message' => 'Category images added successfully',
        'categories_updated' => $updatedCount,
        'total_assigned' => count($categoryImages)
    ]);
} catch (Exception $e) {
    sendResponse([
        'success' => false,
        'message' => 'Error: ' . $e->getMessage()
    ], 500);
}
?>
