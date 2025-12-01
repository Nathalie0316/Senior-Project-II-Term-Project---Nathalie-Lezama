CREATE DATABASE IF NOT EXISTS productdb;
USE productdb;

CREATE TABLE IF NOT EXISTS products (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(150),
    price DECIMAL(10,2),
    description TEXT,
    category VARCHAR(100),
    image LONGBLOB
);

INSERT INTO products (name, price, description, category, image)
VALUES
('Hydrating Face Serum', 24.99, 'Lightweight serum with hyaluronic acid for deep hydration.', 'Skincare', NULL),
('Matte Liquid Lipstick', 14.50, 'Long-lasting matte formula with intense pigment.', 'Makeup', NULL),
('Vitamin C Facial Cleanser', 12.99, 'Brightening gel cleanser infused with Vitamin C.', 'Skincare', NULL),
('Nourishing Hair Mask', 18.75, 'Deep-repair mask enriched with keratin and argan oil.', 'Haircare', NULL),
('Lavender Body Lotion', 9.99, 'Soothing body lotion with natural lavender extract.', 'Body Care', NULL);