// Gambar dan huruf pixel digambar sendiri dengan SVG, jadi tidak perlu font atau file gambar.
const WARNA = { "#": "var(--c4)", o: "var(--c3)", "+": "var(--c2)", w: "var(--c1)" };

const SPRITES = {
  buku: ["..##########..", ".#oooooooooo#.", ".#o++++++++o#.", ".#o+w#++w#+o#.", ".#o+##++##+o#.", ".#o++++++++o#.", ".#o++#++#++o#.", ".#o+++##+++o#.", ".#oooooooooo#.", ".#wwwwwwwwww#.", "..##########..", "...##....##..."],
  V: ["............", "....####....", "..##wwww##..", ".#www++www#.", "#www+##+www#", "#www+##+www#", ".#www++www#.", "..##wwww##..", "....####....", "............"],
  A: ["....####....", "..##oooo##..", ".#oo####oo#.", ".#o#....#o#.", "##o#....#o##", "#++#....#++#", "#++#....#++#", "#++#....#++#", ".##......##.", "............"],
  K: [".......###..", "......####..", ".....####...", "....####....", "...########.", "..########..", ".....####...", "....####....", "...###......", "...##......."],
};

export function Sprite({ nama, size = 96, className = "" }) {
  const g = SPRITES[nama];
  return (
    <svg className={"sprite " + className} width={size} viewBox={`0 0 ${g[0].length} ${g.length}`} shapeRendering="crispEdges" aria-hidden="true">
      {g.flatMap((baris, y) => [...baris].map((c, x) => WARNA[c] && <rect key={x + "-" + y} x={x} y={y} width="1.02" height="1.02" fill={WARNA[c]} />))}
    </svg>
  );
}

// Huruf 5x7: tiap angka adalah satu baris (bit).
const HURUF = {
  A: [14,17,17,31,17,17,17], B: [30,17,17,30,17,17,30], C: [14,17,16,16,16,17,14], D: [30,17,17,17,17,17,30],
  E: [31,16,16,30,16,16,31], F: [31,16,16,30,16,16,16], G: [14,17,16,23,17,17,15], H: [17,17,17,31,17,17,17],
  I: [14,4,4,4,4,4,14], J: [7,2,2,2,2,18,12], K: [17,18,20,24,20,18,17], L: [16,16,16,16,16,16,31],
  M: [17,27,21,21,17,17,17], N: [17,25,25,21,19,19,17], O: [14,17,17,17,17,17,14], P: [30,17,17,30,16,16,16],
  Q: [14,17,17,17,21,18,13], R: [30,17,17,30,20,18,17], S: [15,16,16,14,1,1,30], T: [31,4,4,4,4,4,4],
  U: [17,17,17,17,17,17,14], V: [17,17,17,17,17,10,4], W: [17,17,17,21,21,27,17], X: [17,17,10,4,10,17,17],
  Y: [17,17,10,4,4,4,4], Z: [31,1,2,4,8,16,31], "?": [14,17,1,2,4,0,4], "!": [4,4,4,4,4,0,4],
};

export function PixelText({ text, size = 4 }) {
  return (
    <span className="ptext">
      <span className="sr">{text}</span>
      {text.toUpperCase().split(" ").map((kata, i) => (
        <svg key={i} aria-hidden="true" width={(kata.length * 6 - 1) * size} viewBox={`0 0 ${kata.length * 6 - 1} 7`} shapeRendering="crispEdges">
          {[...kata].flatMap((h, n) => (HURUF[h] || []).flatMap((baris, y) =>
            [0, 1, 2, 3, 4].filter((x) => baris & (16 >> x)).map((x) => <rect key={n + "." + x + "." + y} x={n * 6 + x} y={y} width="1.02" height="1.02" fill="currentColor" />)))}
        </svg>
      ))}
    </span>
  );
}
