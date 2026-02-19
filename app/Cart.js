"use client"; // ✅ obligatoire pour les hooks et state

import { useState } from "react";

let cartItems = [];

export const addToCart = (product) => {
  cartItems.push(product);
  console.log("Panier :", cartItems);
};

const Cart = () => {
  const [update, setUpdate] = useState(0);

  const refresh = () => setUpdate((u) => u + 1);

  return (
    <section className="rounded-lg border border-slate-600/50 bg-slate-800/50 p-6">
      <h2 className="mb-4 text-2xl font-semibold text-slate-100">Panier</h2>
      {cartItems.length === 0 ? (
        <p className="text-slate-400">Le panier est vide</p>
      ) : (
        <ul className="space-y-2">
          {cartItems.map((item, index) => (
            <li key={index} className="flex justify-between text-slate-300">
              <span>{item.name}</span>
              <span>
                {item.price} {item.currency}
              </span>
            </li>
          ))}
        </ul>
      )}
      {cartItems.length > 0 && (
        <button
          onClick={() => {
            cartItems = [];
            refresh();
          }}
          className="mt-4 rounded-lg border border-red-500/50 bg-transparent px-4 py-2 text-sm text-red-400 transition hover:bg-red-500/10"
        >
          Vider le panier
        </button>
      )}
    </section>
  );
};

export default Cart;
