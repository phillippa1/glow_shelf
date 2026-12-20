import { useState, useEffect } from "react";

function LipstickCard( { id, name, shade, brand, price, onDelete }) {
  const [count, setCount] = useState(0);

  return(
    <div className= "mt-6 bg-white px-4 py-10 rounded-lg shadow-md" >
      <h2> {brand} </h2>
      <p> {name} </p>
      <p> {shade} </p>
      <p> £{price.toFixed(2)} </p>
      <button onClick={() => setCount(count + 1)}>
        Worn {count} times
      </button>
      <button onClick={() => onDelete(id)}>
        Delete
      </button>
    </div>
  )
}

export default LipstickCard