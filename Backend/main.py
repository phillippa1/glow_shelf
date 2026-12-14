from fastapi import FastAPI
from sqlalchemy import engine

from database import engine

app = FastAPI()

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