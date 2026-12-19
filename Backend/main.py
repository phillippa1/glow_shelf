from decimal import Decimal

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from sqlalchemy import text

from database import engine

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"]
)


PRODUCT_QUERY = """
    SELECT p.id, b.name AS brand, l.name, l.shade, p.price
    FROM products p
    JOIN brands b ON b.id = p.brand_id
    JOIN lipsticks l ON l.product_id = p.id
"""

class LipstickIn(BaseModel):
    name: str = Field(min_length=1)
    shade: str = Field(min_length=1)
    price: Decimal = Field(ge=0)
    brand_id: int
    category_id: int

@app.get("/")
def hello():
    return {"message" : "Hello from Glow Shelf and Pippa!"}

@app.get("/products")
def list_products():
    query = text("""
        SELECT p.id, b.name AS brand, l.name, l.shade, p.price
        FROM products p
        JOIN brands b ON b.id = p.brand_id
        JOIN lipsticks l ON l.product_id = p.id
        ORDER BY p.id
    """)
    with engine.connect() as connection:
        rows = connection.execute(query).mappings().all()

    return [dict(row) for row in rows]

@app.get("/products/{product_id}")
def get_product(product_id: int):
    query = text(PRODUCT_QUERY + " WHERE p.id = :id")

    with engine.connect() as connection:
        # from dictionary - protects from SQL injection
        row = connection.execute(query, {"id" : product_id}).mappings().first()

    if row is None:
        raise HTTPException(status_code=404, detail="Product not found")

    return dict(row)

@app.post("/products", status_code=201)
def add_product(lipstick: LipstickIn):
    with engine.begin() as connection:
        product_id = connection.execute(
            text("""
                INSERT INTO products (price, brand_id, category_id)
                VALUES (:price, :brand_id, :category_id)
                RETURNING id
            """),
            {
                "price": lipstick.price,
                "brand_id": lipstick.brand_id,
                "category_id": lipstick.category_id,
            },
        ).scalar_one()

        connection.execute(
            text("""
                INSERT INTO lipsticks (name, shade, product_id)
                VALUES (:name, :shade, :product_id)
            """),
            {"name": lipstick.name, "shade": lipstick.shade, "product_id": product_id},

        )
    
    return get_product(product_id)

@app.put("/products/{product_id}")
def update_product(product_id: int, lipstick: LipstickIn):
    with engine.begin() as connection:
        result = connection.exeute(
            text("""
                UPDATE products
                SET price =:price, brand_id = brand_id, category_id = :category_id
                WHERE id = :id
            """),
            {
                "price" : lipstick.price,
                "brand_id" : lipstick.brand_id,
                "category_id" : lipstick.category_id,
                "id" : product_id,
            },
        )

        if result.rowcount == 0:
            raise HTTPException(status_code=404, detail="Product not found")

        connection.execute(
            text("""
                UPDATE lipsticks
                SET name = :name, shade = :shade
                WHERE product_id = :id
            """),
            {"name": lipstick.name, "shade" : lipstick.shade, "id" : product_id}
        )

    return get_product(product_id)

@app.delete("/products/{product_id}", status_code= 204)
def delete_product(product_id: int):
    with engine.begin() as connection:
        connection.execute(
            text("DELETE FROM lipsticks WHERE product_id = :id"),
            {"id": product_id},
        )
        result = connection.execute(
            text("DELETE FROM products WHERE id = :id"),
            {"id": product_id},
        )

        if result.rowcount == 0:
            raise HTTPException(status_code=404, detail="Product not found")


@app.get("/brands")
def list_brands():
    query = text("""
        SELECT b.id, b.name AS brand
        FROM brands b
        ORDER BY b.name
    """)

    with engine.connect() as connection:
        rows = connection.execute(query).mappings().all()

    return [dict(row) for row in rows]

# build get categories
@app.get("/categories")
def list_categories():
    query = text("""
        SELECT c.id, c.name AS category
        FROM categories c
        ORDER BY c.name
    """)

    with engine.connect() as connection:
        rows = connection.execute(query).mappings().all()

    return [dict(row) for row in rows]