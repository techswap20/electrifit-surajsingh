<?php
// This script initializes the Terms & Conditions with sample data

$conn = new mysqli('localhost', 'root', '', 'electrifit');

if ($conn->connect_error) {
    die('Connection failed: ' . $conn->connect_error);
}

$sample_terms = [
    'title' => 'Terms & Conditions',
    'content' => '<h2>1. Agreement to Terms</h2>
<p>By accessing and using ElectriFit\'s website and services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.</p>

<h2>2. Use License</h2>
<p>Permission is granted to temporarily download one copy of the materials (information or software) on ElectriFit\'s website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:</p>
<ul>
<li>Modify or copy the materials</li>
<li>Use the materials for any commercial purpose, or for any public display (commercial or non-commercial)</li>
<li>Attempt to decompile or reverse engineer any software contained on ElectriFit\'s website</li>
<li>Remove any copyright or other proprietary notations from the materials</li>
<li>Transferring the materials to another person or "mirror" the materials on any other server</li>
</ul>

<h2>3. Disclaimer</h2>
<p>The materials on ElectriFit\'s website are provided on an \'as is\' basis. ElectriFit makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.</p>

<h2>4. Limitations</h2>
<p>In no event shall ElectriFit or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on ElectriFit\'s website, even if ElectriFit or an authorized representative has been notified orally or in writing of the possibility of such damage.</p>

<h2>5. Accuracy of Materials</h2>
<p>The materials appearing on ElectriFit\'s website could include technical, typographical, or photographic errors. ElectriFit does not warrant that any of the materials on our website are accurate, complete, or current. ElectriFit may make changes to the materials contained on our website at any time without notice.</p>

<h2>6. Links</h2>
<p>ElectriFit has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by ElectriFit of the site. Use of any such linked website is at the user\'s own risk.</p>

<h2>7. Modifications</h2>
<p>ElectriFit may revise these terms of service for our website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.</p>

<h2>8. Governing Law</h2>
<p>These terms and conditions are governed by and construed in accordance with the laws of the jurisdiction in which ElectriFit is located, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.</p>

<h2>9. Contact Information</h2>
<p>If you have any questions about these Terms & Conditions, please contact us at support@electrifit.com</p>'
];

$content = json_encode($sample_terms);
$escaped_content = $conn->real_escape_string($content);

// Check if Terms entry exists
$check_sql = "SELECT id FROM pages WHERE page_type = 'terms'";
$check_result = $conn->query($check_sql);

if ($check_result && $check_result->num_rows > 0) {
    // Update
    $sql = "UPDATE pages SET content='$escaped_content' WHERE page_type='terms'";
} else {
    // Insert
    $sql = "INSERT INTO pages (page_type, content) VALUES ('terms', '$escaped_content')";
}

if ($conn->query($sql)) {
    echo "✅ Terms & Conditions initialized with sample data!\n";
    echo "Sections:\n";
    echo "================\n";
    echo "1. Agreement to Terms\n";
    echo "2. Use License\n";
    echo "3. Disclaimer\n";
    echo "4. Limitations\n";
    echo "5. Accuracy of Materials\n";
    echo "6. Links\n";
    echo "7. Modifications\n";
    echo "8. Governing Law\n";
    echo "9. Contact Information\n";
    echo "✅ Database updated successfully!\n";
} else {
    echo "❌ Error: " . $conn->error . "\n";
}

$conn->close();
?>
