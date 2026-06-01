<?php
require_once __DIR__ . '/backend/config.php';

// Update slider ID 10 to use an existing image file
$result1 = $conn->query("UPDATE sliders SET image='/backend/uploads/sliders/slider_1779176946_6a0c15f2bd1d2.jpeg' WHERE id=10");

// Update slider ID 15 to use an existing video file  
$result2 = $conn->query("UPDATE sliders SET video='/backend/uploads/sliders/slider_1779128389_6a0b5845971de.mp4' WHERE id=15");

echo "Database updated successfully!\n";

$result = $conn->query('SELECT id, image, video FROM sliders');
while ($row = $result->fetch_assoc()) {
    echo "ID: " . $row['id'] . " | Image: " . ($row['image'] ?: 'NULL') . " | Video: " . ($row['video'] ?: 'NULL') . "\n";
}
?>
