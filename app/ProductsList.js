"use client"; // ✅ obligatoire pour les hooks et state

import { useEffect, useState } from "react";
import { addToCart } from "./Cart";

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
          <li
            key={product.id}
            className="overflow-hidden rounded-lg border border-slate-600/50 bg-slate-800/50 transition hover:border-sky-500/50"
          >
            <div className="p-4">
              {product.images?.[0] && (
                <img
                  src={product.images[0].src}
                  alt={product.name}
                  className="mb-3 h-48 w-full rounded object-cover"
                />
              )}
              <h3 className="font-medium text-slate-100">{product.name}</h3>
              <p className="mt-1 text-slate-400">
                Prix : {parseFloat(product.price).toFixed(2)} €
              </p>
              <button
                onClick={() => addToCart(product)}
                className="mt-3 w-full rounded-lg bg-sky-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-sky-600"
              >
                Ajouter au panier
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default ProductsList;
