import { useState, useEffect } from "react";

function LipstickCard( {name, shade, brand, price}) {
  const [count, setCount] = useState(0);

  return(
    <div>
      <h2> {brand} </h2>
      <p> {name} </p>
      <p> {shade} </p>
      <p> £{price.toFixed(2)} </p>
      <button onClick={() => setCount(count + 1)}>
        Worn {count} times
      </button>
    </div>
  )
}

function App() {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    fetch("http://localhost:8000/products")
    .then((response) => response.json())
    .then((data) => setProducts(data));
  }, []);

  return(
    <div>
      <h1>Glow Shelf</h1>
      {products.map((item) => (
        <LipstickCard key={item.id} brand={item.brand} name={item.name} shade={item.shade} price={item.price} />
      ))}
    </div>
  )
}

export default App;