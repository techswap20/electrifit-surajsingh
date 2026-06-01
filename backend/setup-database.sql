-- Electrifit Database Setup Script
-- Run this to initialize all tables and sample data

CREATE DATABASE IF NOT EXISTS electrifit;
USE electrifit;

-- Users Table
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
    role ENUM('customer', 'admin') DEFAULT 'customer',
    is_active BOOLEAN DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Categories Table
CREATE TABLE IF NOT EXISTS categories (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(191) NOT NULL UNIQUE,
    slug VARCHAR(191) UNIQUE,
    description TEXT,
    image_url VARCHAR(500),
    is_active BOOLEAN DEFAULT 1,
    display_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Subcategories Table
CREATE TABLE IF NOT EXISTS subcategories (
    id INT PRIMARY KEY AUTO_INCREMENT,
    category_id INT NOT NULL,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255),
    description TEXT,
    image_url VARCHAR(500),
    is_active BOOLEAN DEFAULT 1,
    display_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
);

-- Products Table
CREATE TABLE IF NOT EXISTS products (
    id INT PRIMARY KEY AUTO_INCREMENT,
    category_id INT NOT NULL,
    subcategory_id INT,
    name VARCHAR(500) NOT NULL,
    slug VARCHAR(191) UNIQUE,
    sku VARCHAR(100) UNIQUE NOT NULL,
    description LONGTEXT,
    price DECIMAL(10, 2) NOT NULL,
    compare_price DECIMAL(10, 2),
    cost DECIMAL(10, 2),
    stock INT DEFAULT 0,
    rating DECIMAL(3, 2) DEFAULT 0,
    is_featured BOOLEAN DEFAULT 0,
    is_bestseller BOOLEAN DEFAULT 0,
    is_trending BOOLEAN DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE,
    FOREIGN KEY (subcategory_id) REFERENCES subcategories(id) ON DELETE SET NULL,
    INDEX (category_id),
    INDEX (is_featured),
    INDEX (is_bestseller),
    INDEX (is_trending)
);

-- Product Images Table
CREATE TABLE IF NOT EXISTS product_images (
    id INT PRIMARY KEY AUTO_INCREMENT,
    product_id INT NOT NULL,
    image_url VARCHAR(500) NOT NULL,
    is_primary BOOLEAN DEFAULT 0,
    display_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Product Variants Table (for size, color, weight, etc.)
CREATE TABLE IF NOT EXISTS product_variants (
    id INT PRIMARY KEY AUTO_INCREMENT,
    product_id INT NOT NULL,
    variant_type VARCHAR(100) NOT NULL,
    variant_value VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    INDEX (product_id, variant_type)
);

-- Orders Table
CREATE TABLE IF NOT EXISTS orders (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    order_number VARCHAR(50) UNIQUE,
    total_items INT DEFAULT 0,
    subtotal DECIMAL(10, 2),
    discount DECIMAL(10, 2) DEFAULT 0,
    gst DECIMAL(10, 2) DEFAULT 0,
    total DECIMAL(10, 2) NOT NULL,
    customer_name VARCHAR(255),
    customer_email VARCHAR(255),
    customer_phone VARCHAR(20),
    shipping_address TEXT,
    shipping_city VARCHAR(100),
    shipping_state VARCHAR(100),
    shipping_pincode VARCHAR(10),
    shipping_country VARCHAR(100) DEFAULT 'India',
    status ENUM('pending', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded') DEFAULT 'pending',
    payment_status ENUM('unpaid', 'paid', 'partially_paid', 'failed') DEFAULT 'unpaid',
    payment_method VARCHAR(100),
    transaction_id VARCHAR(255),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX (status),
    INDEX (payment_status),
    INDEX (created_at)
);

-- Order Items Table
CREATE TABLE IF NOT EXISTS order_items (
    id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    product_name VARCHAR(255),
    product_price DECIMAL(10, 2),
    quantity INT DEFAULT 1,
    subtotal DECIMAL(10, 2),
    variant_options JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL
);

-- Coupons Table
CREATE TABLE IF NOT EXISTS coupons (
    id INT PRIMARY KEY AUTO_INCREMENT,
    code VARCHAR(50) UNIQUE NOT NULL,
    discount_type ENUM('percentage', 'fixed') DEFAULT 'percentage',
    discount_value DECIMAL(10, 2) NOT NULL,
    max_use INT,
    current_use INT DEFAULT 0,
    min_order_amount DECIMAL(10, 2),
    valid_from DATETIME,
    valid_until DATETIME,
    is_active BOOLEAN DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert Sample Categories
INSERT INTO categories (name, slug, description, is_active) VALUES
('Bulbs', 'bulbs', 'LED and traditional bulbs for all applications', 1),
('Wires & Cables', 'wires-cables', 'High-quality wiring solutions', 1),
('Switches & Outlets', 'switches-outlets', 'Electrical switches and outlet systems', 1),
('Plugs & Extensions', 'plugs-extensions', 'Power plugs and extension cords', 1),
('Buttons & Controls', 'buttons-controls', 'Control buttons and switches', 1),
('Accessories', 'accessories', 'Electrical accessories and components', 1);

-- Insert Sample Products
INSERT INTO products (category_id, name, slug, sku, description, price, compare_price, stock, is_featured, is_bestseller, is_trending) VALUES
(1, 'LED Bulb 10W Cool White', 'led-bulb-10w-cool', 'BULB-001', 'Energy efficient LED bulb with 10W power consumption', 199.00, 299.00, 50, 1, 1, 1),
(1, 'LED Bulb 15W Warm White', 'led-bulb-15w-warm', 'BULB-002', 'Warm white LED bulb perfect for living rooms', 249.00, 349.00, 45, 1, 1, 0),
(1, 'LED Smart Bulb WiFi', 'led-smart-bulb-wifi', 'BULB-003', 'Smart WiFi enabled RGB LED bulb with app control', 799.00, 999.00, 20, 1, 0, 1),
(2, 'Copper Wire 1.5mm 100m', 'copper-wire-1-5mm', 'WIRE-001', 'Pure copper electrical wire 1.5mm diameter', 899.00, 1099.00, 30, 0, 1, 0),
(2, 'Copper Wire 2.5mm 100m', 'copper-wire-2-5mm', 'WIRE-002', 'Heavy duty copper wire 2.5mm diameter', 1499.00, 1799.00, 25, 0, 1, 1),
(3, 'Wall Switch 1 Gang White', 'wall-switch-1g-white', 'SWITCH-001', 'Single gang white wall switch', 89.00, 129.00, 100, 0, 1, 0),
(3, 'Wall Switch 2 Gang White', 'wall-switch-2g-white', 'SWITCH-002', 'Double gang wall switch', 129.00, 179.00, 80, 0, 1, 0),
(4, 'Power Extension Cord 5m', 'power-extension-5m', 'EXT-001', '5 meter power extension cord with surge protection', 299.00, 399.00, 60, 1, 0, 1),
(4, 'Heavy Duty Power Strip 6 Outlet', 'power-strip-6out', 'STRIP-001', '6 outlet power strip with individual switches', 499.00, 699.00, 40, 1, 1, 0),
(5, 'Push Button Switch 10A', 'push-button-10a', 'BTN-001', 'Durable push button switch rated 10A', 49.00, 79.00, 150, 0, 0, 0);

-- Insert Sample Product Images (using placeholder paths)
INSERT INTO product_images (product_id, image_url, is_primary, display_order) VALUES
(1, 'bulb-1.avif', 1, 0),
(2, 'bulb-1.avif', 1, 0),
(3, 'bulb-1.avif', 1, 0),
(4, 'wire-1.avif', 1, 0),
(5, 'wire-2.avif', 1, 0),
(6, 'button-1.avif', 1, 0),
(7, 'button-2.avif', 1, 0),
(8, 'plug-1.avif', 1, 0),
(9, 'plug-2.avif', 1, 0),
(10, 'button-1.avif', 1, 0);

-- Insert Sample Product Variants
INSERT INTO product_variants (product_id, variant_type, variant_value) VALUES
(1, 'Wattage', '10W'),
(1, 'Color', 'Cool White'),
(2, 'Wattage', '15W'),
(2, 'Color', 'Warm White'),
(3, 'Wattage', '9W'),
(3, 'Color', 'RGB'),
(4, 'Diameter', '1.5mm'),
(4, 'Length', '100m'),
(5, 'Diameter', '2.5mm'),
(5, 'Length', '100m'),
(6, 'Gangs', '1'),
(6, 'Color', 'White'),
(7, 'Gangs', '2'),
(7, 'Color', 'White');

-- Insert Sample Admin User
INSERT INTO users (name, email, password, role, is_active) VALUES
('Admin User', 'admin@electrifit.com', 'admin@123', 'admin', 1);

-- Insert Sample Customer
INSERT INTO users (name, email, password, phone, city, state, pincode, role, is_active) VALUES
('John Doe', 'john@example.com', 'password123', '9876543210', 'Mumbai', 'Maharashtra', '400001', 'customer', 1);

COMMIT;
