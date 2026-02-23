import { headers } from "next/headers";

export default async function MaintenancePage() {
  return (
    <main
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        width: "100vw",
        fontFamily: "sans-serif",
        background: "#0f0f0f",
        color: "#fff",
        textAlign: "center",
        padding: "2rem",
        margin: 0,
        position: "fixed",
        top: 0,
        left: 0,
      }}
    >
      <h1 style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>
        🔧 Site en maintenance
      </h1>
      <p style={{ fontSize: "1.2rem", color: "#aaa", maxWidth: "500px" }}>
        Nous effectuons des améliorations. Nous serons de retour très bientôt.
      </p>
    </main>
  );
}
