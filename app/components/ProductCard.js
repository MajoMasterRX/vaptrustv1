import Image from "next/image";
import { addToCart } from "../Cart";

export default function ProductCard({ product }) {
  return (
    <li className="overflow-hidden rounded-lg border border-slate-600/50 bg-slate-800/50 transition hover:border-sky-500/50">
      <div className="p-4">
        <Image
          src={product.images?.[0]?.src || "/placeholder.png"}
          alt={product.name}
          width={700}
          height={700}
          className="mb-3 h-48 w-full rounded object-cover"
        />
        <h3 className="font-medium text-slate-100">{product.name}</h3>
        <p className="mt-1 text-slate-400">
          Prix : {parseFloat(product.price).toFixed(2)} €
        </p>
        {product.on_sale && (
          <span className="bg-red-500 text-white text-xs px-2 py-1 rounded">
            Promo
          </span>
        )}
        <button
          onClick={() => addToCart(product)}
          className="mt-3 w-full rounded-lg bg-sky-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-sky-600"
        >
          Ajouter au panier
        </button>
      </div>
    </li>
  );
}
