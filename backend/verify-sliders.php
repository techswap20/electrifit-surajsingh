<?php
$host = 'localhost';
$user = 'root';
$pass = '';
$db = 'electrifit';

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Check sliders
$result = $conn->query("SELECT COUNT(*) as count FROM sliders");
$row = $result->fetch_assoc();
echo "Total sliders: " . $row['count'] . "\n";

// List all sliders
$result = $conn->query("SELECT id, title FROM sliders");
while ($row = $result->fetch_assoc()) {
    echo "ID: " . $row['id'] . ", Title: " . $row['title'] . "\n";
}

$conn->close();
?>
