<?php
/**
 * Fix image paths in database by matching actual files in uploads directory
 */

require __DIR__ . '/config.php';

$conn = getDBConnection();
if (!$conn) {
    echo json_encode(['success' => false, 'error' => 'Database connection failed']);
    exit;
}

// Get all products
$result = $conn->query("SELECT id, image FROM products WHERE image IS NOT NULL AND image != ''");

$updated = 0;
$notFound = 0;

echo "Checking and fixing product images...\n";

while ($row = $result->fetch_assoc()) {
    $product_id = $row['id'];
    $current_image = $row['image'];
    
    // Extract filename from current path
    $filename = basename($current_image);
    
    // Check if file exists in uploads/products/
    $file_path = __DIR__ . '/../uploads/products/' . $filename;
    
    if (!file_exists($file_path)) {
        // Try to find the file by looking for similar names
        $uploads_dir = __DIR__ . '/../uploads/products/';
        if (is_dir($uploads_dir)) {
            $files = glob($uploads_dir . '*' . pathinfo($filename, PATHINFO_FILENAME) . '*');
            
            if (!empty($files)) {
                $found_file = basename($files[0]);
                $new_image = '/uploads/products/' . $found_file;
                
                $conn->query("UPDATE products SET image = '$new_image' WHERE id = $product_id");
                echo "Product $product_id: Updated from $filename to $found_file\n";
                $updated++;
            } else {
                echo "Product $product_id: No matching file found for $filename\n";
                $notFound++;
            }
        }
    }
}

echo "\n=== Summary ===\n";
echo "Updated: $updated\n";
echo "Not Found: $notFound\n";

$conn->close();
echo json_encode(['success' => true, 'updated' => $updated, 'notFound' => $notFound]);
