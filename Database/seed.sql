-- Categories (only Makeup is used for now; the rest are ready for later)
INSERT INTO categories (name) VALUES
    ('Makeup'),
    ('Skincare'),
    ('Haircare'),
    ('Fragrance');

-- Brands
INSERT INTO brands (name) VALUES
    ('MAC'),                -- id 1
    ('Charlotte Tilbury'),  -- id 2
    ('Rimmel'),             -- id 3
    ('Maybelline'),         -- id 4
    ('NARS'),               -- id 5
    ('Fenty Beauty'),       -- id 6
    ('Dior'),               -- id 7
    ('e.l.f.');             -- id 8

-- Products: price, brand, category (1 = Makeup)
INSERT INTO products (price, brand_id, category_id) VALUES
    (22.00, 1, 1),   -- id 1
    (27.00, 2, 1),   -- id 2
    ( 5.99, 3, 1),   -- id 3
    (10.99, 4, 1),   -- id 4
    (27.00, 5, 1),   -- id 5
    (23.00, 6, 1),   -- id 6
    (38.00, 7, 1),   -- id 7
    ( 9.00, 8, 1);   -- id 8

-- Lipsticks: one row per product
INSERT INTO lipsticks (name, shade, product_id) VALUES
    ('Matte Lipstick',        'Ruby Woo',        1),
    ('Matte Revolution',      'Pillow Talk',     2),
    ('Lasting Finish',        'Heather Shimmer', 3),
    ('SuperStay Matte Ink',   'Lover',           4),
    ('Powermatte Lipstick',   'Dragon Girl',     5),
    ('Stunna Lip Paint',      'Uncensored',      6),
    ('Rouge Dior',            '999',             7),
    ('O Face Satin Lipstick', 'Dirty Talk',      8);