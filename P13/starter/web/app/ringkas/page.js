"use client";
import { useRef, useState } from "react";

export default function Ringkas() {
  const [teks, setTeks] = useState("");
  const [hasil, setHasil] = useState(null);
  const [status, setStatus] = useState("");
  const [memuat, setMemuat] = useState(false);
  const pengendali = useRef(null);

  async function kirim(e) {
    e.preventDefault();
    setMemuat(true);
    setHasil(null);
    setStatus("AI sedang memproses, perkiraan 1 menit...");
    const controller = new AbortController();
    pengendali.current = controller;

    try {
      const res = await fetch("http://localhost:8000/ringkas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ teks }),
        signal: controller.signal,
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus(res.status === 502 ? "Layanan AI gagal. Coba lagi." : data.detail?.[0]?.msg || data.detail || "Input tidak valid.");
        return;
      }
      setHasil(data);
      setStatus("Selesai.");
    } catch (err) {
      setStatus(err.name === "AbortError" ? "Permintaan dibatalkan." : "Server tidak dapat dihubungi.");
    } finally {
      setMemuat(false);
      pengendali.current = null;
    }
  }

  function batal() {
    pengendali.current?.abort();
  }

  return (
    <main>
      <h1>Ringkas pengumuman</h1>
      <form onSubmit={kirim}>
        <textarea
          value={teks}
          onChange={(e) => setTeks(e.target.value)}
          minLength={50}
          maxLength={4800}
          rows={10}
          placeholder="Masukkan teks minimal 50 karakter"
        />
        <button type="submit" disabled={memuat || teks.length < 50}>Ringkas</button>
        <button type="button" onClick={batal} disabled={!memuat}>Batal</button>
      </form>
      <p>{status}</p>
      {hasil && (
        <section>
          <strong>Dibuat AI</strong>
          <label>
            Kategori
            <input value={hasil.kategori} onChange={(e) => setHasil({ ...hasil, kategori: e.target.value })} />
          </label>
          <label>
            Ringkasan
            <textarea value={hasil.poin.join("\n")} onChange={(e) => setHasil({ ...hasil, poin: e.target.value.split("\n") })} rows={6} />
          </label>
        </section>
      )}
    </main>
  );
}
