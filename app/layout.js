import "./globals.css";

export const metadata = {
  title: "BelajarPas — Kuis Gaya Belajar",
  description: "8 pertanyaan singkat untuk menemukan cara belajar yang bisa kamu coba.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
