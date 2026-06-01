<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

$db_host = 'localhost';
$db_user = 'root';
$db_pass = '';
$db_name = 'electrifit';

try {
    $conn = new mysqli($db_host, $db_user, $db_pass, $db_name);
    
    if ($conn->connect_error) {
        die(json_encode(['success' => false, 'error' => 'Connection failed: ' . $conn->connect_error]));
    }

    // Sample sliders data
    $sliders = [
        [
            'title' => 'Summer Sale 2024',
            'content' => 'Get up to 50% off on all electrical products. Limited time offer!',
            'button_text' => 'Shop Now',
            'button_link' => '/shop',
            'image' => '/images/slider-1.jpg'
        ],
        [
            'title' => 'New Arrivals',
            'content' => 'Discover our latest collection of premium electrical equipment and accessories.',
            'button_text' => 'Explore',
            'button_link' => '/categories',
            'image' => '/images/slider-2.jpg'
        ],
        [
            'title' => 'Free Shipping',
            'content' => 'Free shipping on orders over $50. Fast and reliable delivery guaranteed.',
            'button_text' => 'Learn More',
            'button_link' => '/shipping',
            'image' => '/images/slider-3.jpg'
        ]
    ];

    // Insert sample sliders
    $inserted = 0;
    foreach ($sliders as $slider) {
        $title = $conn->real_escape_string($slider['title']);
        $content = $conn->real_escape_string($slider['content']);
        $button_text = $conn->real_escape_string($slider['button_text']);
        $button_link = $conn->real_escape_string($slider['button_link']);
        $image = $conn->real_escape_string($slider['image']);

        $sql = "INSERT INTO sliders (title, content, button_text, button_link, image) 
                VALUES ('$title', '$content', '$button_text', '$button_link', '$image')";

        if ($conn->query($sql)) {
            $inserted++;
        }
    }

    $conn->close();
    
    echo json_encode([
        'success' => true,
        'message' => "Sample sliders inserted: $inserted",
        'inserted' => $inserted
    ]);

} catch (Exception $e) {
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}
?>
