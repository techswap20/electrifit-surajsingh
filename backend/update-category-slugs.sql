-- Update category slugs to match common names
UPDATE categories SET slug = 'bulbs' WHERE name = 'Lighting';
UPDATE categories SET slug = 'switches' WHERE name = 'Switches';
UPDATE categories SET slug = 'sockets' WHERE name = 'Power Outlets';
UPDATE categories SET slug = 'wires' WHERE name = 'Wiring';
UPDATE categories SET slug = 'accessories' WHERE name = 'Accessories';
UPDATE categories SET slug = 'safety' WHERE name = 'Safety';
UPDATE categories SET slug = 'smart-home' WHERE name = 'Smart Home';
UPDATE categories SET slug = 'fans' WHERE name = 'Fans';
UPDATE categories SET slug = 'water-heaters' WHERE name = 'Water Heaters';