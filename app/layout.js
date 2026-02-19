import "./globals.css";

export const metadata = {
  title: "Mini Shop",
  description: "Mini Shop React + WooCommerce",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className="flex min-h-screen flex-col">
        <header className="border-b border-slate-600/50 bg-slate-800/80 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
            <a href="/" className="text-xl font-semibold text-sky-400">
              Mini Shop
            </a>
            <nav className="flex gap-6">
              <a
                href="/"
                className="text-slate-300 transition hover:text-sky-400"
              >
                Accueil
              </a>
              <a
                href="/"
                className="text-slate-300 transition hover:text-sky-400"
              >
                Produits
              </a>
              <a
                href="/"
                className="text-slate-300 transition hover:text-sky-400"
              >
                Panier
              </a>
            </nav>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
          {children}
        </main>

        <footer className="border-t border-slate-600/50 bg-slate-800/50 py-6">
          <div className="mx-auto max-w-6xl px-4 text-center text-sm text-slate-400">
            © {new Date().getFullYear()} Mini Shop — React + WooCommerce
          </div>
        </footer>
      </body>
    </html>
  );
}
