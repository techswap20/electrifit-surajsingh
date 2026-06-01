-- Migration: add brands table and brand columns on products
CREATE TABLE IF NOT EXISTS `brands` (
  `id` INT PRIMARY KEY AUTO_INCREMENT,
  `name` VARCHAR(255) NOT NULL,
  `slug` VARCHAR(255) DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Add brand columns to products
ALTER TABLE `products`
  ADD COLUMN `brand_id` INT DEFAULT NULL,
  ADD COLUMN `brand_name` VARCHAR(255) DEFAULT NULL;

-- Optionally add foreign key (commented out in case brands aren't fully populated)
-- ALTER TABLE `products` ADD CONSTRAINT `products_ibfk_brand` FOREIGN KEY (`brand_id`) REFERENCES `brands`(`id`) ON DELETE SET NULL;

-- Example seed (optional)
INSERT INTO brands (name, slug) VALUES
('Havells','havells'),
('Philips','philips'),
('Bajaj','bajaj')
ON DUPLICATE KEY UPDATE name=VALUES(name);
