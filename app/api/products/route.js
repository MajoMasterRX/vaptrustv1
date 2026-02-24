import { NextResponse } from "next/server";

/**
 * Route API Next.js : proxy vers l'API WooCommerce.
 * Appelée côté serveur → pas de CORS, et les clés API ne sont jamais exposées au navigateur.
 */
export async function GET() {
  const base = process.env.WORDPRESS_URL;
  const key = process.env.WC_CONSUMER_KEY;
  const secret = process.env.WC_CONSUMER_SECRET;

  if (!base || !key || !secret) {
    return NextResponse.json(
      {
        error:
          "Configuration WordPress manquante (WORDPRESS_URL, WC_CONSUMER_KEY, WC_CONSUMER_SECRET)",
      },
      { status: 500 },
    );
  }

  const url = `${base.replace(/\/$/, "")}/wp-json/wc/v3/products`;

  // WooCommerce accepte Basic Auth ou query string. En local, Basic Auth évite souvent le 401
  // (plugins de sécu, serveur qui filtre les query params, etc.)
  const auth = Buffer.from(`${key}:${secret}`, "utf-8").toString("base64");

  try {
    const res = await fetch(url, {
      headers: {
        Authorization: `Basic ${auth}`,
      },
      next: {},
    });

    if (!res.ok) {
      let details;
      try {
        details = await res.json();
      } catch {
        details = await res.text();
      }
      // En 401, WooCommerce renvoie souvent un JSON avec "code" et "message"
      return NextResponse.json(
        {
          error: `WordPress API error: ${res.status}`,
          details,
          hint:
            res.status === 401
              ? "Vérifiez les clés WooCommerce (Réglages > Avancé > REST API), utilisez Basic Auth (déjà activé ici) et qu’aucun plugin ne bloque l’API."
              : undefined,
        },
        { status: res.status },
      );
    }

    const data = await res.json();

    // Remplace les URLs internes Docker par l'URL publique
    const fixed = data.map((product) => ({
      ...product,
      images: product.images.map((img) => ({
        ...img,
        src: img.src.replace("http://vaptrust", "https://vaptrust.com"),
      })),
    }));

    return NextResponse.json(fixed);
  } catch (err) {
    console.error("Erreur fetch WordPress:", err);
    return NextResponse.json(
      {
        error: "Impossible de joindre l'API WordPress",
        message: err.message,
        hint: "Vérifiez que WordPress tourne et que WORDPRESS_URL dans .env.local est correct (ex: http://vaptrust ou http://localhost:8080).",
      },
      { status: 502 },
    );
  }
}
