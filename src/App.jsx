import { useEffect, useState } from 'react';
import './App.css'
import { useFetch } from './hooks/useFetch';

const url = "http://localhost:3000/products";

function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  // 4 - custom hook e 5 - refactor post
  const { data: items } = useFetch(url);

  // 2 - Adicionando dados com React
  const handleSubmit = async (e) => {
    e.preventDefault();

    const product = {
      name,
      price: Number(price),
    };

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(product),
    });

    // 3 - carregamento dinâmico
    const addedProduct = await response.json();
    setProducts((prevProducts) => [...prevProducts, addedProduct]);

    setName("");
    setPrice("");
  }

  return (
    <>
      <div className="App">
        <h1>Requisições HTTP com React</h1>
        <ul>
          {items && items.map((product) => (
            <li key={product.id}>
              {product.name} - R$: {Number(product.price).toFixed(2)}</li>
          ))}
        </ul>
        <div className="add-product">
          <p>Adicionar produto:</p>
          <form onSubmit={handleSubmit}>
            <label>
              Nome:
              <input
                type="text"
                value={name}
                name="name"
                onChange={(e) => setName(e.target.value)}
              />
            </label>
            <label>
              Preço:
              <input
                type="number"
                value={price}
                name="price"
                onChange={(e) => setPrice(e.target.value)}
              />
            </label>
            <input type="submit" value="Criar" />
          </form>
        </div>
      </div>
    </>
  )
}

export default App
