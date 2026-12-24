from fastapi.testclient import TestClient

from main import app

client = TestClient(app)

def test_hello():
    response = client.get("/")

    assert response.status_code == 200

def test_list_products():
    response = client.get("/products")

    assert response.status_code == 200
    assert len(response.json()) > 0

def test_missing_product_returns_404():
    response = client.get("/products/999999999")

    assert response.status_code == 404

def test_add_product_with_negative_price_is_rejected():
    response = client.post(
        "/products",
        json={ 
            "name" : "test",
            "shade" : "test s",
            "price" : "-5",
            "brand_id" : 1,
            "category_id" : 1,
        }     ,           
    )

    assert response.status_code == 422