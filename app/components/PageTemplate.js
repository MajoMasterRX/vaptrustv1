/**
 * Template de page réutilisable.
 * Utilisation : <PageTemplate title="Mon titre" subtitle="Sous-titre optionnel">{children}</PageTemplate>
 */
export default function PageTemplate({ title, subtitle, children }) {
  return (
    <div className="space-y-8">
      {(title || subtitle) && (
        <header>
          {title && (
            <h1 className="text-3xl font-bold text-slate-100">{title}</h1>
          )}
          {subtitle && (
            <p className="mt-2 text-slate-400">{subtitle}</p>
          )}
        </header>
      )}
      <div>{children}</div>
    </div>
  );
}
