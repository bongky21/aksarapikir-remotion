/*
 * TUNAS_LOCK — satu sumber kebenaran anatomi maskot Tunas (Maskot Tunas Buku).
 *
 * Referensi visual: ~/workspace/character-concepts/media-generation-konsep-b-maskot-tunas-0-d7cd9d48-9f93-49f7-933c-bd15ef67ce9b.webp
 *   tunas hijau sage, kepala bulat, dua daun besar + urat tengah, mata besar
 *   (putih + pupil navy + shine bintang), senyum kecil, badan kecil, dua lengan
 *   kecil, pensil navy berujung amber, dua kaki kecil, berdiri di atas buku
 *   amber terbuka (halaman cream, garis teks samar).
 * Style: flat vector, outline navy tebal rata, grain halus.
 *
 * Semua angka dalam SATU viewBox 400 x 520 (SVG, y ke bawah). Daun / wajah /
 * buku / pensil HARUS konsisten antar scene — jangan ada varian per scene.
 * Kalau ada yang mau diubah, ubah DI SINI, bukan di komponen.
 */

export const TUNAS_COLORS = {
  navy: "#1F2A44", // outline + pupil + grafit pensil
  navyLight: "#3A4A6B", // highlight tipis badan pensil
  pencilBody: "#33456B", // badan pensil: navy satu tingkat lebih terang supaya
  // terbaca di atas background navy brand (navy murni #1F2A44 hilang di bg navy)
  amber: "#E8A82C", // buku (cover) + ujung pensil + kayu pensil
  amberDark: "#C98A1B", // shading cover buku
  sage: "#8FAE8B", // tunas + daun + badan
  sageLight: "#A9C4A4", // highlight daun / pipi tunas
  sageDark: "#6E8F6A", // shading tunas + daun (1 shade lebih gelap)
  cream: "#F7EBC8", // halaman buku
  creamLine: "#D8C49A", // garis teks samar di halaman
  white: "#FFFFFF", // mata + shine
} as const;

export const TUNAS_VIEWBOX = {w: 400, h: 520} as const;

/**
 * Anatomi terkunci (viewBox 400x520, y ke bawah).
 * Origin gambar = pojok kiri atas viewBox. Komponen menaruh (0,0) ini di
 * kiri atas SVG dan menggesernya supaya (x, y) props = titik tengah bawah
 * buku (tengah bawah viewBox).
 */
export const TUNAS_LOCK = {
  outline: 4, // ketebalan outline navy (rata di semua bagian)

  // --- kepala: lingkaran, pusat (200, 216), r 78 -> bawah kepala y 294 ---
  head: {cx: 200, cy: 216, r: 78},
  // leher / sambungan kepala-badan (badan menutup sampai y 290)
  neckY: 290,

  // --- daun: pangkal di puncak kepala (200, 142); ujung daun ~148 px dari pangkal ---
  leafBase: {x: 200, y: 142},
  leafLen: 148,
  leafH: 62, // tinggi daun (tegak lurus urat)
  leafTipL: {x: 52, y: 80}, // ujung daun kiri
  leafTipR: {x: 348, y: 80}, // ujung daun kanan

  // --- mata: pusat (-33,-12) / (+33,-12) relatif pusat kepala ---
  eye: {dx: 33, dy: -12, rx: 19, ry: 23, pupilR: 11.5},

  // --- mulut: (0, +36) relatif pusat kepala ---
  mouth: {dy: 36, halfW: 13},

  // --- badan: rounded-rect x 164..236, y 290..396 ---
  body: {x: 164, y: 290, w: 72, h: 106, rx: 26},
  hipY: 394, // poros kaki (bawah badan)

  // --- lengan: bahu kiri/kanan, upper 40 + fore 36, lebar 15, tangan r 9 ---
  shoulderL: {x: 168, y: 342},
  shoulderR: {x: 232, y: 342},
  arm: {upper: 40, fore: 36, w: 15, handR: 9},

  // --- kaki: paha 24 + betis 24, lebar 16; telapak elips rx 17 ry 8 ---
  leg: {thigh: 24, shin: 24, w: 16, footRx: 17, footRy: 8},
  hipL: {x: 182, y: 394},
  hipR: {x: 218, y: 394},
  footL: {x: 178, y: 444}, // pusat telapak kiri (berdiri di halaman buku)
  footR: {x: 222, y: 444},

  // --- pensil: SELALU di tangan kanan; pusat pensil = tangan kanan ---
  // panjang total 150 (ujung grafit -75 .. ujung penghapus +75), tebal 14
  pencil: {len: 150, halfLen: 75, thick: 14, woodLen: 30, eraserLen: 13},

  // --- buku amber terbuka (panggung): maskot berdiri DI ATAS buku ---
  // tepi atas halaman: A(36,430) -> lekuk spine S(200,446) -> B(364,430)
  // tepi bawah cover: C(52,496) -> E(200,506) -> D(348,496)
  // (tepi atas halaman di x telapak kaki ~450: telapak bawah y 452 menapak)
  book: {
    topL: {x: 36, y: 430},
    topR: {x: 364, y: 430},
    spineTop: {x: 200, y: 446},
    botL: {x: 52, y: 496},
    botR: {x: 348, y: 496},
    botC: {x: 200, y: 506},
    spineBot: {x: 200, y: 498},
    pageInset: 12, // halaman cream menjorok ke dalam dari cover
  },

  // bayangan di atas halaman, di bawah telapak kaki
  shadow: {cx: 200, cy: 454, rx: 64, ry: 7},
} as const;
