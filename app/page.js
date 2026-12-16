import Link from "next/link";
import "./landing.css";

const masalah = ["Baca ulang berkali-kali, besoknya lupa.", "Meniru cara belajar teman, tapi tidak betah.", "Ujian makin dekat, bingung mulai dari mana."];
const manfaat = [
  ["Sekitar 2 menit", "Cukup 8 pertanyaan pilihan ganda."],
  ["Bisa langsung dicoba", "Kamu dapat 3 tips untuk sesi belajar berikutnya."],
  ["Tanpa akun", "Tidak perlu daftar atau pasang aplikasi."],
];
const langkah = [
  ["Jawab 8 pertanyaan", "Pilih yang paling mirip kebiasaanmu."],
  ["Isi nama dan email", "Cukup data contoh, tidak disimpan."],
  ["Lihat hasil", "Visual, auditori, atau kinestetik, lengkap dengan tips."],
];

export default function Home() {
  return (
    <div className="kopi">
      <main>
        <header>
          <p className="merek">BelajarPas</p>
          <h1>Belajar lama tapi <mark>gak nempel?</mark></h1>
          <p className="lead">Kenali cara belajar favoritmu lewat 8 pertanyaan singkat, lalu coba tips yang cocok.</p>
          <Link className="tombol" href="/kuis">Mulai Kuis</Link>
          <p className="kecil">Gratis · untuk siswa SMA dan mahasiswa</p>
        </header>

        <section className="catatan-kertas">
          <h2>Pernah begini?</h2>
          <ul>{masalah.map((m) => <li key={m}>{m}</li>)}</ul>
        </section>

        <section>
          <h2>Yang kamu dapat</h2>
          <div className="tempel">
            {manfaat.map(([j, i]) => <div key={j}><h3>{j}</h3><p>{i}</p></div>)}
          </div>
        </section>

        <section>
          <h2>Cara kerjanya</h2>
          <ol>{langkah.map(([j, i]) => <li key={j}><strong>{j}</strong><span>{i}</span></li>)}</ol>
        </section>

        <section className="ajakan">
          <h2>Siap kenalan dengan cara belajarmu?</h2>
          <Link className="tombol terang" href="/kuis">Cek Gaya Belajarku</Link>
        </section>

        <footer className="kecil">Hasil kuis menggambarkan preferensi, bukan diagnosis atau ukuran kemampuan. BelajarPas adalah produk fiktif untuk latihan.</footer>
      </main>
    </div>
  );
}
