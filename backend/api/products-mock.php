<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST');

// Mock Products Data - Works WITHOUT MySQL
$mockProducts = [
    [
        'id' => 1,
        'title' => 'LED Bulb 10W',
        'category_id' => 1,
        'price' => 2.99,
        'description' => 'Energy-efficient LED bulb',
        'image' => '/uploads/products/led-bulb-1.jpg',
        'sku' => 'LED-10W-001',
        'stock' => 50
    ],
    [
        'id' => 2,
        'title' => 'Power Strip 6-Outlet',
        'category_id' => 2,
        'price' => 15.99,
        'description' => 'Surge protected power strip',
        'image' => '/uploads/products/power-strip-1.jpg',
        'sku' => 'PS-6OUT-001',
        'stock' => 30
    ],
    [
        'id' => 3,
        'title' => 'Electrical Wire Roll',
        'category_id' => 3,
        'price' => 24.99,
        'description' => '100m electrical wire',
        'image' => '/uploads/products/wire-roll-1.jpg',
        'sku' => 'WIRE-100M-001',
        'stock' => 20
    ],
    [
        'id' => 4,
        'title' => 'Smart Plug WiFi',
        'category_id' => 2,
        'price' => 29.99,
        'description' => 'WiFi enabled smart plug',
        'image' => '/uploads/products/smart-plug-1.jpg',
        'sku' => 'SP-WIFI-001',
        'stock' => 15
    ]
];

echo json_encode([
    'success' => true,
    'data' => $mockProducts,
    'count' => count($mockProducts),
    'note' => 'MOCK DATA - Please start MySQL for real data'
]);
?>
