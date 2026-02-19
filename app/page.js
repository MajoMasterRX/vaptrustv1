import ProductsList from "./ProductsList";
import Cart from "./Cart";

export default function Home() {
  return (
    <div className="space-y-10">
      <section>
        <h1 className="text-3xl font-bold text-slate-100">
          Mini Shop React + WooCommerce
        </h1>
        <p className="mt-2 text-slate-400">
          Bienvenue sur le mini shop de Vaptrust
        </p>
      </section>

      <ProductsList />
      <Cart />
    </div>
  );
}
