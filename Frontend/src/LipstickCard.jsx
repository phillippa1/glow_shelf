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

export default LipstickCard