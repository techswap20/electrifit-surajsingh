<?php
header('Content-Type: application/json');
echo json_encode([
    'file_path' => __FILE__,
    'file_size' => filesize(__FILE__),
    'file_mtime' => filemtime(__FILE__),
    'file_mtime_readable' => date('Y-m-d H:i:s', filemtime(__FILE__)),
    'current_time' => time(),
    'current_time_readable' => date('Y-m-d H:i:s'),
    'test_field' => 'if_you_see_this_code_is_executing'
], JSON_PRETTY_PRINT);
?>
