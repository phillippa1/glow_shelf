CREATE TABLE brands(
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL UNIQUE
);

CREATE TABLE categories(
    id  SERIAL PRIMARY KEY,
    name TEXT NOT NULL UNIQUE
);

CREATE TABLE products(
    id SERIAL PRIMARY KEY,
    price NUMERIC(8,2),
    brand_id INTEGER NOT NULL REFERENCES brands(id),
    category_id INTEGER NOT NULL REFERENCES categories(id)
);

CREATE TABLE lipsticks(
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    shade TEXT,
    product_id INTEGER NOT NULL REFERENCES products(id)
);