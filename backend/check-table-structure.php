<?php
$conn = new mysqli('localhost', 'root', '', 'elect_22');

if ($conn->connect_error) {
    die('Connection failed: ' . $conn->connect_error);
}

// Get table columns
$result = $conn->query("DESCRIBE product_images");
echo "Columns in product_images table:\n";
while($row = $result->fetch_assoc()) {
    echo "- " . $row['Field'] . " (" . $row['Type'] . ")\n";
}

echo "\n\nProduct images for product_id 10:\n";
$result = $conn->query("SELECT * FROM product_images WHERE product_id = 10");
while($row = $result->fetch_assoc()) {
    print_r($row);
    echo "\n";
}

$conn->close();
?>
