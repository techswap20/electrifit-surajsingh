<?php
$conn = new mysqli('localhost', 'root', '', 'elect_22');
if ($conn->connect_error) die('Connection failed');

// Call the API endpoint directly
$response = file_get_contents('http://127.0.0.1/electrifit/backend/api/products.php?id=10');
$data = json_decode($response, true);

echo "=== API RESPONSE FOR PRODUCT 10 ===\n\n";
if ($data['success']) {
    $product = $data['data'];
    echo "Product: " . $product['name'] . "\n";
    echo "Image: " . $product['image'] . "\n";
    echo "\nImages array:\n";
    if (!empty($product['images'])) {
        foreach ($product['images'] as $i => $img) {
            echo "  [$i] " . $img . "\n";
        }
    } else {
        echo "  (empty)\n";
    }
} else {
    echo "Error: " . $data['message'] . "\n";
}

$conn->close();
?>
