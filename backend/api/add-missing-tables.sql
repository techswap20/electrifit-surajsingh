-- Add missing tables for complete ecommerce functionality

-- Shipping Zones Table
CREATE TABLE IF NOT EXISTS shipping_zones (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    states JSON,
    flat_rate DECIMAL(10, 2) NOT NULL DEFAULT 0,
    free_shipping_threshold DECIMAL(10, 2) DEFAULT 0,
    is_active BOOLEAN DEFAULT 1,
    display_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tax Settings Table
CREATE TABLE IF NOT EXISTS tax_settings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    state VARCHAR(100) NOT NULL,
    gst_rate DECIMAL(5, 2) NOT NULL DEFAULT 18,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY unique_state (state)
);

-- Payment Methods Table
CREATE TABLE IF NOT EXISTS payment_methods (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE,
    type ENUM('online', 'offline') DEFAULT 'online',
    is_active BOOLEAN DEFAULT 1,
    description TEXT,
    display_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Email Templates Table
CREATE TABLE IF NOT EXISTS email_templates (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE,
    subject VARCHAR(500),
    body LONGTEXT,
    variables JSON,
    is_active BOOLEAN DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert sample shipping zones
INSERT INTO shipping_zones (name, states, flat_rate, free_shipping_threshold, is_active) VALUES
('North India', JSON_ARRAY('Delhi', 'Punjab', 'Haryana', 'Himachal Pradesh', 'Jammu and Kashmir', 'Uttarakhand', 'Uttar Pradesh'), 100, 500),
('South India', JSON_ARRAY('Karnataka', 'Tamil Nadu', 'Telangana', 'Andhra Pradesh', 'Kerala'), 150, 500),
('East India', JSON_ARRAY('West Bengal', 'Bihar', 'Jharkhand', 'Odisha', 'Assam'), 120, 500),
('West India', JSON_ARRAY('Maharashtra', 'Gujarat', 'Goa', 'Rajasthan'), 130, 500);

-- Insert sample tax settings
INSERT INTO tax_settings (state, gst_rate) VALUES
('Delhi', 18),
('Maharashtra', 18),
('Karnataka', 18),
('Tamil Nadu', 18),
('West Bengal', 18),
('Default', 18);

-- Insert payment methods
INSERT INTO payment_methods (name, slug, type, is_active, description) VALUES
('Razorpay', 'razorpay', 'online', 1, 'Pay using Razorpay - Credit/Debit Card, UPI, Wallet'),
('Bank Transfer', 'bank-transfer', 'offline', 1, 'Direct bank transfer'),
('Cash on Delivery', 'cod', 'offline', 1, 'Pay when you receive the product'),
('UPI', 'upi', 'online', 1, 'Unified Payments Interface');

-- Insert email templates
INSERT INTO email_templates (name, slug, subject, body, variables) VALUES
('Order Confirmation', 'order-confirmation', 'Order #{order_id} Confirmed', 
 'Dear {customer_name},\n\nYour order has been confirmed!\n\nOrder ID: {order_id}\nTotal: {order_total}\nOrder Date: {order_date}\n\nThank you for shopping with us!',
 JSON_ARRAY('customer_name', 'order_id', 'order_total', 'order_date')),
 
('Order Shipped', 'order-shipped', 'Your Order #{order_id} has been Shipped',
 'Dear {customer_name},\n\nYour order has been shipped!\n\nTrack your order: {tracking_link}\n\nEstimated Delivery: {delivery_date}',
 JSON_ARRAY('customer_name', 'order_id', 'tracking_link', 'delivery_date')),
 
('Order Delivered', 'order-delivered', 'Your Order #{order_id} has been Delivered',
 'Dear {customer_name},\n\nYour order has been delivered!\n\nPlease confirm receipt and rate your experience.',
 JSON_ARRAY('customer_name', 'order_id')),
 
('Invoice', 'invoice', 'Invoice for Order #{order_id}',
 'Dear {customer_name},\n\nPlease find your invoice attached.\n\nOrder Details:\n{order_details}',
 JSON_ARRAY('customer_name', 'order_id', 'order_details'));

-- Alter coupons table if it doesn't have current_use
ALTER TABLE coupons ADD COLUMN IF NOT EXISTS current_use INT DEFAULT 0;

-- Alter orders table for better tracking
ALTER TABLE orders ADD COLUMN IF NOT EXISTS tracking_number VARCHAR(255);
ALTER TABLE orders ADD COLUMN IF NOT EXISTS estimated_delivery DATE;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS shipping_cost DECIMAL(10, 2) DEFAULT 0;

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_payment_status ON orders(payment_status);
CREATE INDEX IF NOT EXISTS idx_products_featured ON products(is_featured);
CREATE INDEX IF NOT EXISTS idx_coupons_code ON coupons(code);

COMMIT;
