-- Add variant_price column to product_variants table if it doesn't exist
ALTER TABLE product_variants ADD COLUMN variant_price DECIMAL(10, 2) DEFAULT 0.00;

-- Create an index for faster queries
CREATE INDEX idx_product_variant_price ON product_variants(product_id, variant_type, variant_price);
