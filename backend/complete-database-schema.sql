-- ElectriFit Complete Database Schema
-- Comprehensive database with all tables and fields for admin panel functionality
-- Last Updated: May 24, 2026
-- Status: Gallery images display fix implemented - product_images table verified with 4 test images
-- Product ID 10 has 4 gallery images stored and displaying correctly on frontend

DROP DATABASE IF EXISTS electrifit;
CREATE DATABASE IF NOT EXISTS electrifit CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE electrifit;
SET default_storage_engine=InnoDB;

-- ============================================================================
-- USERS TABLE (Customers and Admins)
-- ============================================================================
CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(191) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    address TEXT,
    city VARCHAR(100),
    state VARCHAR(100),
    pincode VARCHAR(10),
    country VARCHAR(100) DEFAULT 'India',
    role ENUM('customer', 'admin', 'vendor') DEFAULT 'customer',
    capabilities JSON,
    is_active BOOLEAN DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX (email),
    INDEX (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================================
-- CATEGORIES TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS categories (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL UNIQUE,
    slug VARCHAR(100) UNIQUE NOT NULL,
    description LONGTEXT,
    image_url VARCHAR(500),
    color VARCHAR(50),
    parent_id INT,
    is_active BOOLEAN DEFAULT 1,
    display_order INT DEFAULT 0,
    meta_title VARCHAR(160),
    meta_description VARCHAR(160),
    meta_keywords VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (parent_id) REFERENCES categories(id) ON DELETE SET NULL,
    INDEX (slug),
    INDEX (parent_id),
    INDEX (is_active),
    INDEX (display_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================================
-- SUBCATEGORIES TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS subcategories (
    id INT PRIMARY KEY AUTO_INCREMENT,
    category_id INT NOT NULL,
    name VARCHAR(191) NOT NULL,
    slug VARCHAR(191) NOT NULL,
    description LONGTEXT,
    display_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE,
    UNIQUE KEY unique_category_slug (category_id, slug),
    INDEX (category_id),
    INDEX (slug),
    INDEX (is_active),
    INDEX (display_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================================
-- BRANDS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS brands (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL UNIQUE,
    slug VARCHAR(100) UNIQUE NOT NULL,
    image VARCHAR(500),
    logo VARCHAR(500),
    description LONGTEXT,
    color VARCHAR(50),
    website VARCHAR(255),
    is_active BOOLEAN DEFAULT 1,
    display_order INT DEFAULT 0,
    meta_title VARCHAR(160),
    meta_description VARCHAR(160),
    meta_keywords VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX (slug),
    INDEX (is_active),
    INDEX (display_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================================
-- PRODUCTS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS products (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    sku VARCHAR(100) UNIQUE NOT NULL,
    slug VARCHAR(100) UNIQUE,
    category_id INT NOT NULL,
    subcategory_id INT,
    brand_id INT,
    price DECIMAL(10, 2) NOT NULL,
    old_price DECIMAL(10, 2),
    compare_price DECIMAL(10, 2),
    cost DECIMAL(10, 2),
    discount_percentage DECIMAL(5, 2) DEFAULT 0,
    stock INT DEFAULT 0,
    description LONGTEXT,
    short_description TEXT,
    
    -- SEO Fields
    seo_url VARCHAR(100),
    meta_title VARCHAR(160),
    meta_description VARCHAR(160),
    meta_keywords VARCHAR(255),
    
    -- Product Specifications
    operation_mode VARCHAR(255),
    rating DECIMAL(3, 2) DEFAULT 0,
    current_rating INT,
    operating_voltage VARCHAR(100),
    connector_type VARCHAR(100),
    power VARCHAR(100),
    material VARCHAR(100),
    weight VARCHAR(100),
    dimensions VARCHAR(100),
    
    -- Status and Display
    is_featured BOOLEAN DEFAULT 0,
    is_bestseller BOOLEAN DEFAULT 0,
    is_trending BOOLEAN DEFAULT 0,
    is_active BOOLEAN DEFAULT 1,
    home_sections JSON,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE,
    FOREIGN KEY (subcategory_id) REFERENCES subcategories(id) ON DELETE SET NULL,
    FOREIGN KEY (brand_id) REFERENCES brands(id) ON DELETE SET NULL,
    INDEX (sku),
    INDEX (slug),
    INDEX (category_id),
    INDEX (brand_id),
    INDEX (is_featured),
    INDEX (is_bestseller),
    INDEX (is_trending),
    INDEX (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================================
-- PRODUCT IMAGES TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS product_images (
    id INT PRIMARY KEY AUTO_INCREMENT,
    product_id INT NOT NULL,
    image_url VARCHAR(500) NOT NULL,
    is_primary BOOLEAN DEFAULT 0,
    alt_text VARCHAR(255),
    display_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    INDEX (product_id),
    INDEX (is_primary)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================================
-- PRODUCT VARIANTS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS product_variants (
    id INT PRIMARY KEY AUTO_INCREMENT,
    product_id INT NOT NULL,
    variant_type VARCHAR(100) NOT NULL,
    variant_value VARCHAR(255) NOT NULL,
    variant_sku VARCHAR(100),
    variant_price DECIMAL(10, 2),
    variant_stock INT DEFAULT 0,
    is_active BOOLEAN DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    INDEX (product_id),
    INDEX (variant_type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================================
-- RELATED PRODUCTS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS product_relations (
    id INT PRIMARY KEY AUTO_INCREMENT,
    product_id INT NOT NULL,
    related_product_id INT NOT NULL,
    relation_type ENUM('related', 'upsell', 'crosssell') DEFAULT 'related',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    FOREIGN KEY (related_product_id) REFERENCES products(id) ON DELETE CASCADE,
    INDEX (product_id),
    INDEX (relation_type),
    UNIQUE KEY unique_relation (product_id, related_product_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================================
-- SLIDERS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS sliders (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255),
    content TEXT,
    subtitle VARCHAR(255),
    button_text VARCHAR(100),
    button_link VARCHAR(500),
    image VARCHAR(500),
    video VARCHAR(500),
    media_type ENUM('image', 'video') DEFAULT 'image',
    position INT DEFAULT 0,
    is_active BOOLEAN DEFAULT 1,
    display_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX (is_active),
    INDEX (display_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================================
-- BANNERS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS banners (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    subtitle VARCHAR(500) DEFAULT NULL,
    tag_line VARCHAR(255) DEFAULT NULL,
    badge_text VARCHAR(100) DEFAULT NULL,
    button_text VARCHAR(100) DEFAULT NULL,
    button_link VARCHAR(500) DEFAULT NULL,
    image MEDIUMTEXT DEFAULT NULL,
    bg_color VARCHAR(50) DEFAULT '#1e293b',
    text_color VARCHAR(50) DEFAULT '#ffffff',
    accent_color VARCHAR(50) DEFAULT '#06b6d4',
    position ENUM('top','middle','bottom','sidebar') DEFAULT 'middle',
    banner_type ENUM('promotional','savings','sale','featured','custom') DEFAULT 'promotional',
    is_active BOOLEAN DEFAULT 1,
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX (is_active),
    INDEX (sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================================
-- COUPONS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS coupons (
    id INT PRIMARY KEY AUTO_INCREMENT,
    code VARCHAR(50) UNIQUE NOT NULL,
    discount_type ENUM('percentage', 'fixed') DEFAULT 'percentage',
    discount_value DECIMAL(10, 2) NOT NULL,
    max_use INT DEFAULT 0,
    current_use INT DEFAULT 0,
    min_order_amount DECIMAL(10, 2) DEFAULT 0,
    max_discount_value DECIMAL(10, 2),
    valid_from DATETIME,
    valid_until DATETIME,
    applicable_categories JSON,
    applicable_products JSON,
    exclude_products JSON,
    is_active BOOLEAN DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX (code),
    INDEX (is_active),
    INDEX (valid_from),
    INDEX (valid_until)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================================
-- ORDERS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS orders (
    id INT PRIMARY KEY AUTO_INCREMENT,
    order_number VARCHAR(50) UNIQUE NOT NULL,
    user_id INT,
    customer_name VARCHAR(255) NOT NULL,
    customer_email VARCHAR(191) NOT NULL,
    customer_phone VARCHAR(20),
    
    -- Shipping Address
    shipping_address TEXT,
    shipping_city VARCHAR(100),
    shipping_state VARCHAR(100),
    shipping_pincode VARCHAR(10),
    shipping_country VARCHAR(100) DEFAULT 'India',
    
    -- Billing Address
    billing_address TEXT,
    billing_city VARCHAR(100),
    billing_state VARCHAR(100),
    billing_pincode VARCHAR(10),
    billing_country VARCHAR(100) DEFAULT 'India',
    
    -- Order Details
    order_items JSON,
    subtotal DECIMAL(12, 2),
    tax_amount DECIMAL(10, 2) DEFAULT 0,
    shipping_cost DECIMAL(10, 2) DEFAULT 0,
    discount_amount DECIMAL(10, 2) DEFAULT 0,
    coupon_code VARCHAR(50),
    total_amount DECIMAL(12, 2) NOT NULL,
    
    -- Payment & Status
    payment_method VARCHAR(100),
    payment_status ENUM('pending', 'completed', 'failed', 'refunded') DEFAULT 'pending',
    status ENUM('pending', 'processing', 'shipped', 'delivered', 'cancelled', 'returned') DEFAULT 'pending',
    
    -- Tracking
    tracking_number VARCHAR(100),
    shipping_provider VARCHAR(100),
    
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX (order_number),
    INDEX (customer_email),
    INDEX (status),
    INDEX (payment_status),
    INDEX (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================================
-- PAYMENTS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS payments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT NOT NULL,
    amount DECIMAL(12, 2) NOT NULL,
    payment_method VARCHAR(100) NOT NULL,
    payment_gateway VARCHAR(100),
    transaction_id VARCHAR(100) UNIQUE,
    status ENUM('pending', 'completed', 'failed', 'refunded') DEFAULT 'pending',
    payment_details JSON,
    error_message TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    INDEX (order_id),
    INDEX (transaction_id),
    INDEX (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================================
-- SHIPPING ZONES TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS shipping_zones (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    states JSON,
    flat_rate DECIMAL(10, 2),
    per_item_rate DECIMAL(10, 2),
    free_shipping_threshold DECIMAL(10, 2),
    is_active BOOLEAN DEFAULT 1,
    display_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX (is_active),
    INDEX (display_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================================
-- PAGES TABLE (Static Content)
-- ============================================================================
CREATE TABLE IF NOT EXISTS pages (
    id INT PRIMARY KEY AUTO_INCREMENT,
    page_type VARCHAR(50) NOT NULL UNIQUE,
    title VARCHAR(255),
    content LONGTEXT,
    meta_title VARCHAR(160),
    meta_description VARCHAR(160),
    meta_keywords VARCHAR(255),
    is_active BOOLEAN DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX (page_type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================================
-- REVIEWS & RATINGS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS reviews (
    id INT PRIMARY KEY AUTO_INCREMENT,
    product_id INT NOT NULL,
    user_id INT,
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    title VARCHAR(255),
    comment TEXT,
    verified_purchase BOOLEAN DEFAULT 0,
    is_active BOOLEAN DEFAULT 1,
    helpful_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX (product_id),
    INDEX (rating),
    INDEX (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================================
-- EMAIL TEMPLATES TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS email_templates (
    id INT PRIMARY KEY AUTO_INCREMENT,
    template_name VARCHAR(100) UNIQUE NOT NULL,
    subject VARCHAR(255) NOT NULL,
    body LONGTEXT,
    is_active BOOLEAN DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================================
-- SETTINGS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS settings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    setting_key VARCHAR(100) UNIQUE NOT NULL,
    setting_value LONGTEXT,
    setting_type VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX (setting_key)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================================
-- ACTIVITY LOG TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS activity_logs (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    action VARCHAR(100),
    module VARCHAR(100),
    record_id INT,
    details JSON,
    ip_address VARCHAR(45),
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX (user_id),
    INDEX (action),
    INDEX (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================================
-- WISHLIST TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS wishlist (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    product_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    INDEX (user_id),
    UNIQUE KEY unique_wishlist (user_id, product_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================================
-- CART TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS cart (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT DEFAULT 1,
    variant_selections JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    INDEX (user_id),
    UNIQUE KEY unique_cart (user_id, product_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================================
-- Insert Sample Admin User
-- ============================================================================
INSERT INTO users (name, email, password, phone, role, is_active) 
VALUES ('Admin', 'admin@electrifit.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '+91-9876543210', 'admin', 1);


-- ============================================================================
-- Insert Sample Pages
-- ============================================================================
INSERT IGNORE INTO pages (page_type, title, content) 
VALUES 
('about', 'About ElectriFit', '<h1>About ElectriFit</h1><p>We are a leading provider of high-quality electrical products...</p>'),
('privacy', 'Privacy Policy', '<h1>Privacy Policy</h1><p>Your privacy is important to us...</p>'),
('terms', 'Terms and Conditions', '<h1>Terms and Conditions</h1><p>Please read these terms carefully...</p>'),
('faq', 'Frequently Asked Questions', '<h1>FAQ</h1><p>Find answers to common questions...</p>');


-- ============================================================================
-- Insert Sample Categories
-- ============================================================================
INSERT IGNORE INTO categories (name, slug, description, display_order, is_active)
VALUES
('Bulbs', 'bulbs', 'LED and traditional light bulbs', 1, 1),
('Cables & Wires', 'cables-wires', 'Electrical cables and wires', 2, 1),
('Switches & Outlets', 'switches-outlets', 'Electrical switches and outlets', 3, 1),
('Power Strips', 'power-strips', 'Power strips and surge protectors', 4, 1),
('Chargers', 'chargers', 'Electrical chargers', 5, 1);


-- ============================================================================
-- Insert Sample Brands
-- ============================================================================
INSERT IGNORE INTO brands (name, slug, display_order, is_active)
VALUES
('Philips Electronics', 'philips-electronics', 1, 1),
('Siemens', 'siemens', 2, 1),
('Schneider Electric', 'schneider-electric', 3, 1),
('Havells', 'havells', 4, 1),
('Bajaj', 'bajaj', 5, 1);


-- ============================================================================
-- Insert Sample Products
-- ============================================================================
INSERT IGNORE INTO products (name, sku, slug, category_id, brand_id, price, old_price, stock, description, is_featured, is_active)
VALUES
('Smart LED Bulb 9W', 'LED-BULB-001', 'smart-led-bulb-9w', 1, 1, 599, 999, 100, 'Energy-efficient smart LED bulb with 9W power', 1, 1),
('USB-C Charging Cable 2M', 'CABLE-001', 'usb-c-cable-2m', 2, 2, 299, 599, 50, 'High-speed USB-C charging cable', 1, 1),
('Wall Power Outlet', 'OUTLET-001', 'wall-power-outlet', 3, 3, 199, 399, 200, 'Standard wall power outlet', 0, 1),
('4-Way Power Strip', 'STRIP-001', 'power-strip-4way', 4, 4, 899, 1299, 75, 'Power strip with 4 outlets and surge protection', 1, 1),
('Wireless Charger 15W', 'CHARGER-001', 'wireless-charger-15w', 5, 5, 1299, 1999, 30, 'Fast wireless charging pad', 1, 1);


-- ============================================================================
-- Insert Sample Sliders
-- ============================================================================
INSERT IGNORE INTO sliders (title, subtitle, button_text, button_link, position, is_active, display_order)
VALUES
('Summer Sale 2024', 'Up to 50% off on all products', 'Shop Now', '/shop', 1, 1, 1),
('New Arrivals', 'Check out our latest collection', 'Explore', '/shop?new=1', 2, 1, 2),
('Premium Quality', 'Certified and tested products', 'Learn More', '/about', 3, 1, 3);


-- ============================================================================
-- Insert Sample Coupons
-- ============================================================================
INSERT IGNORE INTO coupons (code, discount_type, discount_value, max_use, min_order_amount, valid_until, is_active)
VALUES
('WELCOME20', 'percentage', 20, 100, 500, '2025-12-31 23:59:59', 1),
('SAVE50', 'fixed', 50, 50, 1000, '2025-12-31 23:59:59', 1),
('SUMMER30', 'percentage', 30, 200, 0, '2025-12-31 23:59:59', 1);


-- ============================================================================
-- Insert Sample Shipping Zones
-- ============================================================================
INSERT IGNORE INTO shipping_zones (name, states, flat_rate, free_shipping_threshold, is_active, display_order)
VALUES
('North India', '["Delhi", "Punjab", "Haryana", "Himachal Pradesh"]', 100, 2000, 1, 1),
('South India', '["Karnataka", "Tamil Nadu", "Telugu", "Kerala"]', 150, 2500, 1, 2),
('East India', '["West Bengal", "Assam", "Odisha", "Bihar"]', 120, 2200, 1, 3),
('West India', '["Maharashtra", "Gujarat", "Goa", "Rajasthan"]', 110, 2100, 1, 4);


-- Create indexes for better performance
CREATE INDEX idx_product_category ON products(category_id);
CREATE INDEX idx_product_brand ON products(brand_id);
CREATE INDEX idx_order_user ON orders(user_id);
CREATE INDEX idx_order_status ON orders(status);
CREATE INDEX idx_review_product ON reviews(product_id);

COMMIT;


