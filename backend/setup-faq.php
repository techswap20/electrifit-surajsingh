<?php
// This script initializes the FAQ with sample data

$conn = new mysqli('localhost', 'root', '', 'electrifit');

if ($conn->connect_error) {
    die('Connection failed: ' . $conn->connect_error);
}

$sample_faq = [
    'title' => 'Frequently Asked Questions',
    'description' => 'Find answers to common questions about our electrical products and services',
    'faqs' => [
        [
            'question' => 'What types of electrical products do you sell?',
            'answer' => 'We offer a comprehensive range of electrical products including LED bulbs, light fixtures, wiring accessories, panels, circuit breakers, transformers, and safety equipment. All products are certified and meet international standards.'
        ],
        [
            'question' => 'Do you provide installation services?',
            'answer' => 'Yes, we provide professional installation services for all our products. Our certified technicians can handle residential, commercial, and industrial installations. Please contact us for a free quote.'
        ],
        [
            'question' => 'What is your warranty policy?',
            'answer' => 'We offer a comprehensive warranty on all products: Standard products come with a 1-year manufacturer warranty, and extended warranties up to 5 years are available. Please check specific product pages for detailed warranty terms.'
        ],
        [
            'question' => 'How long does delivery usually take?',
            'answer' => 'Standard delivery takes 3-5 business days within the city. Express delivery (1-2 days) and international shipping are also available. You can track your order in real-time using the order tracking system.'
        ],
        [
            'question' => 'What payment methods do you accept?',
            'answer' => 'We accept all major credit cards, debit cards, bank transfers, and digital payment methods. Your payment information is encrypted and secure using industry-standard SSL technology.'
        ]
    ]
];

$content = json_encode($sample_faq);
$escaped_content = $conn->real_escape_string($content);

// Check if FAQ entry exists
$check_sql = "SELECT id FROM pages WHERE page_type = 'faq'";
$check_result = $conn->query($check_sql);

if ($check_result && $check_result->num_rows > 0) {
    // Update
    $sql = "UPDATE pages SET content='$escaped_content' WHERE page_type='faq'";
} else {
    // Insert
    $sql = "INSERT INTO pages (page_type, content) VALUES ('faq', '$escaped_content')";
}

if ($conn->query($sql)) {
    echo "✅ FAQ initialized with sample data!\n";
    echo "FAQ Items:\n";
    echo "================\n";
    foreach ($sample_faq['faqs'] as $index => $faq) {
        echo ($index + 1) . ". " . $faq['question'] . "\n";
    }
    echo "✅ Database updated successfully!\n";
} else {
    echo "❌ Error: " . $conn->error . "\n";
}

$conn->close();
?>
