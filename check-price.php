<?php
include 'backend/config.php';
$result = $mysqli->query('SELECT id, name, price, old_price FROM products WHERE id=10');
$row = $result->fetch_assoc();
echo json_encode($row, JSON_PRETTY_PRINT);
?>
