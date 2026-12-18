function LipstickCard( {name, shade, brand, price}) {
  return(
    <div>
      <h2> {brand} </h2>
      <p> {name} </p>
      <p> {shade} </p>
      <p> £{price} </p>
    </div>
  )
}
const lipsticks =[
  { id: 1, brand: "MAC", name: "Matte Lipstick", shade: "Ruby Woo", price: 22.0 },
  { id: 2, brand: "Charlotte Tilbury", name: "Matte Revolution", shade: "Pillow Talk", price: 27.0 },
  { id: 3, brand: "Dior", name: "Rouge Dior", shade: "999", price: 38.0 },
];



function App() {
  return(
    <div>
      <h1>Glow Shelf</h1>
      {lipsticks.map((item) => (
        <LipstickCard key={item.id} brand={item.brand} name={item.name} shade={item.shade} price={item.price} />
      ))}
    </div>
  )
}

export default App;