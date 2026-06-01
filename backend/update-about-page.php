<?php
// Update about page with rich content

$conn = new mysqli('localhost', 'root', '', 'electrifit');

if ($conn->connect_error) {
    die('Connection failed: ' . $conn->connect_error);
}

$aboutData = array(
    'title' => 'About ElectriFit',
    'description' => 'ElectriFit is a leading provider of premium electrical products and solutions for professionals, contractors, and DIY enthusiasts worldwide. Since our founding in 2015, we have been committed to delivering innovative, reliable, and high-quality electrical components that meet the highest industry standards.',
    'mission' => 'To empower professionals and enthusiasts with innovative electrical solutions that combine superior quality, reliability, and affordability, enabling them to achieve their projects safely and efficiently.',
    'vision' => 'To become the global leader in electrical products and solutions, recognized for our unwavering commitment to excellence, customer satisfaction, and technological innovation.',
    'image' => '',
    'team' => array(
        array(
            'name' => 'John Mitchell',
            'role' => 'CEO & Founder',
            'image' => ''
        ),
        array(
            'name' => 'Sarah Johnson',
            'role' => 'Chief Operating Officer',
            'image' => ''
        ),
        array(
            'name' => 'Mike Chen',
            'role' => 'Head of Product Development',
            'image' => ''
        ),
        array(
            'name' => 'Emma Williams',
            'role' => 'Director of Customer Service',
            'image' => ''
        )
    )
);

$content = json_encode($aboutData);
$content = $conn->real_escape_string($content);

$sql = "UPDATE pages SET content = '$content' WHERE page_type = 'about'";

if ($conn->query($sql) === TRUE) {
    echo "✅ About page updated successfully!\n";
    echo json_encode($aboutData, JSON_PRETTY_PRINT);
} else {
    echo "❌ Error: " . $conn->error;
}

$conn->close();
?>
