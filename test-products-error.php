<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);

echo "Testing products.php...\n";

try {
    require __DIR__ . '/backend/api/products.php';
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
    echo "Trace: " . $e->getTraceAsString();
}
?>
