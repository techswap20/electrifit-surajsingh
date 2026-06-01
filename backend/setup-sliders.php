<?php
header('Content-Type: application/json');

$host = 'localhost';
$user = 'root';
$pass = '';
$db_name = 'electrifit';

try {
    // Connect to database
    $conn = new mysqli($host, $user, $pass, $db_name);
    
    if ($conn->connect_error) {
        die(json_encode(['success' => false, 'message' => 'Connection failed: ' . $conn->connect_error]));
    }

    // Create sliders table if not exists
    $sliders_sql = "CREATE TABLE IF NOT EXISTS sliders (
        id INT PRIMARY KEY AUTO_INCREMENT,
        title VARCHAR(255) NOT NULL,
        content TEXT,
        button_text VARCHAR(100),
        button_link VARCHAR(255),
        image VARCHAR(255),
        video VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )";

    if ($conn->query($sliders_sql)) {
        // Insert sample sliders
        $sliders = [
            [
                'title' => 'Summer Sale 2024',
                'content' => 'Get up to 50% off on all electrical products. Limited time offer!',
                'button_text' => 'Shop Now',
                'button_link' => '/shop'
            ],
            [
                'title' => 'New Arrivals',
                'content' => 'Discover our latest collection of premium electrical equipment and accessories.',
                'button_text' => 'Explore',
                'button_link' => '/categories'
            ],
            [
                'title' => 'Free Shipping',
                'content' => 'Free shipping on orders over $50. Fast and reliable delivery guaranteed.',
                'button_text' => 'Learn More',
                'button_link' => '/shipping'
            ]
        ];

        $inserted = 0;
        foreach ($sliders as $slider) {
            $title = $conn->real_escape_string($slider['title']);
            $content = $conn->real_escape_string($slider['content']);
            $button_text = $conn->real_escape_string($slider['button_text']);
            $button_link = $conn->real_escape_string($slider['button_link']);

            // Check if slider already exists
            $check_sql = "SELECT id FROM sliders WHERE title='$title'";
            $check_result = $conn->query($check_sql);
            
            if ($check_result && $check_result->num_rows == 0) {
                $sql = "INSERT INTO sliders (title, content, button_text, button_link) 
                        VALUES ('$title', '$content', '$button_text', '$button_link')";

                if ($conn->query($sql)) {
                    $inserted++;
                }
            }
        }

        echo json_encode([
            'success' => true,
            'message' => 'Sliders table created and sample data inserted',
            'inserted' => $inserted
        ]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Error creating table: ' . $conn->error]);
    }

    $conn->close();

} catch (Exception $e) {
    echo json_encode(['success' => false, 'message' => 'Error: ' . $e->getMessage()]);
}
?>
