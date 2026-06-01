<?php
// Debug echo endpoint - temporary
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$headers = function_exists('getallheaders') ? getallheaders() : [];
$bodyRaw = file_get_contents('php://input');
$bodyParsed = json_decode($bodyRaw, true);

$resp = [
    'success' => true,
    'method' => $_SERVER['REQUEST_METHOD'],
    'remote_addr' => $_SERVER['REMOTE_ADDR'] ?? null,
    'headers' => $headers,
    'query' => $_GET,
    'body_raw' => $bodyRaw,
    'body_parsed' => $bodyParsed
];

echo json_encode($resp, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);

?>
