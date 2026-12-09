// TODO 1.2: tampilkan 3 + (A mod 3) KartuMatkul dengan map dan key
// TODO 2: tombol Ambil mata kuliah, total SKS di atas, batas 20 + B SKS (butuh "use client")
// TODO 3: ganti array tetap dengan data dari /matkul.json (useEffect, teks memuat, pesan gagal)
import KartuMatkul from "../components/KartuMatkul";

const matkul = [
  { kode: "IF25-22014", nama: "Pengembangan Aplikasi Web", sks: 3 },
  { kode: "IF25-22017", nama: "Pengembangan Aplikasi Mobile", sks: 3 },
  { kode: "IF25-21012", nama: "Basis Data", sks: 3 },
  { kode: "IF25-21020", nama: "Jaringan Komputer", sks: 3 },
  { kode: "IF25-21030", nama: "Kecerdasan Buatan", sks: 3 },
];

export default function Beranda() {
  return (
    <main>
      <h1>Mata Kuliah</h1>

      {matkul.map((item) => (
        <KartuMatkul
          key={item.kode}
          kode={item.kode}
          nama={item.nama}
          sks={item.sks}
        />
      ))}
    </main>
  );
}