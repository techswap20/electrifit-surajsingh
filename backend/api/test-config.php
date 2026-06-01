<?php
require __DIR__ . '/../config.php';

echo json_encode([
    'HTTP_HOST' => $_SERVER['HTTP_HOST'] ?? 'NOT SET',
    'SCRIPT_NAME' => $_SERVER['SCRIPT_NAME'] ?? 'NOT SET',
    'DB_HOST' => DB_HOST,
    'DB_USER' => DB_USER,
    'DB_NAME' => DB_NAME,
    'DB_PASS_SET' => !empty(DB_PASS) ? 'YES' : 'NO',
    'is_localhost_check' => (
        (isset($_SERVER['HTTP_HOST']) && 
        (strpos($_SERVER['HTTP_HOST'], 'localhost') !== false || 
         strpos($_SERVER['HTTP_HOST'], '127.0.0.1') !== false))
        ? 'YES' : 'NO'
    )
], JSON_PRETTY_PRINT);
