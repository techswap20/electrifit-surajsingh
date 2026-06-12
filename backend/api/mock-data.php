<?php
// Mock Data Wrapper - Returns mock data if MySQL unavailable
// This file is automatically included by products.php, categories.php, etc.

function getMockProducts() {
    return [
        [
            'id' => 1,
            'title' => 'LED Bulb 10W',
            'name' => 'LED Bulb 10W',
            'category_id' => 1,
            'price' => 2.99,
            'description' => 'Energy-efficient LED bulb perfect for home and office use',
            'image' => '/uploads/products/led-bulb-1.jpg',
            'sku' => 'LED-10W-001',
            'stock' => 50,
            'rating' => 4.5,
            'review_count' => 24
        ],
        [
            'id' => 2,
            'title' => 'Power Strip 6-Outlet',
            'name' => 'Power Strip 6-Outlet',
            'category_id' => 2,
            'price' => 15.99,
            'description' => 'Surge protected power strip with 6 outlets',
            'image' => '/uploads/products/power-strip-1.jpg',
            'sku' => 'PS-6OUT-001',
            'stock' => 30,
            'rating' => 4.8,
            'review_count' => 42
        ],
        [
            'id' => 3,
            'title' => 'Electrical Wire Roll',
            'name' => 'Electrical Wire Roll',
            'category_id' => 3,
            'price' => 24.99,
            'description' => '100m roll of electrical wire',
            'image' => '/uploads/products/wire-roll-1.jpg',
            'sku' => 'WIRE-100M-001',
            'stock' => 20,
            'rating' => 4.3,
            'review_count' => 18
        ],
        [
            'id' => 4,
            'title' => 'Smart Plug WiFi',
            'name' => 'Smart Plug WiFi',
            'category_id' => 2,
            'price' => 29.99,
            'description' => 'WiFi enabled smart plug with remote control',
            'image' => '/uploads/products/smart-plug-1.jpg',
            'sku' => 'SP-WIFI-001',
            'stock' => 15,
            'rating' => 4.7,
            'review_count' => 33
        ],
        [
            'id' => 5,
            'title' => 'Circuit Breaker 20A',
            'name' => 'Circuit Breaker 20A',
            'category_id' => 3,
            'price' => 12.50,
            'description' => 'Heavy duty 20 amp circuit breaker',
            'image' => '/uploads/products/breaker-1.jpg',
            'sku' => 'CB-20A-001',
            'stock' => 25,
            'rating' => 4.6,
            'review_count' => 15
        ]
    ];
}

function getMockCategories() {
    return [
        ['id' => 1, 'name' => 'Lighting', 'slug' => 'lighting', 'image' => '/uploads/categories/lighting.jpg'],
        ['id' => 2, 'name' => 'Power & Outlets', 'slug' => 'power-outlets', 'image' => '/uploads/categories/power.jpg'],
        ['id' => 3, 'name' => 'Wiring & Safety', 'slug' => 'wiring-safety', 'image' => '/uploads/categories/wiring.jpg'],
    ];
}

function getMockSliders() {
    return [
        [
            'id' => 1,
            'title' => 'Summer Sale 2024',
            'content' => 'Get up to 50% off on all electrical products. Limited time offer!',
            'button_text' => 'Shop Now',
            'button_link' => '/shop',
            'image' => '/uploads/sliders/summer-sale.jpg'
        ],
        [
            'id' => 2,
            'title' => 'New Arrivals',
            'content' => 'Discover our latest collection of premium electrical equipment and accessories.',
            'button_text' => 'Explore',
            'button_link' => '/categories',
            'image' => '/uploads/sliders/new-arrivals.jpg'
        ],
        [
            'id' => 3,
            'title' => 'Free Shipping',
            'content' => 'Free shipping on orders over $50. Fast and reliable delivery guaranteed.',
            'button_text' => 'Learn More',
            'button_link' => '/shipping',
            'image' => '/uploads/sliders/free-shipping.jpg'
        ]
    ];
}

function isDbConnected($conn) {
    // Test if we can execute a simple query
    if (!$conn || !is_object($conn)) {
        return false;
    }
    
    $test = @$conn->query("SELECT 1");
    return $test !== false;
}
?>
