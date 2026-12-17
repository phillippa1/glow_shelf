function LipstickCard( {name, shade}) {
  return(
    <div>
      <h2> {name} </h2>
      <p> {shade} </p>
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
        <LipstickCard key={item.id} name={item.name} shade={item.shade} />
      ))}
    </div>
  )
}

export default App;