"use client"; // ✅ obligatoire pour les hooks et state

import { useEffect, useState } from "react";
import ProductCard from "./components/ProductCard";

const ProductsList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Appel vers notre API Next.js (proxy) → pas de CORS, clés API côté serveur uniquement
  const url = "/api/products";

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(url);
        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [url]);

  if (loading)
    return <p className="text-slate-400">Chargement des produits...</p>;
  if (error) return <p className="text-red-400">Erreur : {error}</p>;

  return (
    <section>
      <h2 className="mb-4 text-2xl font-semibold text-slate-100">Produits</h2>
      <ul className="grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ul>
    </section>
  );
};

export default ProductsList;
