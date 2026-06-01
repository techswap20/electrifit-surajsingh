-- Add sample category images
-- Update categories with image URLs

UPDATE categories SET image = 'http://localhost:8000/backend/uploads/categories/accessories.jpg' WHERE name = 'Accessories';
UPDATE categories SET image = 'http://localhost:8000/backend/uploads/categories/fans.jpg' WHERE name = 'Fans';
UPDATE categories SET image = 'http://localhost:8000/backend/uploads/categories/lighting.jpg' WHERE name = 'Lighting';
UPDATE categories SET image = 'http://localhost:8000/backend/uploads/categories/power-outlets.jpg' WHERE name = 'Power Outlets';
UPDATE categories SET image = 'http://localhost:8000/backend/uploads/categories/safety.jpg' WHERE name = 'Safety';
UPDATE categories SET image = 'http://localhost:8000/backend/uploads/categories/smart-home.jpg' WHERE name = 'Smart Home';
UPDATE categories SET image = 'http://localhost:8000/backend/uploads/categories/switches.jpg' WHERE name = 'Switches';
UPDATE categories SET image = 'http://localhost:8000/backend/uploads/categories/water-heaters.jpg' WHERE name = 'Water Heaters';
UPDATE categories SET image = 'http://localhost:8000/backend/uploads/categories/wiring.jpg' WHERE name = 'Wiring';
