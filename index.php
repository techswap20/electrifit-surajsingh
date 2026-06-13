<?php
$request_uri = $_SERVER['REQUEST_URI'];
$request_uri = parse_url($request_uri, PHP_URL_PATH);
if (strpos($request_uri, '/backend/api/') !== false || strpos($request_uri, '/api/') !== false) {
    include_once 'backend/router.php';
    exit();
}
if (preg_match('/\.(js|css|jpg|jpeg|png|gif|svg|avif|woff|woff2|ico|webp|map)$/', $request_uri)) {
    $file = 'dist' . $request_uri;
    if (file_exists($file)) {
        $ext = pathinfo($file, PATHINFO_EXTENSION);
        $mimes = [
            'js' => 'application/javascript', 'css' => 'text/css',
            'jpg' => 'image/jpeg', 'jpeg' => 'image/jpeg',
            'png' => 'image/png', 'gif' => 'image/gif',
            'svg' => 'image/svg+xml', 'avif' => 'image/avif',
            'webp' => 'image/webp', 'ico' => 'image/x-icon',
            'woff' => 'font/woff', 'woff2' => 'font/woff2'
        ];
        header('Content-Type: ' . ($mimes[$ext] ?? 'application/octet-stream'));
        header('Cache-Control: public, max-age=31536000');
        readfile($file);
        exit();
    }
}
header('Content-Type: text/html; charset=UTF-8');
readfile('dist/index.html');
?>
