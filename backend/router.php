<?php
/**
 * Router for PHP Development Server
 * Handles API requests and serves static files
 */

$request_uri = $_SERVER['REQUEST_URI'];
$request_method = $_SERVER['REQUEST_METHOD'];

// Handle CORS
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS, PUT, DELETE');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($request_method === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Handle API requests - support both /api/ and /backend/api/ paths
if (strpos($request_uri, '/api/') === 0 || strpos($request_uri, '/backend/api/') === 0) {
    // Get the API endpoint
    if (strpos($request_uri, '/backend/api/') === 0) {
        $api_endpoint = substr($request_uri, 13); // Remove '/backend/api/'
    } else {
        $api_endpoint = substr($request_uri, 5); // Remove '/api/'
    }
    $api_endpoint = strtok($api_endpoint, '?'); // Remove query string

    // Temporary mock fallback for development when the database backend is not available
    $mockData = [
        'products.php' => [
            [
                'id' => 1,
                'name' => 'Smart LED Bulb',
                'slug' => 'smart-led-bulb',
                'price' => 599,
                'compare_price' => 999,
                'image' => '/bulb-1.avif',
                'description' => 'Energy-efficient smart bulb with Wi-Fi control',
                'rating' => 4.5,
                'review_count' => 45
            ],
            [
                'id' => 2,
                'name' => 'Power Plug',
                'slug' => 'power-plug',
                'price' => 299,
                'compare_price' => 499,
                'image' => '/plug-1.avif',
                'description' => 'Durable power plug for home and office',
                'rating' => 4.2,
                'review_count' => 32
            ],
            [
                'id' => 3,
                'name' => 'USB Charging Cable',
                'slug' => 'usb-charging-cable',
                'price' => 199,
                'compare_price' => 299,
                'image' => '/wire-1.avif',
                'description' => 'Fast USB charging cable with reinforced jacket',
                'rating' => 4.6,
                'review_count' => 67
            ]
        ],
        'sliders.php' => [
            [
                'id' => 1,
                'title' => 'Summer Power Sale',
                'subtitle' => 'Best electrical deals of the season',
                'image' => '/bulb-1.avif',
                'button_text' => 'Shop Now',
                'button_link' => '/shop'
            ],
            [
                'id' => 2,
                'title' => 'Smart Home Essentials',
                'subtitle' => 'Upgrade your home with smart lighting',
                'image' => '/plug-1.avif',
                'button_text' => 'Browse Products',
                'button_link' => '/products'
            ]
        ],
        'categories.php' => [
            ['id' => 1, 'name' => 'Bulbs', 'slug' => 'bulbs', 'image' => '/bulb-1.avif'],
            ['id' => 2, 'name' => 'Plugs', 'slug' => 'plugs', 'image' => '/plug-1.avif'],
            ['id' => 3, 'name' => 'Cables', 'slug' => 'cables', 'image' => '/wire-1.avif']
        ],
        'brands.php' => [
            ['id' => 1, 'name' => 'ElectroMax', 'logo' => '/button-1.avif'],
            ['id' => 2, 'name' => 'PowerPro', 'logo' => '/plug-2.avif']
        ]
    ];

    $api_file = __DIR__ . '/api/' . $api_endpoint;

    if (file_exists($api_file) && is_file($api_file)) {
        require $api_file;
        exit;
    }

    // Temporary mock fallback for development when the database backend is not available
    if ($_SERVER['REQUEST_METHOD'] === 'GET' && isset($mockData[$api_endpoint])) {
        header('Content-Type: application/json');
        echo json_encode(['success' => true, 'data' => $mockData[$api_endpoint]]);
        exit;
    }

    header('Content-Type: application/json');
    http_response_code(404);
    echo json_encode(['success' => false, 'error' => 'API endpoint not found']);
    exit;
}

// Serve uploaded files from /uploads/ directory (also support legacy /backend/uploads/ URLs)
if (strpos($request_uri, '/uploads/') === 0 || strpos($request_uri, '/backend/uploads/') === 0) {
    $normalizedUri = preg_replace('#^/backend/uploads/#', '/uploads/', $request_uri);
    $candidatePaths = [
        __DIR__ . $normalizedUri,
        __DIR__ . '/..' . $normalizedUri,
    ];
    $file_path = null;

    foreach ($candidatePaths as $candidate) {
        if (file_exists($candidate) && is_file($candidate)) {
            $file_path = $candidate;
            break;
        }
    }

    if ($file_path !== null) {
        // Set appropriate headers for file types
        $mime_types = [
            'jpg' => 'image/jpeg',
            'jpeg' => 'image/jpeg',
            'png' => 'image/png',
            'gif' => 'image/gif',
            'webp' => 'image/webp',
            'mp4' => 'video/mp4',
            'webm' => 'video/webm',
            'svg' => 'image/svg+xml',
        ];
        
        $ext = strtolower(pathinfo($file_path, PATHINFO_EXTENSION));
        if (isset($mime_types[$ext])) {
            header('Content-Type: ' . $mime_types[$ext]);
        }
        
        readfile($file_path);
        exit;
    } else {
        // If request was for an uploads file but not found, return 404 instead of serving SPA index
        http_response_code(404);
        header('Content-Type: text/plain; charset=utf-8');
        echo '404 Not Found';
        exit;
    }
}

// Serve static files from dist
$file_path = __DIR__ . '/../dist' . $request_uri;

// Check if file exists and serve it
if (file_exists($file_path)) {
    // Set appropriate headers for file types
    $mime_types = [
        'css' => 'text/css',
        'js' => 'application/javascript',
        'json' => 'application/json',
        'png' => 'image/png',
        'jpg' => 'image/jpeg',
        'jpeg' => 'image/jpeg',
        'gif' => 'image/gif',
        'svg' => 'image/svg+xml',
        'woff' => 'font/woff',
        'woff2' => 'font/woff2',
        'ttf' => 'font/ttf',
        'eot' => 'application/vnd.ms-fontobject',
    ];
    
    $ext = strtolower(pathinfo($file_path, PATHINFO_EXTENSION));
    if (isset($mime_types[$ext])) {
        header('Content-Type: ' . $mime_types[$ext]);
    }
    
    readfile($file_path);
    exit;
}

// Serve index.html for SPA routing
$index_file = __DIR__ . '/../dist/index.html';
if (file_exists($index_file)) {
    header('Content-Type: text/html; charset=utf-8');
    readfile($index_file);
    exit;
}

// 404
http_response_code(404);
echo '404 Not Found';
exit;
?>
