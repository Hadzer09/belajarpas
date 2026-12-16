"use client";

import { useState } from "react";
import Link from "next/link";
import { questions, results, hitungHasil } from "../../lib/quiz";
import TemaSwitch from "../components/TemaSwitch";
import { Sprite, PixelText } from "../components/Pixel";

const URUTAN = [["V", "A", "K"], ["A", "K", "V"], ["K", "V", "A"]];

export default function Kuis() {
  const [jawaban, setJawaban] = useState([]);
  const [nomor, setNomor] = useState(0);
  const [tahap, setTahap] = useState("kuis"); // kuis | form | hasil
  const [form, setForm] = useState({ nama: "", email: "" });
  const [error, setError] = useState("");

  function pilih(tipe) {
    const baru = [...jawaban];
    baru[nomor] = tipe;
    setJawaban(baru);
    if (nomor < questions.length - 1) setNomor(nomor + 1);
    else setTahap("form");
  }

  function kirim(e) {
    e.preventDefault();
    if (!form.nama.trim()) return setError("Nama belum diisi.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return setError("Format email belum benar, contoh: kamu@email.com");
    setError("");
    setTahap("hasil");
  }

  function ulang() {
    setJawaban([]);
    setNomor(0);
    setTahap("kuis");
  }

  let isi;
  if (tahap === "kuis") {
    const soal = questions[nomor];
    isi = (
      <>
        <p className="lv">SOAL {nomor + 1}/{questions.length}</p>
        <div className="bar" aria-hidden="true">
          {questions.map((_, i) => <i key={i} className={i <= nomor ? "isi" : ""} />)}
        </div>
        <h1 className="soal">{soal.q}</h1>
        {URUTAN[nomor % 3].map((t, i) => (
          <button key={nomor + t} className={jawaban[nomor] === t ? "opsi aktif" : "opsi"} onClick={() => pilih(t)}>
            <b>{"ABC"[i]}</b><span>{soal[t]}</span>
          </button>
        ))}
        {nomor > 0 && <button className="link" onClick={() => setNomor(nomor - 1)}>← Sebelumnya</button>}
      </>
    );
  } else if (tahap === "form") {
    isi = (
      <form onSubmit={kirim} noValidate>
        <div className="tengah">
          <Sprite nama="buku" size={96} className="lompat" />
          <h1><PixelText text="Misi selesai!" /></h1>
        </div>
        <p>Isi dulu nama dan email. Ini demo: datanya tidak dikirim dan tidak disimpan, jadi boleh pakai data contoh.</p>
        <label>Nama
          <input value={form.nama} onChange={(e) => setForm({ ...form, nama: e.target.value })} autoComplete="name" />
        </label>
        <label>Email
          <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" />
        </label>
        {error && <p className="error" role="alert">{error}</p>}
        <button className="btn" type="submit">Buka Karakterku</button>
        <button className="link" type="button" onClick={() => setTahap("kuis")}>← Ubah jawaban</button>
      </form>
    );
  } else {
    const { tipe, skor, seri } = hitungHasil(jawaban);
    const h = results[tipe];
    isi = (
      <>
        <p className="kecil">Hasil untuk {form.nama.trim()}</p>
        <div className="tengah">
          <Sprite nama={tipe} size={120} className="lompat" />
          <p className="lv">KARAKTER TERBUKA</p>
          <h1><PixelText text={h.nama} size={5} /></h1>
          <p>{h.ringkas}</p>
        </div>
        {seri.length > 0 && <p className="catatan">Skormu seimbang dengan {seri.map((t) => results[t].nama).join(" dan ")}. Coba juga gabungkan caranya.</p>}
        {Object.keys(skor).map((t) => (
          <div className="skor" key={t}>
            <span>{results[t].nama}</span>
            <div className="bar" aria-hidden="true">
              {questions.map((_, i) => <i key={i} className={i < skor[t] ? "isi" : ""} />)}
            </div>
            <span>{skor[t]}/{questions.length}</span>
          </div>
        ))}
        <h2><PixelText text="Item didapat" size={3} /></h2>
        <ul>{h.tips.map((t) => <li key={t}>{t}</li>)}</ul>
        <p className="kecil">Ini gambaran preferensi, bukan diagnosis. Penelitian belum membuktikan bahwa belajar sesuai “gaya” membuat nilai naik, jadi tetap coba cara lain, terutama latihan soal.</p>
        <button className="btn" onClick={ulang}>↻ Main Lagi</button>
      </>
    );
  }

  return (
    <main className="wrap sempit">
      <TemaSwitch />
      <Link className="brand" href="/">← BelajarPas</Link>
      <div className="kotak">{isi}</div>
    </main>
  );
}
