import { useState } from "react";
import dataResep from "./data/ResepMasakan.json";

export default function AIRecipeGenerator() {
  const [bahan, setBahan] = useState("");
  const [resep, setResep] = useState(null);
  const [error, setError] = useState("");

  const generateResep = () => {
    const input = bahan.toLowerCase().trim();

    if (!input) {
      setError("⚠️ Silakan masukkan bahan terlebih dahulu");
      setResep(null);
      return;
    }

    if (!dataResep[input]) {
      setError(`❌ Resep dengan bahan "${input}" tidak ditemukan`);
      setResep(null);
      return;
    }

    setError("");
    setResep(dataResep[input]);
  };

  return (
    <div style={{ maxWidth: 700, margin: "40px auto", fontFamily: "Arial" }}>
      <h1>AI Recipe Generator</h1>

      <input
        type="text"
        placeholder="Masukkan bahan utama (contoh: ayam)"
        value={bahan}
        onChange={(e) => setBahan(e.target.value)}
        style={{
          width: "100%",
          padding: 12,
          fontSize: 16,
          marginBottom: 15,
        }}
      />

      <button
        onClick={generateResep}
        style={{
          width: "100%",
          padding: 14,
          backgroundColor: "#ff7a18",
          color: "white",
          fontSize: 16,
          border: "none",
          borderRadius: 6,
          cursor: "pointer",
        }}
      >
        Generate Resep
      </button>

      {error && (
        <p style={{ color: "red", marginTop: 15 }}>
          {error}
        </p>
      )}

      {resep && (
        <div style={{ marginTop: 30 }}>
          <h2>{resep.nama_resep}</h2>

          <h3>Bahan:</h3>
          <ul>
            {resep.bahan.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>

          <h3>Langkah:</h3>
          <ol>
            {resep.langkah.map((l, i) => (
              <li key={i}>{l}</li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
