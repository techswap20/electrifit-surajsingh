<?php
// Database backup exporter
$host = 'localhost';
$user = 'root';
$pass = '';
$db = 'electrifit';

$conn = new mysqli($host, $user, $pass, $db);
if ($conn->connect_error) {
    die('Connection failed: ' . $conn->connect_error);
}

$conn->set_charset("utf8mb4");

$filename = 'electrifit_backup_' . date('Y-m-d_His') . '.sql';
$filepath = __DIR__ . '/' . $filename;

// Get all tables
$tables = [];
$result = $conn->query("SHOW TABLES");
while ($row = $result->fetch_row()) {
    $tables[] = $row[0];
}

$sql = "-- ElectriFit Database Backup\n";
$sql .= "-- Generated: " . date('Y-m-d H:i:s') . "\n";
$sql .= "-- Tables: " . count($tables) . "\n\n";

$sql .= "SET FOREIGN_KEY_CHECKS=0;\n\n";

foreach ($tables as $table) {
    // Get CREATE TABLE statement
    $create = $conn->query("SHOW CREATE TABLE `$table`");
    $row = $create->fetch_row();
    $sql .= $row[1] . ";\n\n";
    
    // Get all data
    $result = $conn->query("SELECT * FROM `$table`");
    while ($row = $result->fetch_assoc()) {
        $cols = [];
        $vals = [];
        foreach ($row as $key => $val) {
            $cols[] = "`$key`";
            $vals[] = $val === null ? 'NULL' : "'" . $conn->real_escape_string($val) . "'";
        }
        $sql .= "INSERT INTO `$table` (" . implode(',', $cols) . ") VALUES (" . implode(',', $vals) . ");\n";
    }
    $sql .= "\n";
}

$sql .= "SET FOREIGN_KEY_CHECKS=1;\n";

// Write to file
if (file_put_contents($filepath, $sql)) {
    echo "✅ Database backup created successfully!\n";
    echo "📁 File: $filename\n";
    echo "📊 Size: " . round(filesize($filepath) / 1024, 2) . " KB\n";
    echo "📋 Tables: " . count($tables) . "\n";
} else {
    die("❌ Failed to create backup file");
}

$conn->close();
?>
