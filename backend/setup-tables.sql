-- Create sliders table for homepage
CREATE TABLE IF NOT EXISTS sliders (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    content TEXT,
    button_text VARCHAR(100),
    button_link VARCHAR(255),
    image VARCHAR(255),
    video VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create pages table for static page content
CREATE TABLE IF NOT EXISTS pages (
    id INT PRIMARY KEY AUTO_INCREMENT,
    page_type VARCHAR(50) NOT NULL UNIQUE,
    content LONGTEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert default pages
INSERT IGNORE INTO pages (page_type, content) VALUES 
('about', '{"title":"About ElectriFit","description":"Welcome to ElectriFit! We are a leading provider of high-quality electrical products designed for professionals and DIY enthusiasts.","mission":"To provide innovative and reliable electrical solutions that empower our customers to achieve their goals safely and efficiently.","vision":"To become the most trusted name in electrical products globally.","image":"","team":[]}'),
('terms', 'Terms and Conditions - Please read carefully before making any purchases.'),
('privacy', 'Privacy Policy - Your privacy is important to us.'),
('faq', 'Frequently Asked Questions - Find answers to common questions about our products and services.');
