/*M!999999\- enable the sandbox mode */ 
-- MariaDB dump 10.19-11.8.6-MariaDB, for Linux (x86_64)
--
-- Host: localhost    Database: u924668490_electrifitin
-- ------------------------------------------------------
-- Server version	11.8.6-MariaDB-log

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*M!100616 SET @OLD_NOTE_VERBOSITY=@@NOTE_VERBOSITY, NOTE_VERBOSITY=0 */;

--
-- Table structure for table `activity_logs`
--

DROP TABLE IF EXISTS `activity_logs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `activity_logs` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `user_id` int(11) DEFAULT NULL,
  `action` varchar(100) DEFAULT NULL,
  `module` varchar(100) DEFAULT NULL,
  `record_id` int(11) DEFAULT NULL,
  `details` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`details`)),
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `user_id` (`user_id`),
  KEY `action` (`action`),
  KEY `created_at` (`created_at`),
  CONSTRAINT `activity_logs_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `activity_logs`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `activity_logs` WRITE;
/*!40000 ALTER TABLE `activity_logs` DISABLE KEYS */;
/*!40000 ALTER TABLE `activity_logs` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `banners`
--

DROP TABLE IF EXISTS `banners`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `banners` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `subtitle` varchar(500) DEFAULT NULL,
  `tag_line` varchar(255) DEFAULT NULL,
  `badge_text` varchar(100) DEFAULT NULL,
  `button_text` varchar(100) DEFAULT NULL,
  `button_link` varchar(500) DEFAULT NULL,
  `image` mediumtext DEFAULT NULL,
  `bg_color` varchar(50) DEFAULT '#1e293b',
  `text_color` varchar(50) DEFAULT '#ffffff',
  `accent_color` varchar(50) DEFAULT '#06b6d4',
  `position` enum('top','middle','bottom','sidebar') DEFAULT 'middle',
  `banner_type` enum('promotional','savings','sale','featured','custom') DEFAULT 'promotional',
  `is_active` tinyint(1) DEFAULT 1,
  `sort_order` int(11) DEFAULT 0,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `is_active` (`is_active`),
  KEY `sort_order` (`sort_order`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `banners`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `banners` WRITE;
/*!40000 ALTER TABLE `banners` DISABLE KEYS */;
/*!40000 ALTER TABLE `banners` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `brands`
--

DROP TABLE IF EXISTS `brands`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `brands` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `slug` varchar(100) NOT NULL,
  `image` varchar(500) DEFAULT NULL,
  `logo` varchar(500) DEFAULT NULL,
  `description` longtext DEFAULT NULL,
  `color` varchar(50) DEFAULT NULL,
  `website` varchar(255) DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT 1,
  `display_order` int(11) DEFAULT 0,
  `meta_title` varchar(160) DEFAULT NULL,
  `meta_description` varchar(160) DEFAULT NULL,
  `meta_keywords` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`),
  UNIQUE KEY `slug` (`slug`),
  KEY `slug_2` (`slug`),
  KEY `is_active` (`is_active`),
  KEY `display_order` (`display_order`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `brands`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `brands` WRITE;
/*!40000 ALTER TABLE `brands` DISABLE KEYS */;
INSERT INTO `brands` VALUES
(2,'Siemens','siemens','/uploads/brands/6a0f42c3abfff_1779385027.png','/uploads/brands/6a0f42c3abfff_1779385027.png','','',NULL,1,2,NULL,NULL,NULL,'2026-05-19 11:23:42','2026-05-21 17:37:10'),
(3,'Schneider Electric','schneider-electric','/uploads/brands/6a0f27ef901f4_1779378159.png','/uploads/brands/6a0f27ef901f4_1779378159.png','','',NULL,1,3,NULL,NULL,NULL,'2026-05-19 11:23:42','2026-05-21 15:42:41'),
(4,'Havells','havells','http://127.0.0.1:8000/uploads/brands/6a0d68e21ae4c_1779263714.png','http://127.0.0.1:8000/uploads/brands/6a0d68e21ae4c_1779263714.png','','',NULL,1,4,NULL,NULL,NULL,'2026-05-19 11:23:42','2026-05-20 07:55:16'),
(5,'Bajaj','bajaj','/uploads/brands/6a0f27e5818c6_1779378149.png','/uploads/brands/6a0f27e5818c6_1779378149.png','','',NULL,1,5,NULL,NULL,NULL,'2026-05-19 11:23:42','2026-05-21 15:42:31'),
(6,'test22','test22','/uploads/brands/6a0f43bc51c75_1779385276.jpg','/uploads/brands/6a0f43bc51c75_1779385276.jpg','erfsdsdfsdfsd','',NULL,1,0,NULL,NULL,NULL,'2026-05-21 17:41:20','2026-05-21 17:41:20'),
(7,'PM CONA','PM Cona','/uploads/brands/6a0f48297a19c_1779386409.png','/uploads/brands/6a0f48297a19c_1779386409.png','','',NULL,1,0,NULL,NULL,NULL,'2026-05-21 18:00:16','2026-05-22 18:55:44');
/*!40000 ALTER TABLE `brands` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `cart`
--

DROP TABLE IF EXISTS `cart`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `cart` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `user_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `quantity` int(11) DEFAULT 1,
  `variant_selections` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`variant_selections`)),
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_cart` (`user_id`,`product_id`),
  KEY `product_id` (`product_id`),
  KEY `user_id` (`user_id`),
  CONSTRAINT `cart_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `cart_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cart`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `cart` WRITE;
/*!40000 ALTER TABLE `cart` DISABLE KEYS */;
/*!40000 ALTER TABLE `cart` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `categories`
--

DROP TABLE IF EXISTS `categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `categories` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `slug` varchar(100) NOT NULL,
  `description` longtext DEFAULT NULL,
  `image_url` varchar(500) DEFAULT NULL,
  `color` varchar(50) DEFAULT NULL,
  `parent_id` int(11) DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT 1,
  `display_order` int(11) DEFAULT 0,
  `meta_title` varchar(160) DEFAULT NULL,
  `meta_description` varchar(160) DEFAULT NULL,
  `meta_keywords` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`),
  UNIQUE KEY `slug` (`slug`),
  KEY `slug_2` (`slug`),
  KEY `parent_id` (`parent_id`),
  KEY `is_active` (`is_active`),
  KEY `display_order` (`display_order`),
  CONSTRAINT `categories_ibfk_1` FOREIGN KEY (`parent_id`) REFERENCES `categories` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `categories`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `categories` WRITE;
/*!40000 ALTER TABLE `categories` DISABLE KEYS */;
INSERT INTO `categories` VALUES
(2,'Wires & Cables','wires-cables','Electrical cables and wires','/uploads/categories/6a10a3d097776_1779475408.png',NULL,NULL,1,2,NULL,NULL,NULL,'2026-05-19 11:23:42','2026-05-22 18:43:42'),
(3,'Switches','switches','Electrical switches and outlets','/uploads/categories/6a10a4b0a893c_1779475632.png',NULL,NULL,1,3,NULL,NULL,NULL,'2026-05-19 11:23:42','2026-05-22 18:47:19'),
(4,'Extensions & Powerstrips','extension-powerstrip','Extension Cords & Powerstrips','/uploads/categories/6a10a58dbc641_1779475853.png',NULL,NULL,1,4,NULL,NULL,NULL,'2026-05-19 11:23:42','2026-05-22 18:51:01'),
(7,'Lightings','lightings','','/uploads/categories/6a0f47e33b94e_1779386339.png',NULL,NULL,1,0,NULL,NULL,NULL,'2026-05-21 17:59:03','2026-05-21 17:59:03'),
(8,'Sockets','Sockets-16Amps/6Amps','Power Sockets 16Amps/6Amps',NULL,NULL,NULL,1,0,NULL,NULL,NULL,'2026-05-22 18:52:10','2026-05-22 18:52:10'),
(9,'Modular Plates','modular-plates','Modular Plates For Switches & Sockets',NULL,NULL,NULL,1,0,NULL,NULL,NULL,'2026-05-22 18:53:25','2026-05-22 18:53:25'),
(10,'Accessories ','accessories','Motor Starter, Foot Lamp, Tv Socket, Usb Charger etc',NULL,NULL,NULL,1,0,NULL,NULL,NULL,'2026-05-28 18:29:01','2026-05-28 18:29:01'),
(11,'Fan Regulators','fan-regulators','Dimmers & Regulators For Fans',NULL,NULL,NULL,1,0,NULL,NULL,NULL,'2026-05-28 19:34:15','2026-05-28 19:34:15'),
(12,'test-led-1','test-led-1','this is test',NULL,NULL,7,1,0,NULL,NULL,NULL,'2026-06-13 05:37:42','2026-06-13 05:37:42');
/*!40000 ALTER TABLE `categories` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `coupons`
--

DROP TABLE IF EXISTS `coupons`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `coupons` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `code` varchar(50) NOT NULL,
  `discount_type` enum('percentage','fixed') DEFAULT 'percentage',
  `discount_value` decimal(10,2) NOT NULL,
  `max_use` int(11) DEFAULT 0,
  `current_use` int(11) DEFAULT 0,
  `min_order_amount` decimal(10,2) DEFAULT 0.00,
  `max_discount_value` decimal(10,2) DEFAULT NULL,
  `valid_from` datetime DEFAULT NULL,
  `valid_until` datetime DEFAULT NULL,
  `applicable_categories` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`applicable_categories`)),
  `applicable_products` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`applicable_products`)),
  `exclude_products` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`exclude_products`)),
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `code` (`code`),
  KEY `code_2` (`code`),
  KEY `is_active` (`is_active`),
  KEY `valid_from` (`valid_from`),
  KEY `valid_until` (`valid_until`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `coupons`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `coupons` WRITE;
/*!40000 ALTER TABLE `coupons` DISABLE KEYS */;
INSERT INTO `coupons` VALUES
(1,'WELCOME20','percentage',20.00,100,0,500.00,NULL,NULL,'2025-12-31 23:59:59',NULL,NULL,NULL,1,'2026-05-19 11:23:42','2026-05-19 11:23:42'),
(2,'SAVE50','fixed',50.00,50,0,1000.00,NULL,NULL,'2025-12-31 23:59:59',NULL,NULL,NULL,1,'2026-05-19 11:23:42','2026-05-19 11:23:42'),
(3,'SUMMER30','percentage',30.00,200,0,0.00,NULL,NULL,'2025-12-31 23:59:59',NULL,NULL,NULL,1,'2026-05-19 11:23:42','2026-05-19 11:23:42');
/*!40000 ALTER TABLE `coupons` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `email_templates`
--

DROP TABLE IF EXISTS `email_templates`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `email_templates` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `template_name` varchar(100) NOT NULL,
  `subject` varchar(255) NOT NULL,
  `body` longtext DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `template_name` (`template_name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `email_templates`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `email_templates` WRITE;
/*!40000 ALTER TABLE `email_templates` DISABLE KEYS */;
/*!40000 ALTER TABLE `email_templates` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `orders`
--

DROP TABLE IF EXISTS `orders`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `orders` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `order_number` varchar(50) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `customer_name` varchar(255) NOT NULL,
  `customer_email` varchar(191) NOT NULL,
  `customer_phone` varchar(20) DEFAULT NULL,
  `shipping_address` text DEFAULT NULL,
  `shipping_city` varchar(100) DEFAULT NULL,
  `shipping_state` varchar(100) DEFAULT NULL,
  `shipping_pincode` varchar(10) DEFAULT NULL,
  `shipping_country` varchar(100) DEFAULT 'India',
  `billing_address` text DEFAULT NULL,
  `billing_city` varchar(100) DEFAULT NULL,
  `billing_state` varchar(100) DEFAULT NULL,
  `billing_pincode` varchar(10) DEFAULT NULL,
  `billing_country` varchar(100) DEFAULT 'India',
  `order_items` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`order_items`)),
  `subtotal` decimal(12,2) DEFAULT NULL,
  `tax_amount` decimal(10,2) DEFAULT 0.00,
  `shipping_cost` decimal(10,2) DEFAULT 0.00,
  `discount_amount` decimal(10,2) DEFAULT 0.00,
  `coupon_code` varchar(50) DEFAULT NULL,
  `total_amount` decimal(12,2) NOT NULL,
  `payment_method` varchar(100) DEFAULT NULL,
  `payment_status` enum('pending','completed','failed','refunded') DEFAULT 'pending',
  `status` enum('pending','processing','shipped','delivered','cancelled','returned') DEFAULT 'pending',
  `tracking_number` varchar(100) DEFAULT NULL,
  `shipping_provider` varchar(100) DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `order_number` (`order_number`),
  KEY `order_number_2` (`order_number`),
  KEY `customer_email` (`customer_email`),
  KEY `status` (`status`),
  KEY `payment_status` (`payment_status`),
  KEY `created_at` (`created_at`),
  KEY `idx_order_user` (`user_id`),
  KEY `idx_order_status` (`status`),
  CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `orders`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `orders` WRITE;
/*!40000 ALTER TABLE `orders` DISABLE KEYS */;
/*!40000 ALTER TABLE `orders` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `pages`
--

DROP TABLE IF EXISTS `pages`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `pages` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `page_type` varchar(50) NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `content` longtext DEFAULT NULL,
  `meta_title` varchar(160) DEFAULT NULL,
  `meta_description` varchar(160) DEFAULT NULL,
  `meta_keywords` varchar(255) DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `page_type` (`page_type`),
  KEY `page_type_2` (`page_type`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `pages`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `pages` WRITE;
/*!40000 ALTER TABLE `pages` DISABLE KEYS */;
INSERT INTO `pages` VALUES
(1,'about','About ElectriFit','<h1>About ElectriFit</h1><p>We are a leading provider of high-quality electrical products...</p>',NULL,NULL,NULL,1,'2026-05-19 11:23:42','2026-05-19 11:23:42'),
(2,'privacy','Privacy Policy','<h1>Privacy Policy</h1><p>Your privacy is important to us...</p>',NULL,NULL,NULL,1,'2026-05-19 11:23:42','2026-05-19 11:23:42'),
(3,'terms','Terms and Conditions','<h1>Terms and Conditions</h1><p>Please read these terms carefully...</p>',NULL,NULL,NULL,1,'2026-05-19 11:23:42','2026-05-19 11:23:42'),
(4,'faq','Frequently Asked Questions','<h1>FAQ</h1><p>Find answers to common questions...</p>',NULL,NULL,NULL,1,'2026-05-19 11:23:42','2026-05-19 11:23:42');
/*!40000 ALTER TABLE `pages` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `payments`
--

DROP TABLE IF EXISTS `payments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `payments` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `order_id` int(11) NOT NULL,
  `amount` decimal(12,2) NOT NULL,
  `payment_method` varchar(100) NOT NULL,
  `payment_gateway` varchar(100) DEFAULT NULL,
  `transaction_id` varchar(100) DEFAULT NULL,
  `status` enum('pending','completed','failed','refunded') DEFAULT 'pending',
  `payment_details` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`payment_details`)),
  `error_message` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `transaction_id` (`transaction_id`),
  KEY `order_id` (`order_id`),
  KEY `transaction_id_2` (`transaction_id`),
  KEY `status` (`status`),
  CONSTRAINT `payments_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `payments`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `payments` WRITE;
/*!40000 ALTER TABLE `payments` DISABLE KEYS */;
/*!40000 ALTER TABLE `payments` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `product_images`
--

DROP TABLE IF EXISTS `product_images`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `product_images` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `product_id` int(11) NOT NULL,
  `image_url` varchar(500) NOT NULL,
  `is_primary` tinyint(1) DEFAULT 0,
  `alt_text` varchar(255) DEFAULT NULL,
  `display_order` int(11) DEFAULT 0,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `product_id` (`product_id`),
  KEY `is_primary` (`is_primary`),
  CONSTRAINT `product_images_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=283 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `product_images`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `product_images` WRITE;
/*!40000 ALTER TABLE `product_images` DISABLE KEYS */;
INSERT INTO `product_images` VALUES
(52,10,'/uploads/products/product_6a10a8db5f4737.16403360.png',1,NULL,0,'2026-05-25 09:53:25'),
(53,10,'/uploads/products/product_6a141ad8a9f1d5.28485943.png',0,NULL,1,'2026-05-25 09:53:25'),
(54,10,'/uploads/products/product_6a141ae31ec470.99699934.png',0,NULL,2,'2026-05-25 09:53:25'),
(55,10,'/uploads/products/product_6a141aecf1c9b0.42435847.png',0,NULL,3,'2026-05-25 09:53:25'),
(136,31,'/uploads/products/product_6a186dc2a316d2.17563889.png',1,NULL,0,'2026-05-28 16:38:26'),
(137,31,'/uploads/products/product_6a186de3f358d7.16706540.png',0,NULL,1,'2026-05-28 16:38:26'),
(138,31,'/uploads/products/product_6a186e53729349.77225092.png',0,NULL,2,'2026-05-28 16:38:26'),
(139,30,'/uploads/products/product_6a14b38999a3b6.42028723.png',1,NULL,0,'2026-05-28 16:52:31'),
(140,30,'/uploads/products/product_6a14b39b707758.66185332.png',0,NULL,1,'2026-05-28 16:52:31'),
(141,30,'/uploads/products/product_6a14b3aae98d17.37674881.png',0,NULL,2,'2026-05-28 16:52:31'),
(142,29,'/uploads/products/product_6a14b1f9a6c2a2.32336294.png',1,NULL,0,'2026-05-28 16:54:32'),
(143,29,'/uploads/products/product_6a14b2108e4c76.53046373.png',0,NULL,1,'2026-05-28 16:54:32'),
(144,29,'/uploads/products/product_6a14b22134f021.71249568.png',0,NULL,2,'2026-05-28 16:54:32'),
(145,29,'/uploads/products/product_6a14b22ee24840.37222709.png',0,NULL,3,'2026-05-28 16:54:32'),
(146,28,'/uploads/products/product_6a14b0240ad304.47287366.png',1,NULL,0,'2026-05-28 16:56:05'),
(147,28,'/uploads/products/product_6a14b037954636.35808605.png',0,NULL,1,'2026-05-28 16:56:05'),
(148,27,'/uploads/products/product_6a14aeb720d019.28766253.png',1,NULL,0,'2026-05-28 16:57:51'),
(149,27,'/uploads/products/product_6a14aedbcb86e6.19115259.png',0,NULL,1,'2026-05-28 16:57:51'),
(150,26,'/uploads/products/product_6a14aca4365da1.01203010.png',1,NULL,0,'2026-05-28 16:59:33'),
(151,26,'/uploads/products/product_6a14acbdc47215.67836785.png',0,NULL,1,'2026-05-28 16:59:33'),
(152,26,'/uploads/products/product_6a14accb179247.23693740.png',0,NULL,2,'2026-05-28 16:59:33'),
(153,26,'/uploads/products/product_6a14acd6e543d9.18038283.png',0,NULL,3,'2026-05-28 16:59:33'),
(154,24,'/uploads/products/product_6a14ab1c3051f3.61982902.png',1,NULL,0,'2026-05-28 17:01:21'),
(155,24,'/uploads/products/product_6a14ab2b372333.26672775.png',0,NULL,1,'2026-05-28 17:01:21'),
(156,24,'/uploads/products/product_6a14ab34569789.29895174.png',0,NULL,2,'2026-05-28 17:01:21'),
(157,23,'/uploads/products/product_6a149c7de323a9.97649172.png',1,NULL,0,'2026-05-28 17:03:14'),
(158,23,'/uploads/products/product_6a149ca45f7b03.31100073.png',0,NULL,1,'2026-05-28 17:03:14'),
(159,23,'/uploads/products/product_6a149cb3447832.12243897.png',0,NULL,2,'2026-05-28 17:03:14'),
(160,21,'/uploads/products/product_6a149a7f4661f6.08946299.png',1,NULL,0,'2026-05-28 17:05:06'),
(161,21,'/uploads/products/product_6a149aca231521.59100937.png',0,NULL,1,'2026-05-28 17:05:06'),
(162,21,'/uploads/products/product_6a149ad95c1172.44692124.png',0,NULL,2,'2026-05-28 17:05:06'),
(163,20,'/uploads/products/product_6a1466fa162028.73539992.png',1,NULL,0,'2026-05-28 17:06:38'),
(164,20,'/uploads/products/product_6a1467105ad4d3.91907104.png',0,NULL,1,'2026-05-28 17:06:38'),
(165,20,'/uploads/products/product_6a146727c760e1.33917605.png',0,NULL,2,'2026-05-28 17:06:38'),
(166,20,'/uploads/products/product_6a1467355907a2.29603097.png',0,NULL,3,'2026-05-28 17:06:38'),
(167,19,'/uploads/products/product_6a146535291578.84793907.png',1,NULL,0,'2026-05-28 17:08:41'),
(168,19,'/uploads/products/product_6a14654d354da4.84914081.png',0,NULL,1,'2026-05-28 17:08:41'),
(169,19,'/uploads/products/product_6a14655b17b640.10234055.png',0,NULL,2,'2026-05-28 17:08:41'),
(170,19,'/uploads/products/product_6a14656f73f012.74132600.png',0,NULL,3,'2026-05-28 17:08:41'),
(171,18,'/uploads/products/product_6a1461ca5ed0d9.45830018.png',1,NULL,0,'2026-05-28 17:10:05'),
(172,18,'/uploads/products/product_6a146385a02a93.73390931.png',0,NULL,1,'2026-05-28 17:10:05'),
(173,18,'/uploads/products/product_6a1463902295a1.96888332.png',0,NULL,2,'2026-05-28 17:10:05'),
(174,18,'/uploads/products/product_6a1463a15e4448.12704531.png',0,NULL,3,'2026-05-28 17:10:05'),
(175,17,'/uploads/products/product_6a145ffcef5512.97947212.png',1,NULL,0,'2026-05-28 17:11:47'),
(176,17,'/uploads/products/product_6a14601b93f992.52205628.png',0,NULL,1,'2026-05-28 17:11:47'),
(177,17,'/uploads/products/product_6a14602236fa03.19027102.png',0,NULL,2,'2026-05-28 17:11:47'),
(178,16,'/uploads/products/product_6a145dcf829134.60057093.png',1,NULL,0,'2026-05-28 17:13:29'),
(179,16,'/uploads/products/product_6a145defedfa01.96024810.png',0,NULL,1,'2026-05-28 17:13:29'),
(180,16,'/uploads/products/product_6a145dfa26ea29.47457168.png',0,NULL,2,'2026-05-28 17:13:29'),
(181,16,'/uploads/products/product_6a145e111d4977.38321854.png',0,NULL,3,'2026-05-28 17:13:29'),
(182,15,'/uploads/products/product_6a144fd8e8b6c4.64922187.png',1,NULL,0,'2026-05-28 17:15:47'),
(183,15,'/uploads/products/product_6a145a557436c5.58313121.png',0,NULL,1,'2026-05-28 17:15:47'),
(184,15,'/uploads/products/product_6a145a5c33d919.22646061.png',0,NULL,2,'2026-05-28 17:15:47'),
(185,14,'/uploads/products/product_6a144708ee4515.47645018.png',1,NULL,0,'2026-05-28 17:17:26'),
(186,14,'/uploads/products/product_6a144768038630.01209569.png',0,NULL,1,'2026-05-28 17:17:26'),
(187,14,'/uploads/products/product_6a144770f12f19.41814668.png',0,NULL,2,'2026-05-28 17:17:26'),
(188,13,'/uploads/products/product_6a143c3dba65e3.51556694.png',1,NULL,0,'2026-05-28 17:18:50'),
(189,13,'/uploads/products/product_6a143e253ec642.60322322.png',0,NULL,1,'2026-05-28 17:18:50'),
(190,13,'/uploads/products/product_6a143e31288237.56538707.png',0,NULL,2,'2026-05-28 17:18:50'),
(191,12,'/uploads/products/product_6a1436f07af537.11772187.png',1,NULL,0,'2026-05-28 17:20:23'),
(192,12,'/uploads/products/product_6a143829701fc6.30998742.png',0,NULL,1,'2026-05-28 17:20:23'),
(193,12,'/uploads/products/product_6a1438476db3e2.11359344.png',0,NULL,2,'2026-05-28 17:20:23'),
(194,12,'/uploads/products/product_6a143866aa35e0.84558927.png',0,NULL,3,'2026-05-28 17:20:23'),
(195,11,'/uploads/products/product_6a142e65de7921.72051007.png',1,NULL,0,'2026-05-28 17:21:58'),
(196,11,'/uploads/products/product_6a142eeecc40d7.96171743.png',0,NULL,1,'2026-05-28 17:21:58'),
(197,11,'/uploads/products/product_6a142fa9106070.46131759.png',0,NULL,2,'2026-05-28 17:21:58'),
(198,32,'/uploads/products/product_6a187b0fd888f7.17536170.png',1,NULL,0,'2026-05-28 17:33:31'),
(199,32,'/uploads/products/product_6a187b562bd176.72749633.png',0,NULL,1,'2026-05-28 17:33:31'),
(200,33,'/uploads/products/product_6a187e362b51e9.67179945.png',1,NULL,0,'2026-05-28 17:44:47'),
(201,33,'/uploads/products/product_6a187e6ae39859.03046502.png',0,NULL,1,'2026-05-28 17:44:47'),
(202,33,'/uploads/products/product_6a187e7cc78c94.36652489.png',0,NULL,2,'2026-05-28 17:44:47'),
(203,33,'/uploads/products/product_6a187e89cff5b8.55568688.png',0,NULL,3,'2026-05-28 17:44:47'),
(204,34,'/uploads/products/product_6a188083c94f44.21404792.png',1,NULL,0,'2026-05-28 17:53:36'),
(205,34,'/uploads/products/product_6a1880b6ba37f9.17385732.png',0,NULL,1,'2026-05-28 17:53:36'),
(206,35,'/uploads/products/product_6a188549d1aa55.03834372.png',1,NULL,0,'2026-05-28 18:15:07'),
(207,35,'/uploads/products/product_6a18855c11bdf1.19411274.png',0,NULL,1,'2026-05-28 18:15:07'),
(208,35,'/uploads/products/product_6a18856d1e07f6.61534237.png',0,NULL,2,'2026-05-28 18:15:07'),
(209,35,'/uploads/products/product_6a18858b2dc173.84017429.png',0,NULL,3,'2026-05-28 18:15:07'),
(210,36,'/uploads/products/product_6a1887c8943258.18487592.png',1,NULL,0,'2026-05-28 18:25:42'),
(211,36,'/uploads/products/product_6a1887ddaba892.32752229.png',0,NULL,1,'2026-05-28 18:25:42'),
(212,36,'/uploads/products/product_6a1887fac435a6.99314388.png',0,NULL,2,'2026-05-28 18:25:42'),
(213,36,'/uploads/products/product_6a1888191cf553.89910891.png',0,NULL,3,'2026-05-28 18:25:42'),
(214,37,'/uploads/products/product_6a18900922d052.08913986.png',1,NULL,0,'2026-05-28 18:59:25'),
(215,37,'/uploads/products/product_6a18902f386eb4.50141791.png',0,NULL,1,'2026-05-28 18:59:25'),
(216,37,'/uploads/products/product_6a18903407e8d3.53385559.png',0,NULL,2,'2026-05-28 18:59:25'),
(217,37,'/uploads/products/product_6a189038769f58.33733949.png',0,NULL,3,'2026-05-28 18:59:25'),
(218,38,'/uploads/products/product_6a1891cac6bac3.97200832.png',1,NULL,0,'2026-05-28 19:07:03'),
(219,38,'/uploads/products/product_6a1891e3255d60.98390353.png',0,NULL,1,'2026-05-28 19:07:03'),
(220,38,'/uploads/products/product_6a1891ee3fb4a8.33423043.png',0,NULL,2,'2026-05-28 19:07:03'),
(221,39,'/uploads/products/product_6a1893a404c603.77235420.png',1,NULL,0,'2026-05-28 19:14:23'),
(222,39,'/blob:https:/electrifit.in/5d9dacd8-2a87-4bd9-b7ef-1a668305107a',0,NULL,1,'2026-05-28 19:14:23'),
(223,39,'/uploads/products/product_6a1893bf2308e7.90612325.png',0,NULL,2,'2026-05-28 19:14:23'),
(224,39,'/uploads/products/product_6a1893c9cbf2d7.77438652.png',0,NULL,3,'2026-05-28 19:14:23'),
(225,40,'/uploads/products/product_6a18954969fa29.47622232.png',1,NULL,0,'2026-05-28 19:22:03'),
(226,40,'/uploads/products/product_6a189566556fa9.20817377.png',0,NULL,1,'2026-05-28 19:22:03'),
(227,40,'/uploads/products/product_6a189576f25535.42501975.png',0,NULL,2,'2026-05-28 19:22:03'),
(228,40,'/uploads/products/product_6a18958888b732.52214885.png',0,NULL,3,'2026-05-28 19:22:03'),
(229,40,'/uploads/products/product_6a189593413571.00027394.png',0,NULL,4,'2026-05-28 19:22:03'),
(230,41,'/uploads/products/product_6a1897a5629376.06845467.png',1,NULL,0,'2026-05-28 19:31:11'),
(231,41,'/uploads/products/product_6a1897ba883a81.57294206.png',0,NULL,1,'2026-05-28 19:31:11'),
(232,41,'/uploads/products/product_6a1897d4b93b88.83153825.png',0,NULL,2,'2026-05-28 19:31:11'),
(233,42,'/uploads/products/product_6a1899e40fad93.39633379.png',1,NULL,0,'2026-05-28 19:50:18'),
(234,42,'/uploads/products/product_6a189baf941337.46899861.png',0,NULL,1,'2026-05-28 19:50:18'),
(235,43,'/uploads/products/product_6a189e79edbae6.43865515.png',1,NULL,0,'2026-05-28 20:00:56'),
(236,43,'/uploads/products/product_6a189e8a36a005.09084763.png',0,NULL,1,'2026-05-28 20:00:56'),
(237,43,'/uploads/products/product_6a189e979bf4e9.95990307.png',0,NULL,2,'2026-05-28 20:00:56'),
(238,44,'/uploads/products/product_6a18a04de317d1.21242932.png',1,NULL,0,'2026-05-28 20:10:44'),
(239,44,'/uploads/products/product_6a18a093835b82.92426351.png',0,NULL,1,'2026-05-28 20:10:44'),
(240,44,'/uploads/products/product_6a18a0ab4d6d73.77174818.png',0,NULL,2,'2026-05-28 20:10:44'),
(241,44,'/uploads/products/product_6a18a0c67af965.88458766.png',0,NULL,3,'2026-05-28 20:10:44'),
(242,46,'/uploads/products/product_6a18a7de87bbf3.38451333.png',1,NULL,0,'2026-05-28 20:45:42'),
(243,46,'/uploads/products/product_6a18a802608db6.56234405.png',0,NULL,1,'2026-05-28 20:45:42'),
(244,46,'/uploads/products/product_6a18a8158ef068.02499278.png',0,NULL,2,'2026-05-28 20:45:42'),
(245,47,'/uploads/products/product_6a18aaa1bbc616.89701356.png',1,NULL,0,'2026-05-28 20:56:34'),
(246,47,'/uploads/products/product_6a18ab39330c48.65648588.png',0,NULL,1,'2026-05-28 20:56:34'),
(247,47,'/uploads/products/product_6a18ab657eab63.94852430.png',0,NULL,2,'2026-05-28 20:56:34'),
(248,48,'/uploads/products/product_6a18acd86442a1.03602513.png',1,NULL,0,'2026-05-28 21:03:41'),
(249,48,'/uploads/products/product_6a18ad13c70d54.83606348.png',0,NULL,1,'2026-05-28 21:03:41'),
(250,48,'/uploads/products/product_6a18ad3be58676.45984012.png',0,NULL,2,'2026-05-28 21:03:41'),
(251,49,'/uploads/products/product_6a18af504777d5.43629289.png',1,NULL,0,'2026-05-28 21:13:18'),
(252,49,'/uploads/products/product_6a18af688868b6.05709974.png',0,NULL,1,'2026-05-28 21:13:18'),
(253,49,'/uploads/products/product_6a18af8baa4e43.08308397.png',0,NULL,2,'2026-05-28 21:13:18'),
(254,50,'/uploads/products/product_6a18b10e0bdf41.62286798.png',1,NULL,0,'2026-05-28 21:19:33'),
(255,50,'/uploads/products/product_6a18b11cee11c5.29178188.png',0,NULL,1,'2026-05-28 21:19:33'),
(256,50,'/uploads/products/product_6a18b127245880.91996019.png',0,NULL,2,'2026-05-28 21:19:33'),
(257,51,'/uploads/products/product_6a18b23b4336e0.32243132.png',1,NULL,0,'2026-05-28 21:24:54'),
(258,51,'/uploads/products/product_6a18b24d17daf5.04821573.png',0,NULL,1,'2026-05-28 21:24:54'),
(259,51,'/uploads/products/product_6a18b25b182b65.76639212.png',0,NULL,2,'2026-05-28 21:24:54'),
(260,52,'/uploads/products/product_6a18b38fa74940.49243683.png',1,NULL,0,'2026-05-28 21:32:22'),
(261,52,'/uploads/products/product_6a18b3a33fbe66.80278625.png',0,NULL,1,'2026-05-28 21:32:22'),
(262,52,'/uploads/products/product_6a18b3b7f30be3.60482880.png',0,NULL,2,'2026-05-28 21:32:22'),
(263,53,'/uploads/products/product_6a18b5698fe783.79797552.png',1,NULL,0,'2026-05-28 21:40:56'),
(264,53,'/uploads/products/product_6a18b599485383.04474426.png',0,NULL,1,'2026-05-28 21:40:56'),
(265,53,'/uploads/products/product_6a18b5b516a6c2.91201104.png',0,NULL,2,'2026-05-28 21:40:56'),
(266,54,'/uploads/products/product_6a18b75f7dda27.46281543.png',1,NULL,0,'2026-05-28 21:46:54'),
(267,54,'/uploads/products/product_6a18b76fc76478.18148596.png',0,NULL,1,'2026-05-28 21:46:54'),
(268,54,'/uploads/products/product_6a18b786006990.09860775.png',0,NULL,2,'2026-05-28 21:46:54'),
(269,55,'/uploads/products/product_6a1a12144f85e5.70732260.png',1,NULL,0,'2026-05-29 22:29:11'),
(270,55,'/uploads/products/product_6a1a12d4e682a8.45604357.png',0,NULL,1,'2026-05-29 22:29:11'),
(271,56,'/uploads/products/product_6a1a1523d31b38.64982138.png',1,NULL,0,'2026-05-29 22:40:29'),
(272,56,'/uploads/products/product_6a1a154ae4fcc2.51454532.png',0,NULL,1,'2026-05-29 22:40:29'),
(273,56,'/uploads/products/product_6a1a1552b197c8.92041322.png',0,NULL,2,'2026-05-29 22:40:29'),
(274,57,'/uploads/products/product_6a1a172aea8e11.76439625.png',1,NULL,0,'2026-05-29 22:48:04'),
(275,57,'/uploads/products/product_6a1a173732c1f6.66829722.png',0,NULL,1,'2026-05-29 22:48:04'),
(276,57,'/uploads/products/product_6a1a1760b2a4a4.03812923.png',0,NULL,2,'2026-05-29 22:48:04'),
(277,58,'/uploads/products/product_6a1a1a731b9148.10618750.png',1,NULL,0,'2026-05-29 23:01:08'),
(278,59,'/uploads/products/product_6a1a1d299da9e4.07174053.png',1,NULL,0,'2026-05-29 23:12:23'),
(281,60,'/uploads/products/product_6a2ceda4799f52.70561425.png',1,NULL,0,'2026-06-13 15:56:51'),
(282,60,'/uploads/products/product_6a2cedbedd4cd8.60861426.jpg',0,NULL,1,'2026-06-13 15:56:51');
/*!40000 ALTER TABLE `product_images` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `product_relations`
--

DROP TABLE IF EXISTS `product_relations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `product_relations` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `product_id` int(11) NOT NULL,
  `related_product_id` int(11) NOT NULL,
  `relation_type` enum('related','upsell','crosssell') DEFAULT 'related',
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_relation` (`product_id`,`related_product_id`),
  KEY `related_product_id` (`related_product_id`),
  KEY `product_id` (`product_id`),
  KEY `relation_type` (`relation_type`),
  CONSTRAINT `product_relations_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE,
  CONSTRAINT `product_relations_ibfk_2` FOREIGN KEY (`related_product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `product_relations`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `product_relations` WRITE;
/*!40000 ALTER TABLE `product_relations` DISABLE KEYS */;
/*!40000 ALTER TABLE `product_relations` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `product_variants`
--

DROP TABLE IF EXISTS `product_variants`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `product_variants` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `product_id` int(11) NOT NULL,
  `variant_type` varchar(100) NOT NULL,
  `variant_value` varchar(255) NOT NULL,
  `variant_sku` varchar(100) DEFAULT NULL,
  `variant_price` decimal(10,2) DEFAULT NULL,
  `variant_stock` int(11) DEFAULT 0,
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `product_id` (`product_id`),
  KEY `variant_type` (`variant_type`),
  CONSTRAINT `product_variants_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `product_variants`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `product_variants` WRITE;
/*!40000 ALTER TABLE `product_variants` DISABLE KEYS */;
/*!40000 ALTER TABLE `product_variants` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `products`
--

DROP TABLE IF EXISTS `products`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `products` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `sku` varchar(100) NOT NULL,
  `slug` varchar(100) DEFAULT NULL,
  `category_id` int(11) NOT NULL,
  `subcategory_id` int(11) DEFAULT NULL,
  `brand_id` int(11) DEFAULT NULL,
  `price` decimal(10,2) NOT NULL,
  `old_price` decimal(10,2) DEFAULT NULL,
  `compare_price` decimal(10,2) DEFAULT NULL,
  `cost` decimal(10,2) DEFAULT NULL,
  `discount_percentage` decimal(5,2) DEFAULT 0.00,
  `stock` int(11) DEFAULT 0,
  `description` longtext DEFAULT NULL,
  `short_description` text DEFAULT NULL,
  `seo_url` varchar(100) DEFAULT NULL,
  `meta_title` varchar(160) DEFAULT NULL,
  `meta_description` varchar(160) DEFAULT NULL,
  `meta_keywords` varchar(255) DEFAULT NULL,
  `operation_mode` varchar(255) DEFAULT NULL,
  `rating` decimal(3,2) DEFAULT 0.00,
  `current_rating` int(11) DEFAULT NULL,
  `operating_voltage` varchar(100) DEFAULT NULL,
  `connector_type` varchar(100) DEFAULT NULL,
  `power` varchar(100) DEFAULT NULL,
  `material` varchar(100) DEFAULT NULL,
  `weight` varchar(100) DEFAULT NULL,
  `dimensions` varchar(100) DEFAULT NULL,
  `is_featured` tinyint(1) DEFAULT 0,
  `is_bestseller` tinyint(1) DEFAULT 0,
  `is_trending` tinyint(1) DEFAULT 0,
  `is_active` tinyint(1) DEFAULT 1,
  `home_sections` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`home_sections`)),
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `variants` longtext DEFAULT NULL,
  `variations` longtext DEFAULT NULL,
  `brand_name` varchar(255) DEFAULT NULL,
  `brand_logo` varchar(500) DEFAULT NULL,
  `review_count` int(11) DEFAULT 0,
  `related_products` text DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `sku` (`sku`),
  UNIQUE KEY `slug` (`slug`),
  KEY `subcategory_id` (`subcategory_id`),
  KEY `sku_2` (`sku`),
  KEY `slug_2` (`slug`),
  KEY `category_id` (`category_id`),
  KEY `brand_id` (`brand_id`),
  KEY `is_featured` (`is_featured`),
  KEY `is_bestseller` (`is_bestseller`),
  KEY `is_trending` (`is_trending`),
  KEY `is_active` (`is_active`),
  KEY `idx_product_category` (`category_id`),
  KEY `idx_product_brand` (`brand_id`),
  CONSTRAINT `products_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE CASCADE,
  CONSTRAINT `products_ibfk_2` FOREIGN KEY (`subcategory_id`) REFERENCES `subcategories` (`id`) ON DELETE SET NULL,
  CONSTRAINT `products_ibfk_3` FOREIGN KEY (`brand_id`) REFERENCES `brands` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=61 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `products`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `products` WRITE;
/*!40000 ALTER TABLE `products` DISABLE KEYS */;
INSERT INTO `products` VALUES
(10,'PM Cona Status 1 Way Switch 6Amps 9251','9251','pm-cona-status-1-way-switch-6amps-9251',3,NULL,7,22.00,NULL,55.00,NULL,0.00,200000,'* Power: 1 way Switch 6A/240V is with sufficient space for wiring and is easy to install.\n* Material: FR grade Polycarbonate, Finish: Glossy, Color: White\n* Soft Touch technology for smooth and soundless operations. Simple yet strong locking of top bottom with unique design.\n* Latest Technology with sleek design. More Steady and robust Structure. Longer Serving Life. Lower Power Consumption.\n\n',NULL,NULL,'PM Cona Status 1 Way Switch 6Amps','PM Cona Switch 6A High Quality','status 1 way switch 6amp, pm cona switch, 6amp switch, 9251, pm cona status 1 way switch 6amps 9251, 6amp switch, modular switch 6amps, 1 way switch 6amps','ON-OFF',0.00,6,'230 volts','Push In','','Polycarbonate','10Gms','',0,0,0,1,'[\"lightning_deals\"]','2026-05-22 19:05:48','2026-05-25 09:53:25','[]','[]','PM CONA','',0,'[]'),
(11,'PM Cona Status 1 Way Switch 16Amp 9386','9386','pm-cona-status-1-way-switch-6amp-9386',3,NULL,7,75.00,NULL,135.00,NULL,0.00,20000000,'*Power: 1 way Switch 16A/240V is with sufficient space for wiring and is easy to install.\n*Material: FR grade Polycarbonate, Finish: Glossy, Color: White\n*Soft Touch technology for smooth and soundless operations. Simple yet strong locking of top bottom with unique design.\n*Latest Technology with sleek design. More Steady and robust Structure. Longer Serving Life. Lower Power Consumption.\n',NULL,NULL,'PM Cona Status 1 way 16amp switch 9386','modular 16amps switch','pm cona status 16a switch, pm cona status 1 way switch 16amp, status 1 way switch 16amp, 9386, pm cona switch, 16amp switch, 16a switch','ON-OFF',0.00,16,'230 Volts','Push In','','Polycarbonate','10gms','',0,0,0,1,'[\"lightning_deals\",\"featured_products\"]','2026-05-25 11:14:04','2026-05-28 17:21:58','[]','[]','PM CONA','',0,'[10,10,\"31\",\"23\",\"24\",\"17\",\"16\",\"14\",\"13\",\"12\",\"11\",\"10\"]'),
(12,'PM Cona Status 2 way 6Amp Switch 9256','9256','pm-cona-status-2-way-amp-switch-9256',3,NULL,7,64.00,NULL,115.00,NULL,0.00,20000,'* Power: 2 way Switch 6A/240V is with sufficient space for wiring and is easy to install. * Material: FR grade Polycarbonate, Finish: Glossy, Color: White * Soft Touch technology for smooth and soundless operations. Simple yet strong locking of top bottom with unique design. * Latest Technology with sleek design. More Steady and robust Structure. Longer Serving Life. Lower Power Consumption.',NULL,NULL,'PM Cona Status 2 way Amp Switch 9256','2 way switch 6amp','pm cona status 2 way switch 6amp 9256, 9256, status 2 way switch, 2 way switch, cona 2 way switch, cona switch, status switch','ON-OFF',0.00,6,'230 Volts','Push In','','Polycarbonate','10Gms','',0,0,0,1,'[\"lightning_deals\",\"featured_products\"]','2026-05-25 11:44:07','2026-05-28 17:20:23','[]','[]','PM CONA','',0,'[10,11,11,10,\"23\",\"24\",\"16\",\"17\",\"14\",\"13\",\"12\",\"11\",\"10\"]'),
(13,'PM Cona Status 2 Way Switch 16A Switch 9391 ','9391','pm-cona-status-2-way-switch-16a-switch-9391-',3,NULL,7,108.00,NULL,195.00,NULL,0.00,200000,'*DUAL FUNCTIONALITY: Two-way modular switch allows control of electrical devices from two different locations, rated for 16 amperes current capacity\n\n*PACK CONTENTS: Set includes 1 white-coloured modular switches perfect for residential and commercial installations\n\n*VERSATILE APPLICATION: Suitable for controlling lights, fans, and other electrical appliances in homes, offices, shops, and various settings\n\n*DESIGN FEATURES: Contemporary flush-mount design with smooth operation mechanism and durable plastic construction\n\n*SPECIFICATIONS: Standard modular size compatible with common switch boxes, operates on Indian standard 230V AC power supply',NULL,NULL,'PM Cona Status 2 Way Switch 16A Switch 9391','high quality 16amp 2 way switch','pm cona status 2 way switch 16 amps 9391, status 2 way switch, pm cona 2 way switch, cona 2 way 16 amp switch, 9391, 2 way switch 16amp','2 Way ON-OFF',0.00,16,'230 Volts','Push In','','Polycarbonate','15Gms','',0,0,0,1,'[]','2026-05-25 12:27:12','2026-05-28 17:18:50','[]','[]','PM CONA','',0,'[10,12,11,\"31\",\"11\",\"12\",\"13\",\"16\",\"17\",\"24\",\"23\"]'),
(14,'PM Cona Status Bell Push 6A 9261','9261','pm-cona-status-bell-push-6a-9261',3,NULL,7,64.00,NULL,115.00,NULL,0.00,200000,'*Compact Design: This sleek, space-saving switch fits seamlessly into any modern decor scheme.\n*Versatile Functionality: Featuring a simple toggle mechanism, it allows for easy control of lights or other electrical devices.\n*Durable Construction: Crafted from high-quality materials, ensuring long-lasting performance and reliability.\n*Easy Installation: Straightforward setup process, suitable for both new construction and retrofit applications.\n*Customisable Options: Available in a range of stylish finishes to complement various interior aesthetics.',NULL,NULL,'PM Cona Status Bell Push 6A 9261','bell switch 6 amp, bell push 6 amp','pm cona status 6 amps bell push 9261, status bell push, cona bell switch, status bell switch, 9261','Bell Push',0.00,6,'230 Volts','Push In','','Polycarbonate','10Gms','',0,0,0,1,'[]','2026-05-25 13:08:19','2026-05-28 17:17:26','[]','[]','PM CONA','',0,'[10,11,12,13,\"31\",\"29\",\"27\",\"28\",\"26\",\"24\",\"23\",\"20\",\"19\",\"18\",\"17\",\"16\",\"13\",\"12\",\"11\",\"10\"]'),
(15,'PM Cona Axis 6 Modular Plate White','10706','pm-cona-axis-2-modular-plate',9,NULL,7,124.00,NULL,225.00,NULL,0.00,200000000,'Sleek Design: Featuring a minimalist white frame with a clean, modern aesthetic that complements any decor style.\nVersatile: The 6M plate can be used as a mounting base for various electrical devices and switches.\nEasy Installation: With its simple design, this plate can be easily installed in any standard electrical box.\nDurable Construction: Crafted from high-quality materials to ensure long-lasting performance and reliability.\nDimensions: Designed to fit standard electrical boxes, ensuring a seamless and secure fit.',NULL,NULL,'PM Cona Axis 6 Modular Plate 10706','Modular Plates High Quality','PM Cona axis 6 modular plate white, cona 6 modular plate, 10706, axis 6 modular plate, 6 modular plate,','',0.00,0,'','Screw Type, Push In','','Polycarbonate','20Gms','',0,0,0,1,'[\"lightning_deals\",\"featured_products\"]','2026-05-25 13:30:44','2026-05-28 17:15:47','[]','[]','PM CONA','',0,'[11,12,13,15,14,13,12,14,13,12,11,10,\"31\",\"27\",\"21\",\"20\",\"19\",\"18\",\"17\",\"16\",\"15\",\"13\",\"12\",\"11\",\"10\"]'),
(16,'PM Cona Axis 2 Modular Plate White 10702','10702','pm-cona-axis-2-modular-plate-white-10702',9,NULL,7,64.00,NULL,115.00,NULL,0.00,20000000,'Sleek Design: Featuring a minimalist white frame with a clean, modern aesthetic that complements any decor style.\nVersatile: The 2M plate can be used as a mounting base for various electrical devices and switches.\nEasy Installation: With its simple design, this plate can be easily installed in any standard electrical box.\nDurable Construction: Crafted from high-quality materials to ensure long-lasting performance and reliability.\nDimensions: Designed to fit standard electrical boxes, ensuring a seamless and secure fit.',NULL,NULL,'PM Cona Axis 2 Modular Plate White 10702','High Quality Modular Plates','10702, axis 2 modular plate 10702, pm cona 2 modular plate, 10702, 2 modular plate, axis 2m plate, cona 2 modular plate','2Modular',0.00,0,'','Screw/ Push In','','Polycarbonate','10','',0,0,0,1,'[\"featured_products\",\"lightning_deals\"]','2026-05-25 14:37:33','2026-05-28 17:13:29','[]','[]','PM CONA','',0,'[15,14,13,12,11,10,\"31\",\"23\",\"21\",\"20\",\"19\",\"18\",\"17\",\"16\",\"15\",\"14\",\"13\",\"12\",\"11\",\"10\"]'),
(17,'PM Cona Axis 3 Modular Plate White 10703','10703','pm-cona-axis-3-modular-plate-white-10703',9,NULL,7,86.00,NULL,155.00,NULL,0.00,20000000,'Sleek Design: Featuring a minimalist white frame with a clean, modern aesthetic that complements any decor style.\nVersatile: The 3M plate can be used as a mounting base for various electrical devices and switches.\nEasy Installation: With its simple design, this plate can be easily installed in any standard electrical box.\nDurable Construction: Crafted from high-quality materials to ensure long-lasting performance and reliability.\nDimensions: Designed to fit standard electrical boxes, ensuring a seamless and secure fit.',NULL,NULL,'PM Cona Axis 3 Modular Plate White 10703','3 modular plate high quality','axis 3 modular plate 10703, pm cona 3 modular plate 10703, 10703, 3 modular plate, axis 3m plate, cona 3 modular plate','3 Modular',0.00,0,'','Screw/Push In','','Polycarbonate','15Gms','',0,0,0,1,'[\"lightning_deals\"]','2026-05-25 14:46:28','2026-05-28 17:11:47','[]','[]','PM CONA','',0,'[16,13,14,12,10,11,15,\"31\",\"24\",\"21\",\"20\",\"19\",\"18\",\"15\",\"16\",\"17\",\"14\",\"12\",\"13\",\"11\",\"10\"]'),
(18,'PM Cona Axis 4 Modular Plate White 10704','10704','pm-cona-axis-4-modular-plate-white-10704',9,NULL,7,91.00,NULL,165.00,NULL,0.00,20000000,'Sleek Design: Featuring a minimalist white frame with a clean, modern aesthetic that complements any decor style.\nVersatile: The 4M plate can be used as a mounting base for various electrical devices and switches.\nEasy Installation: With its simple design, this plate can be easily installed in any standard electrical box.\nDurable Construction: Crafted from high-quality materials to ensure long-lasting performance and reliability.\nDimensions: Designed to fit standard electrical boxes, ensuring a seamless and secure fit.',NULL,NULL,'PM Cona Axis 4 Modular Plate White 10704','high quality 4 modular plate','PM Cona Axis 4 Modular Plate White 10704','4 Modular',0.00,0,'','Screw/Push In','','Polycarbonate','20Gms','',0,0,0,1,'[\"lightning_deals\",\"featured_products\"]','2026-05-25 15:00:44','2026-05-28 17:10:05','[]','[]','PM CONA','',0,'[15,16,17,10,11,12,13,\"31\",\"26\",\"21\",\"20\",\"19\",\"18\",\"17\",\"16\",\"15\",\"14\",\"13\",\"11\",\"12\",\"10\"]'),
(19,'PM Cona Axis 8Hr Modular Plate White 10708','10708','pm-cona-axis-8hr-modular-plate-white-10708',9,NULL,7,168.00,NULL,305.00,NULL,0.00,20000000,'Sleek Design: Featuring a minimalist white frame with a clean, modern aesthetic that complements any decor style.\nVersatile: The 8M plate can be used as a mounting base for various electrical devices and switches.\nEasy Installation: With its simple design, this plate can be easily installed in any standard electrical box.\nDurable Construction: Crafted from high-quality materials to ensure long-lasting performance and reliability.\nDimensions: Designed to fit standard electrical boxes, ensuring a seamless and secure fit.',NULL,NULL,'PM Cona Axis 8Hr Modular Plate White 10708','high quality 8 modular plate','axis 8 modular plate 10708, pm cona 8 modular plate 10708, 10708, 8 modular plate, axis 8m plate, cona 8 modular plate, pm cona axis plate','8Hr Modular Plate',0.00,0,'','Screw/Push In','','Polycarbonate','20Gms','',0,0,0,1,'[\"lightning_deals\",\"featured_products\"]','2026-05-25 15:07:52','2026-05-28 17:08:41','[]','[]','PM CONA','',0,'[18,17,16,15,13,12,10,11,\"31\",\"30\",\"29\",\"21\",\"20\",\"19\",\"18\",\"17\",\"16\",\"15\",\"13\",\"12\",\"11\",\"10\"]'),
(20,'PM Cona Axis 12 Modular Plate White 10712','10712','pm-cona-axis-12-modular-plate-white-10712',9,NULL,7,190.00,NULL,345.00,NULL,0.00,20000000,'Sleek Design: Featuring a minimalist white frame with a clean, modern aesthetic that complements any decor style.\nVersatile: The 12M plate can be used as a mounting base for various electrical devices and switches.\nEasy Installation: With its simple design, this plate can be easily installed in any standard electrical box.\nDurable Construction: Crafted from high-quality materials to ensure long-lasting performance and reliability.\nDimensions: Designed to fit standard electrical boxes, ensuring a seamless and secure fit.',NULL,NULL,'PM Cona Axis 12 Modular Plate White 10712','high quality modular plates','PM Cona Axis 12 Modular Plate White 10712','12 Modular Plate',0.00,0,'','Screw/Plug In','','Polycarbonate','20Gms','',0,0,0,1,'[]','2026-05-25 15:16:12','2026-05-28 17:06:38','[]','[]','PM CONA','',0,'[19,18,17,16,13,15,14,17,18,19,16,15,14,13,12,10,11,\"31\",\"29\",\"28\",\"21\",\"20\",\"19\",\"18\",\"17\",\"16\",\"15\",\"10\",\"11\",\"12\",\"13\"]'),
(21,'PM Cona Axis 18 Modular Plate White 10718','10718','pm-cona-axis-18-modular-plate-white-10718',9,NULL,7,262.00,NULL,475.00,NULL,0.00,20000000,'Sleek Design: Featuring a minimalist white frame with a clean, modern aesthetic that complements any decor style.\nVersatile: The 18M plate can be used as a mounting base for various electrical devices and switches.\nEasy Installation: With its simple design, this plate can be easily installed in any standard electrical box.\nDurable Construction: Crafted from high-quality materials to ensure long-lasting performance and reliability.\nDimensions: Designed to fit standard electrical boxes, ensuring a seamless and secure fit.',NULL,NULL,'PM Cona Axis 18 Modular Plate White 10718','18 Modular Plate High Quality','axis 18 modular plate 10718, pm cona 18 modular plate 10718, 10718, 18 modular plate, axis 18 plate, cona 18 modular plate, pm cona axis plate','18 Modular',0.00,0,'','Screw/Push In','','Polycarbonate','50Gms','',0,0,0,1,'[\"lightning_deals\",\"featured_products\"]','2026-05-25 18:56:02','2026-05-28 17:05:06','[]','[]','PM CONA','',0,'[20,19,18,13,12,10,11,\"31\",\"30\",\"28\",\"20\",\"19\",\"18\",\"17\",\"16\",\"15\",\"13\",\"12\",\"11\",\"10\"]'),
(23,'PM Cona Axis 2 Modular Plate Atom Grey 10702','10702 Grey','pm-cona-axis-2-modular-plate-atom-grey-10702',9,NULL,7,64.00,NULL,115.00,NULL,0.00,2000000,'DESIGN FEATURES: Modern wall plate with sleek Atom Grey finish and chrome-plated frame, perfect for contemporary interiors\nLED INDICATOR: Integrated LED light for easy visibility in dark conditions, enhancing convenience and functionality\nPACKAGE CONTENTS:1 premium quality 2-module wall plates with mounting accessories included\nCOMPATIBILITY: Suitable for standard electrical box installations with universal mounting system\nDIMENSIONS: 2-module size plate designed for multiple switch or socket installations in residential or commercial spaces',NULL,NULL,'PM Cona Axis 2 Modular Plate Atom Grey 10702','2 modular plate atom grey','status axis plate, axis 2 modular plate grey 10702, pm cona 2 modular plate grey 10702, 10702, 2 modular plate grey, axis 2 plate grey, cona 2 modular plate grey, pm cona axis plate grey','2 Modular Grey ',0.00,0,'','Screw/Push In','','Polycarbonate','10Gms','',0,0,0,1,'[\"lightning_deals\",\"featured_products\"]','2026-05-25 19:06:51','2026-05-28 17:03:14','[]','[]','PM CONA','',0,'[13,12,11,10,\"31\",\"30\",\"29\",\"28\",\"27\",\"26\",\"24\",\"16\",\"14\",\"13\",\"12\",\"11\",\"10\"]'),
(24,'PM Cona Axis 3 Modular Plate Atom Grey 10703','10703 Grey','pm-cona-axis-3-modular-plate-atom-grey-10703',9,NULL,7,86.00,NULL,155.00,NULL,0.00,2000000,'DESIGN FEATURES: Modern wall plate with sleek Atom Grey finish and chrome-plated frame, perfect for contemporary interiors\nLED INDICATOR: Integrated LED light for easy visibility in dark conditions, enhancing convenience and functionality\nPACKAGE CONTENTS:1 premium quality 3-module wall plates with mounting accessories included\nCOMPATIBILITY: Suitable for standard electrical box installations with universal mounting system\nDIMENSIONS: 3-module size plate designed for multiple switch or socket installations in residential or commercial spaces',NULL,NULL,'PM Cona Axis 3 Modular Plate Atom Grey 10703','3 modular plate grey high quality','axis 3 modular plate grey 10703, pm cona 3 modular plate grey 10703, 10703, 3 modular plate grey, axis 3 plate grey, cona 3 modular plate grey, pm cona axis plate grey','3 Modular Grey',0.00,0,'','Screw/Push In','','Polycarbonate','10Gms','',0,0,0,1,'[\"lightning_deals\",\"featured_products\"]','2026-05-25 20:06:25','2026-05-28 17:01:21','[]','[]','PM CONA','',0,'[23,14,13,11,12,10,\"31\",\"30\",\"29\",\"28\",\"27\",\"26\",\"23\",\"17\",\"14\",\"13\",\"12\",\"11\",\"10\"]'),
(26,'PM Cona Axis 4 Modular Plate Atom Grey 10704','10704 Grey','pm-cona-axis-4-modular-plate-atom-grey-10704',9,NULL,7,91.00,NULL,165.00,NULL,0.00,20000000,'DESIGN FEATURES: Modern wall plate with sleek Atom Grey finish and chrome-plated frame, perfect for contemporary interiors\nLED INDICATOR: Integrated LED light for easy visibility in dark conditions, enhancing convenience and functionality\nPACKAGE CONTENTS:1 premium quality 4-module wall plates with mounting accessories included\nCOMPATIBILITY: Suitable for standard electrical box installations with universal mounting system\nDIMENSIONS: 4-module size plate designed for multiple switch or socket installations in residential or commercial spaces',NULL,NULL,'PM Cona Axis 4 Modular Plate Atom Grey 10704','4 modular plate grey high quality','axis 4 modular plate grey 10704, pm cona 4 modular plate grey 10704, 10704, 4 modular plate grey, axis 4 plate grey, cona 4 modular plate grey, pm cona axis plate grey','3 Modular Grey',0.00,0,'','Screw/Push In','','Polycarbonate','15Gms','',0,0,0,1,'[\"lightning_deals\",\"featured_products\"]','2026-05-25 20:12:30','2026-05-28 16:59:33','[]','[]','PM CONA','',0,'[24,23,10,11,12,13,26,24,23,10,11,12,13,\"31\",\"30\",\"29\",\"28\",\"27\",\"24\",\"23\",\"18\",\"14\",\"13\",\"12\",\"11\",\"10\"]'),
(27,'PM Cona Axis 6 Modular Plate Atom Grey 10706','10706 Grey','pm-cona-axis-6-modular-plate-atom-grey-10706',9,NULL,7,124.00,NULL,225.00,NULL,0.00,200000,'DESIGN FEATURES: Modern wall plate with sleek Atom Grey finish and chrome-plated frame, perfect for contemporary interiors\nLED INDICATOR: Integrated LED light for easy visibility in dark conditions, enhancing convenience and functionality\nPACKAGE CONTENTS:1 premium quality 6-module wall plates with mounting accessories included\nCOMPATIBILITY: Suitable for standard electrical box installations with universal mounting system\nDIMENSIONS: 6-module size plate designed for multiple switch or socket installations in residential or commercial spaces',NULL,NULL,'PM Cona Axis 6 Modular Plate Atom Grey 10706','6 modular plate grey high quality','axis 6 modular plate grey 10706, pm cona 6 modular plate grey 10706, 10706, 6 modular plate grey, axis 6 plate grey, cona 6 modular plate grey, pm cona axis plate grey','6 Modular Grey',0.00,0,'','Screw/Push In','','Polycarbonate','20Gms','',0,0,0,1,'[\"lightning_deals\",\"featured_products\"]','2026-05-25 20:20:38','2026-05-28 16:57:51','[]','[]','PM CONA','',0,'[23,24,26,10,11,12,13,\"30\",\"29\",\"28\",\"26\",\"24\",\"23\",\"19\",\"13\",\"12\",\"11\",\"10\"]'),
(28,'PM Cona Axis 8Hr Modular Plate Atom Grey 10708','10708 Grey','pm-cona-axis-8hr-modular-plate-atom-grey-10708',9,NULL,7,168.00,NULL,305.00,NULL,0.00,20000000,'DESIGN FEATURES: Modern wall plate with sleek Atom Grey finish and chrome-plated frame, perfect for contemporary interiors\nLED INDICATOR: Integrated LED light for easy visibility in dark conditions, enhancing convenience and functionality\nPACKAGE CONTENTS:1 premium quality 8Hr-module wall plates with mounting accessories included\nCOMPATIBILITY: Suitable for standard electrical box installations with universal mounting system\nDIMENSIONS: 8Hr-module size plate designed for multiple switch or socket installations in residential or commercial spaces',NULL,NULL,'PM Cona Axis 8Hr Modular Plate Atom Grey 10708','8Hr Modular Plate high quality','axis 8Hr modular plate grey 10708, pm cona 8Hr modular plate grey 10708, 10708, 8Hr modular plate grey, axis 8Hr plate grey, cona 8Hr modular plate grey, pm cona axis plate grey','8Hr Modular Grey',0.00,0,'','Screw/Push In','','Polycarbonate','20Gms','',0,0,0,1,'[\"lightning_deals\",\"featured_products\"]','2026-05-25 20:27:38','2026-05-28 16:56:05','[]','[]','PM CONA','',0,'[23,24,26,27,13,12,11,10,\"31\",\"30\",\"29\",\"27\",\"26\",\"24\",\"23\",\"19\",\"13\",\"12\",\"11\",\"10\"]'),
(29,'PM Cona Axis 12 Modular Plate Atom Grey 10712','10712 Grey','pm-cona-axis-12-modular-plate-atom-grey-10712',9,NULL,7,190.00,NULL,345.00,NULL,0.00,20000000,'DESIGN FEATURES: Modern wall plate with sleek Atom Grey finish and chrome-plated frame, perfect for contemporary interiors\nLED INDICATOR: Integrated LED light for easy visibility in dark conditions, enhancing convenience and functionality\nPACKAGE CONTENTS:1 premium quality 12-module wall plates with mounting accessories included\nCOMPATIBILITY: Suitable for standard electrical box installations with universal mounting system\nDIMENSIONS: 12-module size plate designed for multiple switch or socket installations in residential or commercial spaces',NULL,NULL,'PM Cona Axis 12 Modular Plate Atom Grey 10712','12 modular plate grey high quality','axis 12 modular plate grey 10712, pm cona 12 modular plate grey 10712, 10712, 12 modular plate grey, axis 12 plate grey, cona 12 modular plate grey, pm cona axis plate grey','12 Modular Grey',0.00,0,'','Screw/Push In','','Polycarbonate','30Gms','',0,0,0,1,'[\"lightning_deals\",\"featured_products\"]','2026-05-25 20:35:49','2026-05-28 16:54:32','[]','[]','PM CONA','',0,'[28,27,26,24,23,13,12,10,11,\"30\",\"28\",\"27\",\"26\",\"24\",\"23\",\"20\"]'),
(30,'PM Cona Axis 18 Modular Plate Atom Grey 10718','10718 Grey','pm-cona-axis-18-modular-plate-atom-grey-10718',9,NULL,7,262.00,NULL,475.00,NULL,0.00,2000000,'DESIGN FEATURES: Modern wall plate with sleek Atom Grey finish and chrome-plated frame, perfect for contemporary interiors\nLED INDICATOR: Integrated LED light for easy visibility in dark conditions, enhancing convenience and functionality\nPACKAGE CONTENTS:1 premium quality 18-module wall plates with mounting accessories included\nCOMPATIBILITY: Suitable for standard electrical box installations with universal mounting system\nDIMENSIONS: 18-module size plate designed for multiple switch or socket installations in residential or commercial spaces',NULL,NULL,'PM Cona Axis 18 Modular Plate Atom Grey 10718','18 modular plate grey high quality','PM Cona Axis 18 Modular Plate Atom Grey 10718','18 Modular Grey',0.00,0,'','Screw/Push In','','Polycarbonate','50Gms','',0,0,0,1,'[\"lightning_deals\",\"featured_products\"]','2026-05-25 20:41:04','2026-05-28 16:52:31','[]','[]','PM CONA','',0,'[29,28,27,26,24,23,10,11,12,13,\"31\",\"29\",\"28\",\"27\",\"26\",\"24\",\"23\",\"21\"]'),
(31,'PM Cona Flat 1 Way Switch 6Amps 9601','9601','pm-cona-flat-1-way-switch-6amps-9601',3,NULL,7,22.00,NULL,55.00,NULL,0.00,2000000,'QUALITY CONSTRUCTION: Features high-grade flame-retardant materials and durable build quality for long-lasting performance and safety\nCONVENIENT DESIGN: Sleek, collarless switch mechanism provides smooth operation with satisfying tactile feedback and minimal sound\nSAFETY FEATURES: Rated for 6 amperes with built-in safety mechanisms, making it suitable for standard household electrical applications\nINSTALLATION FRIENDLY: Ample wiring space and universal mounting design ensures quick and hassle-free installation\nVALUE PACK: Contains 4 white switches, perfect for whole-house installations or keeping spares for future replacements',NULL,NULL,'PM Cona Flat 1 Way Switch 6Amps 9601','6Amps Switch 1 way High Quality','PM Cona Status Flat 1 Way Switch 9601, flat switch 9601, flat 1 way switch 6amps 9601, status switch, pm cona switch, flat switch 6a 9601, 6a switch, flat switch, 9601 ','ON/OFF',0.00,6,'230 Volts','Push In','','Polycarbonate','8Gms','',0,0,0,1,'[\"lightning_deals\",\"featured_products\"]','2026-05-28 16:36:27','2026-05-28 16:38:26','[]','[]','PM CONA','',0,'[30,29,28,27,26,24,23,21,20,19,18,17,16,15,13,12,11,10,\"30\",\"29\",\"28\",\"27\",\"26\",\"24\",\"23\",\"21\",\"20\",\"19\",\"18\",\"17\",\"16\",\"15\",\"14\",\"13\",\"12\",\"11\",\"10\"]'),
(32,'PM Cona Flat 1 Way Switch 16Amps 9616','9616','pm-cona-flat-1-way-switch-16amps-9616',3,NULL,7,86.00,NULL,155.00,NULL,0.00,200000,'PACK CONTENTS:1 high-quality 16A single way flat switches in elegant white colour finish\nSWITCH TYPE: One-way electrical switch designed for simple on/off control of lighting and other electrical fixtures\nCURRENT RATING: Robust 16 ampere current capacity suitable for standard household electrical applications\nDESIGN FEATURES: Modern flat switch plate with sleek, minimalist styling that complements contemporary interiors\nINSTALLATION: Standard modular design allows straightforward fitting into electrical switch boxes and wall mounts',NULL,NULL,'PM Cona Flat 1 Way Switch 16Amps 9616','16Amps Switch Flat High Quality','pm cona flat 1 way switch 16amp 9616, 9616, flat 16amp switch, flat switch, 16 ampere switch, pm cona switch 16 amp, switch 16amp','ON/OFF',0.00,16,'230 Volts','Push In','','Polycarbonate','10Gms','',0,0,0,1,'[\"lightning_deals\",\"featured_products\"]','2026-05-28 17:33:31','2026-05-28 17:33:31','[]','[]','PM CONA','',0,'[\"31\",\"24\",\"23\",\"27\",\"29\",\"20\",\"17\",\"16\",\"19\",\"13\",\"10\"]'),
(33,'PM Cona Flat 2 Way Switch 6Amps 9606','9606','pm-cona-flat-2-way-switch-6amps-9606',3,NULL,7,75.00,NULL,135.00,NULL,0.00,200000,'The PM Cona 9606 Status Flat 2 Way Modular Switch (6A, White) is a high-quality, ISI-certified electrical switch designed for durability and safety. Crafted with flame-retardant, shock-proof material, it ensures smooth and silent operation, making it ideal for residential, office, and commercial spaces. Its elegant white glossy finish complements modern interiors, while the compact modular design ensures easy installation. Built to deliver performance, this 2-way switch provides both reliability and style.',NULL,NULL,'PM Cona Flat 2 Way Switch 6Amps 9606','Flat 2 way switch 6amps high quality','flat  2 way switch 6amp 9606, pm cona 2 way switch, 2 way switch, flat switch, 9606, 6amp 2 way switch','ON/OFF',0.00,6,'230 Volts','Push In','','Polycarbonate','10Gms','',0,0,0,1,'[]','2026-05-28 17:44:47','2026-05-28 17:44:47','[]','[]','PM CONA','',0,'[\"32\",\"31\",\"23\",\"24\",\"17\",\"16\",\"13\",\"11\",\"10\"]'),
(34,'PM Cona Flat 2 Way Switch 16Amps 9621','9621','pm-cona-flat-2-way-switch-16amps-9621',3,NULL,7,113.00,NULL,205.00,NULL,0.00,2000000,'The PM Cona 9621 Status Flat 2 Way Modular Switch (16A, White) is a high-quality, ISI-certified electrical switch designed for durability and safety. Crafted with flame-retardant, shock-proof material, it ensures smooth and silent operation, making it ideal for residential, office, and commercial spaces. Its elegant white glossy finish complements modern interiors, while the compact modular design ensures easy installation. Built to deliver performance, this 2-way switch provides both reliability and style.\n\n',NULL,NULL,'PM Cona Flat 2 Way Switch 16Amps 9621','Flat 16 Amps 2 Way Switch High Quality','flat 2 way 16 amps 9621, pm cona 2 way switch 16amp','2 Way ON/OFF',0.00,16,'230 Volts','Push In','','Polycarbonate','10Gms','',0,0,0,1,'[\"lightning_deals\",\"featured_products\"]','2026-05-28 17:53:36','2026-05-28 17:53:36','[]','[]','PM CONA','',0,'[\"33\",\"32\",\"31\",\"23\",\"24\",\"17\",\"16\",\"12\",\"10\",\"11\"]'),
(35,'PM Cona Status 3 Pin Socket 6Amp 9316','9316','pm-cona-status-3-pin-socket-6amp-9316',8,NULL,7,45.00,NULL,81.00,NULL,0.00,20000000,'OMPATIBILITY: 6-ampere, 3-pin socket designed for standard Indian electrical systems, suitable for most household appliances\nPACKAGE CONTENTS: Set of 10 high-quality white electrical sockets with mounting hardware included for easy installation\nDESIGN FEATURES: Modern square faceplate with clean aesthetics, flush-mount design integrates seamlessly with wall surfaces\nDIMENSIONS: Standard modular size socket with 2-module width fits perfectly in common switch boxes and panels\nDURABILITY: Constructed with flame-resistant materials and featuring sturdy pin contacts for reliable electrical connections',NULL,NULL,'PM Cona Status 3 Pin Socket 6Amp 9316','3 Pin Socket 6Amp High Quality Polycarbonate','Pm cona status 3 pin socket 6Amps 9316, status 3 pin socket 6a, pm cona socket, pm cona 5 pin socket, status 5 pin socket 6amp, 5 pin socket cona, 3 pin socket cona, 9316','Plug In',0.00,6,'230 Volts','Push In','','Polycarbonate','20Gms','',0,0,0,1,'[\"lightning_deals\",\"featured_products\"]','2026-05-28 18:15:07','2026-05-28 18:15:07','[]','[]','PM CONA','',0,'[\"34\",\"33\",\"32\",\"31\",\"29\",\"27\",\"24\",\"26\",\"20\",\"18\",\"19\",\"17\",\"13\",\"12\",\"11\",\"10\"]'),
(36,'PM Cona Status 3 Pin Universal Socket 16Amp 9506','9506','pm-cona-status-3-pin-universal-socket-16amp-9506',8,NULL,7,118.25,NULL,215.00,NULL,0.00,2000000,'The PM CONA Status 9506 Universal 16A Six Pin Socket is a durable and versatile electrical accessory designed to provide reliable power connections for high-power appliances. With a 16A current rating, it supports a wide range of devices, including air conditioners, refrigerators, and other heavy-duty equipment. This socket features a shock-proof, impact-resistant body and is equipped with safety shutters to prevent accidental contact with live pins. Its sleek, modern design ensures it blends seamlessly with any interior, while its ISI certification guarantees compliance with Indian safety standards. Ideal for residential, commercial, and industrial use, this socket ensures efficient and safe power distribution.',NULL,NULL,'PM Cona Status 3 Pin Universal Socket 16Amp 9506','5 Pin Universal Socket 16Amps High Quality Polycarbonate','Pm cona status 16 amp socket 9506, pm cona status 5 pin socket 16 amp, pm cona universal socket, status universal socket, status 16 amp socket 9506','Plug In',0.00,6,'230 Volts','Push In','','Polycarbonate','20Gms','',0,0,0,1,'[]','2026-05-28 18:25:42','2026-05-28 18:25:42','[]','[]','PM CONA','',0,'[\"35\",\"33\",\"32\",\"29\",\"30\",\"28\",\"26\",\"24\",\"21\",\"20\",\"19\",\"18\",\"17\",\"11\",\"10\"]'),
(37,'PM Cona Status 2M Led Foot Lamp 9541','9541','pm-cona-status-2m-led-foot-lamp-9541',10,NULL,7,200.75,NULL,365.00,NULL,0.00,20000,'Material: polycarbonate, mechanical led foot lamp\nExcellent for night use, energy efficient. White colour (without light sensor)\nDurable & long lasting. 100% safe with attractive and innovative design. Convenient and consistent in performance\nFootlights are commonly used in passages, staircases, pathways and driveways to provide illumination. Helps you to create a warm ambience in the area,\nDiscover a whole new complete solution for all your electrical needs with customer centric cona products. From beautifully crafted switch frame plates, switches, extension board, led lights and many more products with easy to use and latest designs providing a perfect balance for all your electrical needs with cona products.',NULL,NULL,'PM Cona Status 2M Led Foot Lamp 9541','High Quality Led Foot Lamp 2M','Pm cona foot lamp 9541, status led foot lamp 9541, foot lamp','ON/OFF',0.00,6,'230 Volts','Push In','','Polycarbonate','30Gms','',0,0,0,1,'[\"lightning_deals\",\"featured_products\"]','2026-05-28 18:59:25','2026-05-28 18:59:25','[]','[]','PM CONA','',0,'[\"35\",\"34\",\"33\",\"31\",\"24\",\"23\",\"17\",\"16\",\"12\",\"13\",\"11\",\"10\"]'),
(38,'PM Cona Status Motor Starter 25Amp 9451','9451','pm-cona-status-motor-starter-25amp-9451',10,NULL,7,321.75,NULL,585.00,NULL,0.00,20000,'Compact Design: This single-phase motor starter is designed for efficient and space-saving installation.\nRobust Construction: Featuring a sturdy build, this motor starter can withstand demanding industrial environments.\nEasy Operation: The on/off switch allows for simple and intuitive control of the connected motor.\nRated Current: With a rated current of 25A, this starter is suitable for a wide range of motor applications.\nReliable Performance: Engineered for consistent and dependable operation, ensuring smooth motor control.',NULL,NULL,'PM Cona Status Motor Starter 25Amp 9451','25Amp Motor Starter For AC, Motors, High Quality Polycarbonate','Status Motor starter 9451, pm cona motor starter 9451, ac starter, 9451','Push ON/OFF',0.00,25,'230 Volts','Push In','25 Amp','Polycarbonate','25Gm','',0,0,0,1,'[\"lightning_deals\",\"featured_products\"]','2026-05-28 19:07:03','2026-05-28 19:07:03','[]','[]','PM CONA','',0,'[\"37\",\"36\",\"35\",\"32\",\"26\",\"24\",\"23\",\"18\",\"17\",\"16\",\"11\",\"10\"]'),
(39,'PM Cona Status Telephone Jack 9341','9341','pm-cona-status-telephone-jack-9341',10,NULL,7,96.25,NULL,175.00,NULL,0.00,200000,'Introducing Status series mini tele jack 2 line made from high quality Polycarbonate material has a smooth finish which is white in color and can be added to any wall for easy accessibility.\n\n',NULL,NULL,'PM Cona Status Telephone Jack 9341','Telephone Jack High Quality Polycarbonate','PM Cona Status Telephone Jack 9341, telephone jack','Plug In',0.00,0,'','Push In','','Polycarbonate','10Gms','',0,0,0,1,'[\"lightning_deals\",\"featured_products\"]','2026-05-28 19:14:23','2026-05-28 19:14:23','[]','[]','PM CONA','',0,'[\"38\",\"37\",\"35\",\"30\",\"29\",\"28\",\"27\",\"26\",\"21\",\"19\",\"20\",\"18\",\"14\",\"12\",\"10\"]'),
(40,'PM Cona Status TV Socket 9336','9336','pm-cona-status-tv-socket-9336',10,NULL,7,85.25,NULL,155.00,NULL,0.00,20000,'Material: Flame Retardant Engg Grade Polycarbonate, Finish: Glossy, Color: White.\nCona T.V. Antenna socket deal with a number of issues such as weak signals caused by the distance from the towers\nDurable & Long Lasting. 100% Safe with Attractive and innovative Design. Convenient and Consistent in Performance\nLatest Technology with sleek design. More Steady and robust Structure. Longer Serving Life. Lower Power Consumption.\nDiscover a whole new complete solution for all your electrical needs with customer centric CONA products. From beautifully crafted switch frame plates, switches, extension board, LED lights and many more products with easy to use and latest designs providing a perfect balance for all your electrical needs with CONA products.',NULL,NULL,'PM Cona Status TV Socket 9336','TV Socket High Quality Polycarbonate','PM Cona Status TV Socket 9336, status tv sovket 9336, tv socket, pm cona tv socket','Plug In',0.00,0,'','Push In','','Polycarbonate','10Gms','',0,0,0,1,'[\"lightning_deals\",\"featured_products\"]','2026-05-28 19:22:03','2026-05-28 19:22:03','[]','[]','PM CONA','',0,'[\"38\",\"37\",\"39\",\"32\",\"29\",\"30\",\"27\",\"28\",\"26\",\"21\",\"20\",\"19\",\"18\",\"15\",\"14\",\"10\",\"11\"]'),
(41,'PM Cona Status USB Charger 9536','9536','pm-cona-status-usb-charger-9536',10,NULL,7,327.25,NULL,595.00,NULL,0.00,2000,'Introducing Status series USB Charger Socket (1.5A) made from high quality Polycarbonate material has a smooth finish with red and green indicator and can be added to any switchboard for easy accessibility. CONA products are made after rigorous testing under our laboratories and only after that comes for selling so that we are able to provide only the best for our customers. CONA has 51 years of experience in this industry with its expertise we bring the most innovative technology for Electrical Switches and Wiring Accessories. CONA has always been synonymous with great quality and a large variety of product range with proper security and safety, long life durability and affordable prices. CONA has been a leading manufacturers, exporters and suppliers of electrical products.\n',NULL,NULL,'PM Cona Status USB Charger 9536','USB Charger 1.5Amp','PM Cona Status USB Charger 9536, USB Charger Status, 9536','Plug In',0.00,2,'230 Volts','Push In','','Polycarbonate','20Gms','',0,0,0,1,'[\"lightning_deals\",\"featured_products\"]','2026-05-28 19:31:11','2026-05-28 19:31:11','[]','[]','PM CONA','',0,'[\"40\",\"39\",\"38\",\"37\",\"35\",\"32\",\"30\",\"29\",\"28\",\"27\",\"26\",\"23\",\"24\",\"21\",\"19\",\"18\",\"17\",\"16\",\"15\",\"10\",\"11\"]'),
(42,'PM Cona Status Mini Dimmer 9366','9366','pm-cona-status-mini-dimmer-9366',11,NULL,7,178.75,NULL,325.00,NULL,0.00,2000000,'Material: FR grade Polycarbonate, Finish: Glossy, Color: White Power: 80W/240V thus perfectly safe for your work space and residential area Soft Touch technology for smooth and soundless operations. Simple yet strong locking of top bottom with unique design. Latest Technology with sleek design. More Steady and robust Structure. Longer Serving Life. Lower Power Consumption. Discover a whole new complete solution for all your electrical needs with customer centric CONA products. From beautifully crafted switch frame plates, switches, regulators, extension board, LED lights and many more products with easy to use and latest designs providing a perfect balance for all your electrical needs with CONA products\n\n',NULL,NULL,'PM Cona Status Mini Dimmer 9366','400w dimmer high quality polycarbonate','PM Cona Status Mini Dimmer 9366, status mini dimmer, pm cona fan regulator, fan regulator, status fan regulator, cona dimmer','Dimmer',0.00,6,'230 Volts','Push In','400W','Polycarbonate','','',0,0,0,1,'[\"lightning_deals\",\"featured_products\"]','2026-05-28 19:50:18','2026-05-28 19:50:18','[]','[]','PM CONA','',0,'[\"38\",\"36\",\"35\",\"32\",\"31\",\"30\",\"29\",\"28\",\"27\",\"21\",\"20\",\"18\",\"19\",\"15\",\"10\",\"11\",\"12\"]'),
(43,'PM Cona Status Medium Step Regulator 9381','9381','pm-cona-status-medium-step-regulator-9381',11,NULL,7,250.25,NULL,455.00,NULL,0.00,200000,'Material: FR grade Polycarbonate, Finish: Glossy, Color: White with Blue LED indicator\nPower: 80W/240V with Soft Light Blue LED thus perfectly safe for your work space and residential area\nSoft Touch technology for smooth and soundless operations. Simple yet strong locking of top bottom with unique design.\nLatest Technology with sleek design. More Steady and robust Structure. Longer Serving Life. Lower Power Consumption.\nDiscover a whole new complete solution for all your electrical needs with customer centric CONA products. From beautifully crafted switch frame plates, switches, regulators, extension board, LED lights and many more products with easy to use and latest designs providing a perfect balance for all your electrical needs with CONA products',NULL,NULL,'PM Cona Status Medium Step Regulator 9381','5 step dimmer 2 module high quality polycarbonate','PM Cona Status Medium Step Regulator 9381, status medium step, 5 step dimmer, 2m regulator, medium step cona, 9381','5 Step Dimmer',0.00,6,'230 Volts','Push In','80W','Polycarbonate','30Gms','',0,0,0,1,'[\"lightning_deals\",\"featured_products\"]','2026-05-28 20:00:56','2026-05-28 20:00:56','[]','[]','PM CONA','',0,'[\"42\",\"41\",\"38\",\"36\",\"35\",\"32\",\"31\",\"30\",\"29\",\"28\",\"27\",\"26\",\"24\",\"21\",\"20\",\"19\",\"18\",\"17\",\"15\",\"11\",\"10\"]'),
(44,'PM Cona Status Mini Step Dimmer 9376','9376','pm-cona-status-mini-step-dimmer-9376',11,NULL,7,217.25,NULL,395.00,NULL,0.00,20000000,'Material: FR grade Polycarbonate, Finish: Glossy, Color: White\nPower: 80W/240V thus perfectly safe for your work space and residential area\nSoft Touch technology for smooth and soundless operations. Simple yet strong locking of top bottom with unique design.\nLatest Technology with sleek design. More Steady and robust Structure. Longer Serving Life. Lower Power Consumption.\nDiscover a whole new complete solution for all your electrical needs with customer centric CONA products. From beautifully crafted switch frame plates, switches, regulators, extension board, LED lights and many more products with easy to use and latest designs providing a perfect balance for all your electrical needs with CONA products.',NULL,NULL,'PM Cona Status Mini Step Dimmer 9376','4 step fan regulator high quality polycarbonate','PM Cona Status Mini Step Dimmer 9376, status mini step fan regulator, 9376, cona fan regulator, status fan regulator, status mini step, 4 step regulator','Step Dimmer Regulator',0.00,0,'230 Volts','Push In','80W','Polycarbonate','20Gms','',0,0,0,1,'[\"lightning_deals\",\"featured_products\"]','2026-05-28 20:10:44','2026-05-28 20:10:44','[]','[]','PM CONA','',0,'[\"43\",\"42\",\"38\",\"35\",\"33\",\"34\",\"31\",\"30\",\"29\",\"28\",\"24\",\"26\",\"21\",\"20\",\"19\",\"18\",\"15\",\"10\",\"11\"]'),
(45,'PM Cona Status Mini Mcb 16Amp','10116','pm-cona-status-mini-mcb-16amp',10,NULL,7,162.25,NULL,295.00,NULL,0.00,200000,'PACK: Contains 1 pieces of CONA SP MCB switches rated at 16 ampere, offering reliable circuit protection for residential and commercial use\nTECHNICAL SPECIFICATIONS: Single pole (SP) Miniature Circuit Breaker with C-type tripping characteristics, designed for standard electrical installations\nCURRENT RATING: 16 ampere current capacity, suitable for protecting electrical circuits and connected devices from overload and short circuits\nDESIGN: Compact modular design with clear ON/OFF indication, featuring a white housing for easy status visibility\nINSTALLATION: Compatible with standard DIN rail mounting systems, ensuring quick and secure installation in distribution boards',NULL,NULL,'PM Cona Status Mini MCB 16Amp','Mini Mcb High Quality Polycarbonate','PM Cona Status Mini MCB 16Amp, PM Cona Status Mini MCB 20Amp, PM Cona Status Mini MCB 25Amp, PM Cona Status Mini MCB 32Amp','ON/OFF',0.00,16,'230 Volts','Push In','','Polycarbonate','10Gms','',0,0,0,1,'[\"lightning_deals\",\"featured_products\"]','2026-05-28 20:25:34','2026-05-28 20:25:34','[]','[{\"title\":\"PM Cona Status Mini MCB 16Amp\",\"color\":\"\",\"size\":\"16Amp\",\"price\":162.25,\"old_price\":\"295\",\"image\":\"\\/uploads\\/products\\/product_6a18a3d3029386.23282943.png\"},{\"title\":\"PM Cona Status Mini MCB 20Amp\",\"color\":\"\",\"size\":\"20Amp\",\"price\":162.25,\"old_price\":\"295\",\"image\":\"\\/uploads\\/products\\/product_6a18a40d33b783.56557706.png\"},{\"title\":\"PM Cona Status Mini MCB 25Amp\",\"color\":\"\",\"size\":\"25Amp\",\"price\":162.25,\"old_price\":\"295\",\"image\":\"\\/uploads\\/products\\/product_6a18a4417ba535.88902490.png\"},{\"title\":\"PM Cona Status Mini MCB 32Amp\",\"color\":\"\",\"size\":\"32Amp\",\"price\":162.25,\"old_price\":\"295\",\"image\":\"\\/uploads\\/products\\/product_6a18a46e3c4e25.70865597.png\"}]','PM CONA','',0,'[\"42\",\"43\",\"41\",\"44\",\"32\",\"31\",\"30\",\"29\",\"20\",\"21\",\"12\",\"10\",\"11\"]'),
(46,'PM Cona Solo 1 Modular Plate 10301','10301','pm-cona-solo-1-modular-plate-10301',9,NULL,7,46.75,NULL,85.00,NULL,0.00,200000,'2 Years Warranty by the manufacturer\n1 Modular Frame Plate is made of high quality Flame retardant Engg Grade polycarbonate material ensuring durable and longer life of plates with No colour wear-off\n100% Safe with Attractive and Innovative Design of unique diamond look. Convenient and Consistent in Performance which suits all kinds of décor\n100% Safe with Attractive and Innovative Design of unique diamond look. Convenient and Consistent in Performance which suits all kinds of décor',NULL,NULL,'PM Cona Solo 1 Modular Plate 10301','cona status 1 modular wall plate high quality polycarbonate','status solo plate, solo 1 modular plate 10301, pm cona 1 modular plate 10301, 10301,  modular plate solo, solo 1 plate, cona 1 modular plate, pm cona solo plate, pm cona solo plate','',0.00,0,'','Screw/Push In','','Polycarbonate','15Gms','',0,0,0,1,'[\"lightning_deals\",\"featured_products\"]','2026-05-28 20:45:42','2026-05-28 20:45:42','[]','[]','PM CONA','',0,'[\"45\",\"44\",\"43\",\"42\",\"40\",\"39\",\"38\",\"34\",\"33\",\"32\",\"31\",\"23\",\"17\",\"14\",\"12\",\"13\",\"11\",\"10\"]'),
(47,'PM Cona Solo 2 Modular Plate 10302','10302','pm-cona-solo-2-modular-plate-10302',9,NULL,7,46.75,NULL,85.00,NULL,0.00,200000,'2 Years Warranty by the manufacturer\n2 Modular Frame Plate is made of high quality Flame retardant Engg Grade polycarbonate material ensuring durable and longer life of plates with No colour wear-off\n100% Safe with Attractive and Innovative Design of unique diamond look. Convenient and Consistent in Performance which suits all kinds of décor\n100% Safe with Attractive and Innovative Design of unique diamond look. Convenient and Consistent in Performance which suits all kinds of décor',NULL,NULL,'PM Cona Solo 2 Modular Plate 10302','solo 2 modular wall plate high quality polycarbonate','status solo plate, solo 2 modular plate 10302, pm cona 2 modular plate 10302, 10302,  modular plate solo, solo 2 plate, cona 2 modular plate, pm cona solo plate, pm cona solo plate','',0.00,0,'','Screw/Push In','','Polycarbonate','10Gms','',0,0,0,1,'[\"lightning_deals\",\"featured_products\"]','2026-05-28 20:56:34','2026-05-28 20:56:34','[]','[]','PM CONA','',0,'[\"46\",\"44\",\"43\",\"42\",\"41\",\"40\",\"38\",\"37\",\"34\",\"33\",\"32\",\"31\",\"23\",\"16\",\"14\",\"13\",\"12\",\"10\",\"11\"]'),
(48,'PM Cona Solo 3 Modular Plate 10303','10303','pm-cona-solo-3-modular-plate-10303',9,NULL,7,52.25,NULL,95.00,NULL,0.00,20000,'2 Years Warranty by the manufacturer\n3 Modular Frame Plate is made of high quality Flame retardant Engg Grade polycarbonate material ensuring durable and longer life of plates with No colour wear-off\n100% Safe with Attractive and Innovative Design of unique diamond look. Convenient and Consistent in Performance which suits all kinds of décor\n100% Safe with Attractive and Innovative Design of unique diamond look. Convenient and Consistent in Performance which suits all kinds of décor',NULL,NULL,'PM Cona Solo 3 Modular Plate 10303','solo 3 modular wall plate high quality polycarbonate','status solo plate, solo 3 modular plate 10303, pm cona 3 modular plate 10303, 10303,  modular plate solo, solo 3 plate, cona 3 modular plate, pm cona solo plate, pm cona solo plate','',0.00,0,'','Screw/Push In','','Polycarbonate','20Gms','',0,0,0,1,'[\"lightning_deals\",\"featured_products\"]','2026-05-28 21:03:41','2026-05-28 21:03:41','[]','[]','PM CONA','',0,'[\"46\",\"47\",\"44\",\"43\",\"42\",\"35\",\"36\",\"32\",\"31\",\"24\",\"17\",\"12\",\"11\",\"10\"]'),
(49,'PM Cona Solo 4 Modular Plate 10304','10304','pm-cona-solo-4-modular-plate-10304',9,NULL,7,57.75,NULL,105.00,NULL,0.00,2000000,'2 Years Warranty by the manufacturer\n4 Modular Frame Plate is made of high quality Flame retardant Engg Grade polycarbonate material ensuring durable and longer life of plates with No colour wear-off\n100% Safe with Attractive and Innovative Design of unique diamond look. Convenient and Consistent in Performance which suits all kinds of décor\n100% Safe with Attractive and Innovative Design of unique diamond look. Convenient and Consistent in Performance which suits all kinds of décor',NULL,NULL,'PM Cona Solo 4 Modular Plate 10304','solo 4 modular wall plate high quality polycarbonate','status solo plate, solo 4 modular plate 10304, pm cona 4 modular plate 10304, 10304,  modular plate solo, solo 4 plate, cona 4 modular plate, pm cona solo plate, pm cona solo plate','',0.00,0,'','Screw/Push In','','Polycarbonate','20Gms','',0,0,0,1,'[\"lightning_deals\",\"featured_products\"]','2026-05-28 21:13:18','2026-05-28 21:13:18','[]','[]','PM CONA','',0,'[\"48\",\"47\",\"46\",\"44\",\"43\",\"42\",\"41\",\"40\",\"36\",\"35\",\"33\",\"32\",\"31\",\"26\",\"18\",\"12\",\"11\",\"10\"]'),
(50,'PM Cona Solo 6 Modular Plate 10306','10306','pm-cona-solo-6-modular-plate-10306',9,NULL,7,85.25,NULL,155.00,NULL,0.00,200000,'2 Years Warranty by the manufacturer\n6 Modular Frame Plate is made of high quality Flame retardant Engg Grade polycarbonate material ensuring durable and longer life of plates with No colour wear-off\n100% Safe with Attractive and Innovative Design of unique diamond look. Convenient and Consistent in Performance which suits all kinds of décor\n100% Safe with Attractive and Innovative Design of unique diamond look. Convenient and Consistent in Performance which suits all kinds of décor',NULL,NULL,'PM Cona Solo 6 Modular Plate 10306','solo 6 modular wall plate high quality polycarbonate','status solo plate, solo 6 modular plate 10306, pm cona 6 modular plate 10306, 10306,  modular plate solo, solo 6 plate, cona 6 modular plate, pm cona solo plate, pm cona solo plate','',0.00,0,'','Screw/Push In','','Polycarbonate','25Gms','',0,0,0,1,'[\"lightning_deals\",\"featured_products\"]','2026-05-28 21:19:33','2026-05-28 21:19:33','[]','[]','PM CONA','',0,'[\"49\",\"48\",\"47\",\"46\",\"43\",\"44\",\"42\",\"40\",\"41\",\"38\",\"36\",\"35\",\"32\",\"33\",\"31\",\"27\",\"15\",\"12\",\"11\",\"10\"]'),
(51,'PM Cona Solo 8Hr Modular Plate 10308','10308','pm-cona-solo-8hr-modular-plate-10308',9,NULL,7,112.75,NULL,205.00,NULL,0.00,200000,'2 Years Warranty by the manufacturer\n8Hr Modular Frame Plate is made of high quality Flame retardant Engg Grade polycarbonate material ensuring durable and longer life of plates with No colour wear-off\n100% Safe with Attractive and Innovative Design of unique diamond look. Convenient and Consistent in Performance which suits all kinds of décor\n100% Safe with Attractive and Innovative Design of unique diamond look. Convenient and Consistent in Performance which suits all kinds of décor',NULL,NULL,'PM Cona Solo 8Hr Modular Plate 10308','solo 8Hr modular wall plate high quality polycarbonate','status solo plate, solo 8 modular plate 10308, pm cona 8 modular plate 10308, 10308,  modular plate solo, solo 8 plate, cona 8 modular plate, pm cona solo plate, pm cona solo plate','',0.00,0,'','Screw/Push In','','Polycarbonate','30Gms','',0,0,0,1,'[\"lightning_deals\",\"featured_products\"]','2026-05-28 21:24:54','2026-05-28 21:24:54','[]','[]','PM CONA','',0,'[\"50\",\"49\",\"48\",\"47\",\"46\",\"44\",\"42\",\"43\",\"36\",\"35\",\"32\",\"31\",\"28\",\"19\",\"11\",\"10\"]'),
(52,'PM Cona Solo 8Sq Modular Plate 10309','10309','pm-cona-solo-8sq-modular-plate-10309',9,NULL,7,112.75,NULL,205.00,NULL,0.00,20000,'2 Years Warranty by the manufacturer\n8Sq Modular Frame Plate is made of high quality Flame retardant Engg Grade polycarbonate material ensuring durable and longer life of plates with No colour wear-off\n100% Safe with Attractive and Innovative Design of unique diamond look. Convenient and Consistent in Performance which suits all kinds of décor\n100% Safe with Attractive and Innovative Design of unique diamond look. Convenient and Consistent in Performance which suits all kinds of décor',NULL,NULL,'PM Cona Solo 8Sq Modular Plate 10309','solo 8Sq modular wall plate high quality polycarbonate','status solo plate, solo 8Sq modular plate 10309, pm cona 8Sq modular plate 10309, 10309,  modular plate solo, solo 8Sq plate, cona 8Sq modular plate, pm cona solo plate, pm cona solo plate plate','',0.00,0,'','Screw/Push In','','Polycarbonate','30Gms','',0,0,0,1,'[\"lightning_deals\",\"featured_products\"]','2026-05-28 21:32:22','2026-05-28 21:32:22','[]','[]','PM CONA','',0,'[\"51\",\"50\",\"49\",\"48\",\"46\",\"47\",\"44\",\"43\",\"42\",\"36\",\"35\",\"31\",\"32\",\"28\",\"19\",\"12\",\"11\",\"10\"]'),
(53,'PM Cona Solo 12 Modular Plate 10312','10312','pm-cona-solo-12-modular-plate-10312',9,NULL,7,129.25,NULL,235.00,NULL,0.00,200000,'2 Years Warranty by the manufacturer\n12 Modular Frame Plate is made of high quality Flame retardant Engg Grade polycarbonate material ensuring durable and longer life of plates with No colour wear-off\n100% Safe with Attractive and Innovative Design of unique diamond look. Convenient and Consistent in Performance which suits all kinds of décor\n100% Safe with Attractive and Innovative Design of unique diamond look. Convenient and Consistent in Performance which suits all kinds of décor',NULL,NULL,'PM Cona Solo 12 Modular Plate 10312','solo 12 modular wall plate high quality polycarbonate','status solo plate, solo 12 modular plate 10312, pm cona 12 modular plate 10312, 10312,  modular plate solo, solo 12 plate, cona 12 modular plate, pm cona solo plate, pm cona solo plate','',0.00,0,'','Screw/Push In','','Polycarbonate','50Gms','',0,0,0,1,'[\"lightning_deals\",\"featured_products\"]','2026-05-28 21:40:56','2026-05-28 21:40:56','[]','[]','PM CONA','',0,'[\"51\",\"50\",\"52\",\"49\",\"48\",\"47\",\"46\",\"44\",\"43\",\"42\",\"40\",\"41\",\"39\",\"36\",\"35\",\"32\",\"31\",\"29\",\"20\",\"11\",\"10\"]'),
(54,'PM Cona Solo 18 Modular Plate 10318','10318','pm-cona-solo-18-modular-plate-10318',9,NULL,7,184.25,NULL,335.00,NULL,0.00,200000,'2 Years Warranty by the manufacturer\n18 Modular Frame Plate is made of high quality Flame retardant Engg Grade polycarbonate material ensuring durable and longer life of plates with No colour wear-off\n100% Safe with Attractive and Innovative Design of unique diamond look. Convenient and Consistent in Performance which suits all kinds of décor\n100% Safe with Attractive and Innovative Design of unique diamond look. Convenient and Consistent in Performance which suits all kinds of décor',NULL,NULL,'PM Cona Solo 18 Modular Plate 10318','solo 18 modular wall plate high quality polycarbonate','status solo plate, solo 18 modular plate 10318, pm cona 18 modular plate 10318, 10318,  modular plate solo, solo 18 plate, cona 18 modular plate, pm cona solo plate, pm cona solo plate','',0.00,0,'','Screw/Push In','','Polycarbonate','50Gms','',0,0,0,1,'[\"lightning_deals\",\"featured_products\"]','2026-05-28 21:46:54','2026-05-28 21:46:54','[]','[]','PM CONA','',0,'[\"53\",\"52\",\"51\",\"50\",\"49\",\"48\",\"47\",\"46\",\"43\",\"42\",\"44\",\"40\",\"39\",\"41\",\"38\",\"36\",\"35\",\"33\",\"34\",\"32\",\"31\",\"30\",\"21\",\"13\",\"12\",\"11\",\"10\"]'),
(55,'PM Cona Soft Angle Holder 2501','2501','pm-cona-soft-angle-holder-2501',10,NULL,7,28.70,NULL,41.00,NULL,0.00,200000,'Introducing Value Soft Angle Holder (with OBR) holder made from high quality Polycarbonate material has a smooth finish which is white in color and can be added to any wall for easy accessibility.\n',NULL,NULL,'PM Cona Soft Angle Holder 2501','Angle Holder High Quality Polycarbonate','pm cona soft angle holder, angle holder, bulb holder','',0.00,0,'230 Volts','Screw','','Polycarbonate','25Gms','',0,0,0,1,'[\"featured_products\",\"lightning_deals\"]','2026-05-29 22:29:11','2026-05-29 22:29:11','[]','[]','PM CONA','',0,'[\"47\",\"42\",\"35\",\"32\",\"23\",\"16\",\"10\"]'),
(56,'PM Cona Dome Angle Holder 2526','2526','pm-cona-dome-angle-holder-2526',10,NULL,7,36.40,NULL,52.00,NULL,0.00,20000,'Pillar Screw Locking: Features a robust plunger and pillar screw terminal system to ensure secure, spark-free wire connections.Durability: Built with impact-resistant polycarbonate that avoids becoming brittle or cracking over time.Versatile Application: Widely utilized across residential spaces, corridors, offices, and commercial establishments like hotels or retail shops.Secure Bulb Fit: Engineered with a riveted internal ring on the holder body to lock the bulb with optimal tension and stability',NULL,NULL,'PM Cona Dome Angle Holder 2526','Dome Angle Holder High Quality Polycarbonate','PM Cona Dome Angle Holder 2526, Angle holder, ','',0.00,0,'230 Volts','Screw','','Polycarbonate','25Gms','',0,0,0,1,'[\"featured_products\"]','2026-05-29 22:40:29','2026-05-29 22:40:29','[]','[]','PM CONA','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAFd8Ier8PNBYCc5uzGvuSjuRb8d6HQJfD4A&s',0,'[\"55\",\"10\",\"11\",\"16\",\"27\",\"31\",\"32\",\"35\",\"39\",\"40\",\"47\"]'),
(57,'PM Cona Mars Ding Dong Door Bell 2856','2856','pm-cona-mars-ding-dong-door-bell-2856',10,NULL,7,146.30,NULL,209.00,NULL,0.00,200000,'Power: 240V, tested upto 275V\nThe ding dong bell is made from special thick aluminium patti for a clear and loud sweet sound. Heavy parts and good quality copper coil is used for long life of the product thus this door bell will never let you down.\nDing Dong Bell is 100% safe with unique design stands out and the quality says everything from easy installation to proper functioning of a product\nItem Dimension: 88mm x 45mm x 160mm\nThe door bell has a smooth glossy finish that will match to your interior design. The door bell can be used at house, offices, commercial areas, industrial area, buildings, storehouse etc the possibilities for endless.',NULL,NULL,'PM Cona Mars Ding Dong Bell 2856','Ding Dong Door Bell High Quality','PM Cona Mars Ding Dong Bell 2856, ding dong bell cona','Ding Dong',0.00,0,'230 Volts','Screw','','Polycarbonate','120Gms','',0,0,0,1,'[\"featured_products\"]','2026-05-29 22:48:04','2026-05-29 22:48:04','[]','[]','PM CONA','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAFd8Ier8PNBYCc5uzGvuSjuRb8d6HQJfD4A&s',0,'[\"56\",\"55\",\"50\",\"43\",\"26\",\"10\"]'),
(58,'PM Cona Colour 4+1 Power Strip 2636','2636','pm-cona-colour-4-1-power-strip-2636',4,NULL,7,416.00,NULL,595.00,NULL,0.00,20000,'UNIVERSAL SOCKETS: Features 4 universal sockets that accommodate both 3-pin and 2-pin plugs for versatile device connectivity\nCORD LENGTH: Comes with a 1.5-metre power cord providing flexible placement options and extended reach from power source\nPOWER RATING: Rated for 6 amperes with 240V AC operation, suitable for most household electronic devices and appliances\nSAFETY FEATURES: Equipped with power indicator lights and a master switch for convenient control and monitoring of power status\nCOMPACT DESIGN: Sleek white housing with organised socket placement ensures efficient use of space while maintaining accessibility',NULL,NULL,'PM Cona Colour 4+1 Power Strip 2636','Power Strip 1.5 meter','PM Cona Colour 4+1 Power Strip 2636, PM Cona Colour 4+1 Power Strip 3281','ON/OFF',0.00,6,'230 Volts','','','Polycarbonate','150Gms','',0,0,0,1,'[\"featured_products\"]','2026-05-29 22:57:44','2026-05-29 23:01:08','[]','[{\"title\":\"\",\"color\":\"\",\"size\":\"1.5Mtrs\",\"price\":416.5,\"old_price\":\"595\",\"image\":\"\\/uploads\\/products\\/product_6a1a192d4aad13.95208282.png\"},{\"title\":\"\",\"color\":\"\",\"size\":\"4Mtrs\",\"price\":528.5,\"old_price\":\"755\",\"image\":\"\\/uploads\\/products\\/product_6a1a199bbb0b63.92585295.png\"}]','PM CONA','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAFd8Ier8PNBYCc5uzGvuSjuRb8d6HQJfD4A&s',0,'[55,56,57,54,50,33,35,\"55\",\"56\",\"57\",\"46\",\"44\",\"40\",\"37\",\"29\",\"13\",\"10\"]'),
(59,'PM Cona Dome Ceiling Rose 3266','3266','pm-cona-dome-ceiling-rose-3266',10,NULL,7,29.40,NULL,42.00,NULL,0.00,20000,'Application: Designed to conceal junction box wiring while enhancing the aesthetic appeal of a lighting fixture or pendant.Material & Finish: Manufactured using durable, lightweight, and high-quality polyurethane. Features a smooth, pristine matte or gloss white surface that seamlessly blends with residential or commercial ceilings.Design: Features a raised, dome-like, and elegant dimensional design that adds depth and a classic architectural touch to ceiling fans and pendant lights.',NULL,NULL,'PM Cona Dome Ceiling Rose 3266','Ceiling rose polycarbonate high quality','PM Cona Dome Ceiling Rose 3266','',0.00,0,'','Lock In','','Polycarbonate','50Gms','',0,0,0,1,'[\"featured_products\"]','2026-05-29 23:12:23','2026-05-29 23:12:23','[]','[]','PM CONA','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAFd8Ier8PNBYCc5uzGvuSjuRb8d6HQJfD4A&s',0,'[\"56\",\"55\",\"58\",\"57\",\"52\",\"48\",\"41\",\"24\",\"14\"]'),
(60,'test','test-product-1','testled',10,2,6,20.20,NULL,10.00,NULL,0.00,7,'this is product for text',NULL,NULL,'best test image','high quality image','led bulb image','test on',0.00,6,'230 voltage','skrew push in','10','10','50','10*5*3',0,0,0,1,'[\"lightning_deals\"]','2026-06-13 05:43:38','2026-06-13 15:56:51','[]','[]','test22','https://plus.unsplash.com/premium_photo-1731899640614-ab0389ec4677?q=80&w=723&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',0,'[]');
/*!40000 ALTER TABLE `products` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `reviews`
--

DROP TABLE IF EXISTS `reviews`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `reviews` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `product_id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `rating` int(11) NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `comment` text DEFAULT NULL,
  `verified_purchase` tinyint(1) DEFAULT 0,
  `is_active` tinyint(1) DEFAULT 1,
  `helpful_count` int(11) DEFAULT 0,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `user_id` (`user_id`),
  KEY `product_id` (`product_id`),
  KEY `rating` (`rating`),
  KEY `is_active` (`is_active`),
  KEY `idx_review_product` (`product_id`),
  CONSTRAINT `reviews_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE,
  CONSTRAINT `reviews_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `reviews`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `reviews` WRITE;
/*!40000 ALTER TABLE `reviews` DISABLE KEYS */;
/*!40000 ALTER TABLE `reviews` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `settings`
--

DROP TABLE IF EXISTS `settings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `settings` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `setting_key` varchar(100) NOT NULL,
  `setting_value` longtext DEFAULT NULL,
  `setting_type` varchar(50) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `setting_key` (`setting_key`),
  KEY `setting_key_2` (`setting_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `settings`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `settings` WRITE;
/*!40000 ALTER TABLE `settings` DISABLE KEYS */;
/*!40000 ALTER TABLE `settings` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `shipping_zones`
--

DROP TABLE IF EXISTS `shipping_zones`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `shipping_zones` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `states` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`states`)),
  `flat_rate` decimal(10,2) DEFAULT NULL,
  `per_item_rate` decimal(10,2) DEFAULT NULL,
  `free_shipping_threshold` decimal(10,2) DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT 1,
  `display_order` int(11) DEFAULT 0,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `is_active` (`is_active`),
  KEY `display_order` (`display_order`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `shipping_zones`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `shipping_zones` WRITE;
/*!40000 ALTER TABLE `shipping_zones` DISABLE KEYS */;
INSERT INTO `shipping_zones` VALUES
(1,'North India','[\"Delhi\", \"Punjab\", \"Haryana\", \"Himachal Pradesh\"]',100.00,NULL,2000.00,1,1,'2026-05-19 11:23:42','2026-05-19 11:23:42'),
(2,'South India','[\"Karnataka\", \"Tamil Nadu\", \"Telugu\", \"Kerala\"]',150.00,NULL,2500.00,1,2,'2026-05-19 11:23:42','2026-05-19 11:23:42'),
(3,'East India','[\"West Bengal\", \"Assam\", \"Odisha\", \"Bihar\"]',120.00,NULL,2200.00,1,3,'2026-05-19 11:23:42','2026-05-19 11:23:42'),
(4,'West India','[\"Maharashtra\", \"Gujarat\", \"Goa\", \"Rajasthan\"]',110.00,NULL,2100.00,1,4,'2026-05-19 11:23:42','2026-05-19 11:23:42');
/*!40000 ALTER TABLE `shipping_zones` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `sliders`
--

DROP TABLE IF EXISTS `sliders`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `sliders` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `title` varchar(255) DEFAULT NULL,
  `content` text DEFAULT NULL,
  `subtitle` varchar(255) DEFAULT NULL,
  `button_text` varchar(100) DEFAULT NULL,
  `button_link` varchar(500) DEFAULT NULL,
  `image` varchar(500) DEFAULT NULL,
  `video` varchar(500) DEFAULT NULL,
  `media_type` enum('image','video') DEFAULT 'image',
  `position` int(11) DEFAULT 0,
  `is_active` tinyint(1) DEFAULT 1,
  `display_order` int(11) DEFAULT 0,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `is_active` (`is_active`),
  KEY `display_order` (`display_order`)
) ENGINE=InnoDB AUTO_INCREMENT=32 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `sliders`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `sliders` WRITE;
/*!40000 ALTER TABLE `sliders` DISABLE KEYS */;
INSERT INTO `sliders` VALUES
(10,'Slider 2026-05-20 11:17:03','',NULL,'','#','/backend/uploads/sliders/slider_6a0d982fbae33.jpeg',NULL,'image',0,1,0,'2026-05-20 11:17:03','2026-05-20 11:17:03'),
(23,'Slider 2026-05-30 15:09:48','',NULL,'','# ',NULL,'/uploads/sliders/slider_6a1afdbcc9ddd.mp4','image',0,1,0,'2026-05-30 15:09:48','2026-05-30 15:09:48'),
(24,'Slider 2026-06-13 06:24:09','',NULL,'','#','/uploads/sliders/slider_6a2cf789a6973.jpg',NULL,'image',0,1,0,'2026-06-13 06:24:09','2026-06-13 06:24:09'),
(26,'Slider 2026-06-13 15:42:15','',NULL,'','#','/uploads/sliders/slider_6a2d7a57d0db3.jpg',NULL,'image',0,1,0,'2026-06-13 15:42:15','2026-06-13 15:42:15'),
(29,'Slider 2026-06-13 15:45:13','',NULL,'','/','/uploads/sliders/slider_6a2d7b09325c6.jpeg',NULL,'image',0,1,0,'2026-06-13 15:45:13','2026-06-13 15:45:13'),
(30,'Slider 2026-06-13 15:49:47','',NULL,'','#','/uploads/sliders/slider_6a2d7c1bc7201.jpg',NULL,'image',0,1,0,'2026-06-13 15:49:47','2026-06-13 15:49:47'),
(31,'Slider 2026-06-13 15:58:11','',NULL,'','#','/uploads/sliders/slider_6a2d7e13026f2.jpg',NULL,'image',0,1,0,'2026-06-13 15:58:11','2026-06-13 15:58:11');
/*!40000 ALTER TABLE `sliders` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `subcategories`
--

DROP TABLE IF EXISTS `subcategories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `subcategories` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `category_id` int(11) NOT NULL,
  `name` varchar(191) NOT NULL,
  `slug` varchar(191) NOT NULL,
  `description` longtext DEFAULT NULL,
  `display_order` int(11) DEFAULT 0,
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_category_slug` (`category_id`,`slug`),
  KEY `category_id` (`category_id`),
  KEY `slug` (`slug`),
  KEY `is_active` (`is_active`),
  KEY `display_order` (`display_order`),
  CONSTRAINT `subcategories_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `subcategories`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `subcategories` WRITE;
/*!40000 ALTER TABLE `subcategories` DISABLE KEYS */;
INSERT INTO `subcategories` VALUES
(2,10,'test','test','dghdfhf',0,1,'2026-06-13 05:55:00','2026-06-13 05:55:00');
/*!40000 ALTER TABLE `subcategories` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `email` varchar(191) NOT NULL,
  `password` varchar(255) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `address` text DEFAULT NULL,
  `city` varchar(100) DEFAULT NULL,
  `state` varchar(100) DEFAULT NULL,
  `pincode` varchar(10) DEFAULT NULL,
  `country` varchar(100) DEFAULT 'India',
  `role` enum('customer','admin','vendor') DEFAULT 'customer',
  `capabilities` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`capabilities`)),
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`),
  KEY `email_2` (`email`),
  KEY `role` (`role`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES
(1,'Admin','admin@electrifit.com','$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi','+91-9876543210',NULL,NULL,NULL,NULL,'India','admin',NULL,1,'2026-05-19 11:23:42','2026-05-19 11:23:42');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `wishlist`
--

DROP TABLE IF EXISTS `wishlist`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `wishlist` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `user_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_wishlist` (`user_id`,`product_id`),
  KEY `product_id` (`product_id`),
  KEY `user_id` (`user_id`),
  CONSTRAINT `wishlist_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `wishlist_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `wishlist`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `wishlist` WRITE;
/*!40000 ALTER TABLE `wishlist` DISABLE KEYS */;
/*!40000 ALTER TABLE `wishlist` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*M!100616 SET NOTE_VERBOSITY=@OLD_NOTE_VERBOSITY */;

-- Dump completed on 2026-06-13 16:03:17
