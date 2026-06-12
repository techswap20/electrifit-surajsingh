<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

// Mock Sliders - Works WITHOUT MySQL
$mockSliders = [
    [
        'id' => 1,
        'title' => 'Summer Sale 2024',
        'content' => 'Get up to 50% off on all electrical products',
        'button_text' => 'Shop Now',
        'button_link' => '/shop',
        'image' => '/uploads/sliders/summer-sale.jpg'
    ],
    [
        'id' => 2,
        'title' => 'New Arrivals',
        'content' => 'Discover our latest collection of premium electrical equipment',
        'button_text' => 'Explore',
        'button_link' => '/categories',
        'image' => '/uploads/sliders/new-arrivals.jpg'
    ],
    [
        'id' => 3,
        'title' => 'Free Shipping',
        'content' => 'Free shipping on orders over $50',
        'button_text' => 'Learn More',
        'button_link' => '/shipping',
        'image' => '/uploads/sliders/free-shipping.jpg'
    ]
];

echo json_encode([
    'success' => true,
    'data' => $mockSliders,
    'count' => count($mockSliders),
    'note' => 'MOCK DATA - Please start MySQL for real data'
]);
?>
