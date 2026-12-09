// TODO 1.1: komponen KartuMatkul({ kode, nama, sks }) berupa <article> bergaya kartu.module.css
import style from "./kartu.module.css";

export default function KartuMatkul({ kode, nama, sks }) {
  return (
    <div className={style.kartu}>
      <h2>{nama}</h2>
      <p>{kode}</p>
      <p>{sks} SKS</p>
    </div>
  );
}