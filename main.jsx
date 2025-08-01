//index

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);


//service

export function getCatalog() {
  return [
    {
      id: 1,
      title: "Wireless Headphones",
      image: "https://via.placeholder.com/200x150.png?text=Headphones"
    },
    {
      id: 2,
      title: "Smart Watch",
      image: "https://via.placeholder.com/200x150.png?text=Smart+Watch"
    },
    {
      id: 3,
      title: "Gaming Mouse",
      image: "https://via.placeholder.com/200x150.png?text=Gaming+Mouse"
    },
    {
      id: 4,
      title: "Mechanical Keyboard",
      image: "https://via.placeholder.com/200x150.png?text=Keyboard"
    }
  ];
}

//product

import React from "react";
import "./Product.css";

function Product({ product }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} className="product-image" />
      <h3 className="product-title">{product.title}</h3>
    </div>
  );
}

export default Product;

//catalog

import React, { useState, useEffect } from "react";
import { getCatalog } from "../services/catalogService";
import Product from "./Product";
import "./Catalog.css";

function Catalog() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const data = getCatalog();
    setProducts(data);
  }, []);

  return (
    <div className="catalog-container">
      <h2 className="catalog-title">Product Catalog</h2>
      <div className="catalog-grid">
        {products.map(product => (
          <Product key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Catalog;

//app

import React from "react";
import Catalog from "./components/Catalog";
import "./App.css";

function App() {
  return (
    <div className="app">
      <header className="store-header">
        <h1>My Online Store</h1>
      </header>
      <Catalog />
    </div>
  );
}

export default App;