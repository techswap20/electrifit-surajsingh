<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

// Mock Categories - Works WITHOUT MySQL
$mockCategories = [
    ['id' => 1, 'name' => 'Lighting', 'slug' => 'lighting', 'image' => '/uploads/categories/lighting.jpg'],
    ['id' => 2, 'name' => 'Power & Outlets', 'slug' => 'power-outlets', 'image' => '/uploads/categories/power.jpg'],
    ['id' => 3, 'name' => 'Wiring', 'slug' => 'wiring', 'image' => '/uploads/categories/wiring.jpg'],
];

echo json_encode([
    'success' => true,
    'data' => $mockCategories,
    'count' => count($mockCategories),
    'note' => 'MOCK DATA - Please start MySQL for real data'
]);
?>
