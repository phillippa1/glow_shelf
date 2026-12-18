import { useState, useEffect } from "react";
import LipstickCard from "./LipstickCard";
import AddLipstickForm from "./AddLipstickForm";

function App() {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    fetch("http://localhost:8000/products")
    .then((response) => response.json())
    .then((data) => setProducts(data));
  }, []);

  function handleAdd(newLipstick) {
    setProducts([...products, newLipstick]);
  }

  return(
    <div>
      <h1>Glow Shelf</h1>
      {products.map((item) => (
        <LipstickCard key={item.id} brand={item.brand} name={item.name} shade={item.shade} price={item.price} />
      ))}
      <AddLipstickForm onAdd={handleAdd} />
    </div>
  )
}

export default App;