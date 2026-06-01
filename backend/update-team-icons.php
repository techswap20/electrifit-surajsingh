<?php
// Update team members with icons and images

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
            'icon' => '👔',
            'image' => ''
        ),
        array(
            'name' => 'Sarah Johnson',
            'role' => 'Chief Operating Officer',
            'icon' => '📊',
            'image' => ''
        ),
        array(
            'name' => 'Mike Chen',
            'role' => 'Head of Product Development',
            'icon' => '⚙️',
            'image' => ''
        ),
        array(
            'name' => 'Emma Williams',
            'role' => 'Director of Customer Service',
            'icon' => '💬',
            'image' => ''
        )
    )
);

$content = json_encode($aboutData);
$content = $conn->real_escape_string($content);

$sql = "UPDATE pages SET content = '$content' WHERE page_type = 'about'";

if ($conn->query($sql) === TRUE) {
    echo "✅ Team members updated with icons!\n\n";
    echo "Team Members:\n";
    echo "================\n";
    foreach ($aboutData['team'] as $member) {
        echo $member['icon'] . " " . $member['name'] . " - " . $member['role'] . "\n";
    }
    echo "\n✅ Database updated successfully!";
} else {
    echo "❌ Error: " . $conn->error;
}

$conn->close();
?>
