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
        <div>
            <form onSubmit={handleSubmit} className="mt-8 rounded-2xl border border-pink-200 bg-white p-6 shadow-sm">
                <h2 className="text-xl font-semibold text-pink-700">Add a lipstick</h2>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-800">Name</label>
                        <input
                            id="name"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            className="mt-1 w-full rounded-lg border border-pink-200 px-3 py-2 focus:outline-2 focus:outline-pink-600"
                        />
                    </div>

                    <div>
                        <label htmlFor="shade" className="block text-sm font-medium text-gray-800">Shade</label>
                        <input
                            id="shade"
                            value={shade}
                            onChange={(event) => setShade(event.target.value)}
                            className="mt-1 w-full rounded-lg border border-pink-200 px-3 py-2 focus:ouline-2 focus:outline-pink-600"
                        />
                    </div>
                
                <div>
                    <label htmlFor="price" className="block text-sm font-medium text-gray-800">Price</label>
                    <input
                        id="price"
                        type="number"
                        min="0"
                        step="0.01"
                        value={price}
                        onChange={(event) => setPrice(event.target.value)}
                        className="mt-1 w-full rounded-lg border border-pink-200 px-3 py-2 focus:outline-pink-600 focus:outline-2"
                    />
                </div>

                <div>
                    <label htmlFor="brand" className="block text-sm font-medium text-gray-800">Brand</label>
                    <select
                        className="mt-1 w-full rounded-lg border border-pink-200 bg-white px-3 py-2 focus:outline-2 focus:outline-pink-600"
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
                </div>
            </div>
                {error && (
                    <p role="alert" className="mt-4 rounded-full bg-red-50 px-3 py-2 text-sm text-red-800">
                        {error}
                    </p>
                )}
                <button 
                    type="submit" className="mt-4 rounded-full bg-pink-700 px-5 py-2 font-semibold text-white hover:bg-pink-800 focus:outline-2 focus:outline-offset-2 focus:outline-pink-600">
                    Add lipstick
                </button>
            </form>
        </div>
    )
}

export default AddLipstickForm