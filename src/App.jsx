import { useEffect, useState } from 'react';
import './App.css'

const url = "http://localhost:3000/products";

function App() {
  const [products, setProducts] = useState([]);

  // 1 - resgatando dados
  useEffect(() => {
    async function fetchData() {
      const response = await fetch(url);
      const data = await response.json();
      setProducts(data);
    }
    fetchData();
  }, []);

  return (
    <>
      <div className="App">
        <h1>Requisições HTTP com React</h1>
        <ul>
          {products.map((product) => (
            <li key={product.id}>{
              product.name} -R$: {product.price.toFixed(2)}</li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default App
