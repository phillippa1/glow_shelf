import { useState, useEffect } from "react";

function AddLipstickForm( {onAdd} ) {
    const [name, setName] = useState("");
    const [shade, setShade] = useState("");
    const [price, setPrice] = useState("");
    const [brandId, setBrandId] = useState("");
    const [error, setError] = useState("");

    const [brands, setBrands] = useState([]);
    useEffect(() => {
    fetch("http://localhost:8000/brands")
    .then((response) => response.json())
    .then((data) => setBrands(data));
  }, []);

  function handleSubmit(event){
    event.preventDefault();

    const newLipstick = {
        name: name,
        shade: shade,
        price: Number(price),
        brand_id: Number(brandId),
        category_id: 1,
    };

    fetch("http://localhost:8000/products", {
        method: "POST",
        headers: {"Content-Type": "application/json" },
        body: JSON.stringify(newLipstick),
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error("Request failed!");
            }
            return response.json();
        })

        .then((data) => {
            onAdd(data);
            setName("");
            setShade("");
            setPrice("");
            setBrandId("");
            setError("");
        })
        .catch(() => {
            setError ("Couldn't add that lipstick. Check every field is filled in and try again.")
        })
  }

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="name">Name</label>
            <input
                id="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
            />
            <label htmlFor="shade">Shade</label>
            <input
                id="shade"
                value={shade}
                onChange={(event) => setShade(event.target.value)}
            />
            <label htmlFor="price">Price</label>
            <input
                id="price"
                type="number"
                min="0"
                step="0.01"
                value={price}
                onChange={(event) => setPrice(event.target.value)}
            />
            <label htmlFor="brand">Brand</label>
            <select
                id="brand"
                value={brandId}
                onChange={(event) => setBrandId(event.target.value)}
            >
                <option value="">Choose a brand</option>
                {brands.map((item) => (
                    <option key={item.id} value={item.id}>
                        {item.brand}
                    </option>
                ))}
            </select>
            {error && <p role="alert">{error}</p>}
            <button type="submit">Add lipstick</button>
            <p>Adding: {name} in {shade}, with price {price} and brand {brandId} </p>
        </form>
    )
}

export default AddLipstickForm