<?php
require_once __DIR__ . '/backend/config.php';

$result = $conn->query('SELECT id, image, video FROM sliders');
while ($row = $result->fetch_assoc()) {
    echo "ID: " . $row['id'] . " | Image: " . ($row['image'] ?: 'NULL') . " | Video: " . ($row['video'] ?: 'NULL') . "\n";
}
?>
