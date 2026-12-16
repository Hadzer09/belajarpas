"use client";

import { useEffect, useState } from "react";

export default function TemaSwitch() {
  const [tema, setTema] = useState("laut");
  useEffect(() => {
    try { setTema(localStorage.getItem("tema") || "laut"); } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.dataset.tema = tema;
  }, [tema]);

  function pilih(t) {
    setTema(t);
    try { localStorage.setItem("tema", t); } catch {}
  }

  return (
    <div className="tema" role="group" aria-label="Pilih tema">
      {["laut", "hutan"].map((t) => (
        <button key={t} aria-pressed={tema === t} onClick={() => pilih(t)}>{t === "laut" ? "Laut" : "Hutan"}</button>
      ))}
    </div>
  );
}
