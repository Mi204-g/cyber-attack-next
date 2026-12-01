"use client";

import Link from "next/link";

export default function GamePage() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#070b16",
      color: "#00e5ff",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "Arial, sans-serif",
      textAlign: "center",
    }}>
      <h1 style={{ fontSize: "48px" }}>CYBER ATTACK</h1>
      <h2>MISSION 01 — SYSTEM BREACH</h2>
      <p style={{ color: "#fff" }}>
        Prépare-toi à défendre le réseau !
      </p>

      <Link href="/" style={{
        marginTop: "25px",
        padding: "14px 25px",
        background: "#00e5ff",
        color: "#07101c",
        textDecoration: "none",
        fontWeight: "bold",
        borderRadius: "6px",
      }}>
        RETOUR À L'ACCUEIL
      </Link>
    </main>
  );
}