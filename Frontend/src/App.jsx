import { useState, useEffect } from "react";
import LipstickCard from "./LipstickCard";
import AddLipstickForm from "./AddLipstickForm";

function App() {
  const [products, setProducts] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState("");
  const brandNames = [...new Set(products.map((item) => item.brand))].sort();
  const shownProducts = products.filter(
                    (item) => selectedBrand === "" || item.brand === selectedBrand);
  useEffect(() => {
    fetch("http://localhost:8000/products")
    .then((response) => response.json())
    .then((data) => setProducts(data));
  }, []);

  function handleAdd(newLipstick) {
    setProducts([...products, newLipstick]);
  }

  function handleDelete(id) {
    fetch(`http://localhost:8000/products/${id}`, {method: "DELETE"})
    .then((response) => {
      if (!response.ok) {
        throw new Error("Delete Failed");
      }
      setProducts(products.filter((item) => item.id !== id));
    });
  }

  return(
    <div>
      <h1 className="text-4xl font-bold text-pink-400">Glow Shelf</h1>
      <label htmlFor="brand-filter">Show</label>
      <select
          id="brand-filter"
          value={selectedBrand}
          onChange={(event) => setSelectedBrand(event.target.value)}
      >
          <option value="">All Brands</option>
          {brandNames.map((name) => (
              <option key={name} value={name}>
                  {name}
              </option>
          ))}
      </select>
      {shownProducts.map((item) => (
        <LipstickCard key={item.id} id={item.id} brand={item.brand} name={item.name} shade={item.shade} price={item.price} onDelete={handleDelete} />
      ))}
      <AddLipstickForm onAdd={handleAdd} />
    </div>
  )
}

export default App;