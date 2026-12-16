// V = visual, A = auditori, K = kinestetik
export const questions = [
  { q: "Saat belajar materi baru, kamu paling cepat paham kalau…", V: "Lihat diagram, gambar, atau video", A: "Dengar orang menjelaskan", K: "Langsung coba atau praktik" },
  { q: "Menjelang ujian, cara belajarmu biasanya…", V: "Bikin mind map atau mewarnai catatan", A: "Membaca keras atau diskusi bareng teman", K: "Mengerjakan banyak latihan soal" },
  { q: "Waktu guru atau dosen menerangkan, kamu lebih memperhatikan…", V: "Tulisan dan gambar di slide", A: "Suara dan cara bicaranya", K: "Contoh kasus atau demonstrasi" },
  { q: "Kamu paling mudah mengingat…", V: "Wajah, warna, dan letak sesuatu", A: "Nama, lagu, dan percakapan", K: "Hal yang pernah kamu lakukan sendiri" },
  { q: "Mau pakai aplikasi baru, kamu akan…", V: "Lihat tangkapan layar atau panduan bergambar", A: "Minta teman menjelaskan", K: "Langsung klik-klik saja" },
  { q: "Kalau bosan di kelas, kamu cenderung…", V: "Menggambar atau coret-coret", A: "Mengobrol atau bersenandung", K: "Menggerakkan kaki atau memainkan pulpen" },
  { q: "Menghafal istilah sulit paling enak dengan…", V: "Kartu berwarna dan simbol", A: "Diucapkan berulang atau dibuat lagu", K: "Ditulis berkali-kali sambil bergerak" },
  { q: "Tugas kelompok favoritmu adalah…", V: "Mendesain poster atau slide", A: "Presentasi dan diskusi", K: "Membuat model atau eksperimen" },
];

export const results = {
  V: { nama: "Visual", ringkas: "Kamu cenderung memilih belajar lewat gambar, warna, dan susunan.", tips: ["Ubah catatan jadi mind map atau diagram alur.", "Pakai 2–3 warna stabilo dengan arti yang tetap.", "Tutup buku, lalu gambar ulang diagramnya dari ingatan."] },
  A: { nama: "Auditori", ringkas: "Kamu cenderung memilih belajar lewat suara dan percakapan.", tips: ["Jelaskan materi dengan suara keras, seolah mengajar teman.", "Rekam rangkumanmu, lalu dengarkan di perjalanan.", "Buat kelompok diskusi dan saling lempar pertanyaan."] },
  K: { nama: "Kinestetik", ringkas: "Kamu cenderung memilih belajar lewat praktik dan gerak.", tips: ["Mulai dari latihan soal, baru cek teorinya.", "Belajar 25 menit, lalu bergerak 5 menit.", "Buat contoh nyata atau simulasi dari konsep yang dipelajari."] },
};

// answers: array 'V' | 'A' | 'K'. Seri: menang tipe yang dipilih paling akhir.
export function hitungHasil(answers) {
  const skor = { V: 0, A: 0, K: 0 };
  answers.forEach((a) => (skor[a] += 1));
  const max = Math.max(skor.V, skor.A, skor.K);
  const teratas = Object.keys(skor).filter((t) => skor[t] === max);
  const tipe = [...answers].reverse().find((a) => teratas.includes(a));
  return { tipe, skor, seri: teratas.filter((t) => t !== tipe) };
}
