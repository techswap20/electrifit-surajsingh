-- Assign categories to products based on name keywords
-- This script updates products that don't have category_id set

-- Bulbs/Lighting
UPDATE products SET category_id = 1 WHERE category_id IS NULL AND (name LIKE '%bulb%' OR name LIKE '%light%' OR name LIKE '%led%' OR name LIKE '%lamp%');

-- Switches
UPDATE products SET category_id = 2 WHERE category_id IS NULL AND (name LIKE '%switch%' OR name LIKE '%dimmer%' OR name LIKE '%bell%' OR name LIKE '%regulator%');

-- Power Outlets/Plugs/Sockets
UPDATE products SET category_id = 3 WHERE category_id IS NULL AND (name LIKE '%socket%' OR name LIKE '%outlet%' OR name LIKE '%plug%' OR name LIKE '%extension%' OR name LIKE '%power strip%');

-- Wiring/Cables
UPDATE products SET category_id = 4 WHERE category_id IS NULL AND (name LIKE '%wire%' OR name LIKE '%cable%' OR name LIKE '%conductor%');

-- Accessories
UPDATE products SET category_id = 5 WHERE category_id IS NULL AND (name LIKE '%accessory%' OR name LIKE '%mcbs%' OR name LIKE '%distribution%' OR name LIKE '%conduit%');

-- Safety
UPDATE products SET category_id = 6 WHERE category_id IS NULL AND (name LIKE '%breaker%' OR name LIKE '%fuse%' OR name LIKE '%safety%' OR name LIKE '%rccb%' OR name LIKE '%elcb%');

-- Smart Home
UPDATE products SET category_id = 7 WHERE category_id IS NULL AND (name LIKE '%smart%' OR name LIKE '%wifi%' OR name LIKE '%automation%');

-- Fans
UPDATE products SET category_id = 8 WHERE category_id IS NULL AND (name LIKE '%fan%' OR name LIKE '%exhaust%');

-- Water Heaters
UPDATE products SET category_id = 9 WHERE category_id IS NULL AND (name LIKE '%heater%' OR name LIKE '%geyser%' OR name LIKE '%water%' OR name LIKE '%solar%');