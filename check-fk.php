<?php
require 'backend/config.php';
$conn = getDBConnection();

echo "=== CHECKING FOREIGN KEY CONSTRAINTS ===\n\n";

// Check subcategories table
$result = $conn->query("SHOW TABLES LIKE 'subcategories'");
if ($result && $result->num_rows > 0) {
    echo "✅ Subcategories table EXISTS\n";
    $result = $conn->query("SELECT COUNT(*) as cnt FROM subcategories");
    $row = $result->fetch_assoc();
    echo "   Total subcategories: " . $row['cnt'] . "\n\n";
} else {
    echo "❌ Subcategories table DOES NOT EXIST\n\n";
}

// Check foreign key constraints
echo "=== FOREIGN KEY CONSTRAINTS ON products TABLE ===\n\n";
$result = $conn->query("SELECT CONSTRAINT_NAME, COLUMN_NAME, REFERENCED_TABLE_NAME, REFERENCED_COLUMN_NAME 
                        FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE 
                        WHERE TABLE_NAME = 'products' AND REFERENCED_TABLE_NAME IS NOT NULL");

if ($result && $result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        echo "Constraint: " . $row['CONSTRAINT_NAME'] . "\n";
        echo "  Column: " . $row['COLUMN_NAME'] . " → " . $row['REFERENCED_TABLE_NAME'] . "." . $row['REFERENCED_COLUMN_NAME'] . "\n\n";
    }
} else {
    echo "No foreign keys found\n";
}

// Check if subcategory_id allows NULL
echo "=== CHECKING products.subcategory_id COLUMN ===\n\n";
$result = $conn->query("SHOW COLUMNS FROM products LIKE 'subcategory_id'");
if ($result && $result->num_rows > 0) {
    $col = $result->fetch_assoc();
    echo "Column: " . $col['Field'] . "\n";
    echo "Type: " . $col['Type'] . "\n";
    echo "Null: " . $col['Null'] . "\n";
    echo "Default: " . ($col['Default'] ?? 'none') . "\n";
}
?>
