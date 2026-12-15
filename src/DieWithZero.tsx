import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {Camera2D, Layer, Cam} from './stickman/camera/Camera2D';
import {Background4Layer} from './stickman/background/Background4Layer';
import {eInOut, eOut, keysObj, noise, prog} from './stickman/motion/ease';
import {C, FONT, FPS} from './stickman/styles/palette';
import {V3} from './stickman/styles/paletteV3';
import {MascotTunas} from './mascot/MascotTunas';
import type {TunasExprName, TunasFaceVals, Word} from './mascot/expressions';
import {tunasEmotionTransition} from './mascot/expressions';
import type {TunasPose} from './mascot/poses';
import {idle, present, read, sit} from './mascot/poses';
import {BEATS, CAPTIONS, KEYWORD_IMPACTS, TOTAL, VO_FRAMES} from './data-die-with-zero';
import {WORDS_D} from './data-die-with-zero-words';

/*
 * Die With Zero — Lo Nabung Buat Apa Kalau Nggak Pernah Dipakai? — FB Pro, 7 Des 2026.
 * VO f33 161,69 dtk (4851f) + hold end-card 45f = 4896f / 163,20 dtk.
 * Terpanjang di seri (disetujui Reisy 6 Des 16:17 WIB — beat D14 TIDAK dipotong).
 * 9 beat: HOOK, BEAT 1-6, PAYOFF, CTA (+ end card di dalam scene CTA).
 * Nada REFLEKTIF: bukan ajakan boros — balancer "jangan salah baca" utuh.
 * Visual murni kode (rig SVG + bentuk flat), pola Papua.
 *
 * Keputusan yang dijaga (Kira 46 + Sinta 47 LOLOS):
 *   - Enumerasi HANYA di counter layar ("1/3"-"3/3" di tiga ide),
 *     TIDAK di VO ("Ada tiga ide..." dipertahankan sebagai preview count).
 *   - Tiga ide = memory dividend (1/3), time bucketing (2/3),
 *     tiga musim hidup (3/3).
 *   - Beat D14 (BEAT 6) pakai kata-kata Bima VERBATIM + kalimat penjaga:
 *     "Menurut Perkins, kekayaan lo sebaiknya mencapai puncak di umur
 *     45 sampai 60, lalu sengaja diturunkan" + "Ini saran Perkins, bukan
 *     fakta soal kebanyakan orang — dan puncaknya soal tanggal, bisa
 *     geser kalau kesehatan lo beda." Atribusi + kata "sebaiknya" wajib.
 *   - Buku Die With Zero (2020, Bill Perkins) tampil sebagai prop buku
 *     terbuka sejak HOOK; tiga musim + ember per dekade divisualkan.
 *   - Camera punch SATU kali (R8.7): awal BEAT 5 (f2425 global, 50,0%),
 *     titik emosional "tiga musim hidup".
 *   - Keyword slam 4f SEBELUM kata: BANYAK f1103, KEDALUWARSANYA f2381,
 *     BASI f4459.
 *   - Beat label chip dimatikan (showLabel:false di semua beat) — panel +
 *     counter sudah membawa info (R8.2).
 *   - Caption di pita 65% (top 1330); stage maskot world y=190.
 *   - Motion blur SKIP (@remotion/motion-blur tidak terpasang).
 *   - R8.3: daun Tunas dicek di stills hook/mid/end — tidak boleh
 *     menyentuh panel.
 */

const BG = V3.navy;
const SCALE = 1.5;
const STAGE = 190;
const EMPHASIZED = Easing.bezier(0.05, 0.7, 0.1, 1);
const EXPO_OUT = Easing.out(Easing.exp);

const F = (s: number) => Math.round(s * 30);
const SCENES = BEATS.map((b) => ({label: b.label, from: F(b.start), len: F(b.end) - F(b.start)}));

/** R8: satu gaya transisi — 18f slide-in dari kanan + fade. */
const useEnter = (frame: number) => {
  const k = prog(frame, 0, 18, EMPHASIZED);
  return {x: (1 - k) * 80, o: k};
};

const effCam = (cam: Cam, t: number): Cam => ({
  x: cam.x + (noise(t * 0.7, 1) * 7 * 0.4) / cam.zoom,
  y: cam.y + (noise(t * 0.6, 2) * 6 * 0.4) / cam.zoom,
  zoom: cam.zoom,
  rot: cam.rot + noise(t * 0.5, 3) * 0.35 * 0.4,
});

const w2s = (wx: number, wy: number, cam: Cam): [number, number] => [
  576 + (wx - cam.x) * cam.zoom,
  1024 + (wy - cam.y) * cam.zoom,
];

const MascotInWorld: React.FC<{
  wx: number;
  wy: number;
  scale: number;
  cam: Cam;
  enterX?: number;
  enterO?: number;
  pose?: Partial<TunasPose>;
  face?: TunasFaceVals;
  expression?: TunasExprName;
  words?: Word[];
  frame?: number;
  seed?: number;
}> = ({wx, wy, scale, cam, enterX = 0, enterO = 1, pose, face, expression, words, frame, seed = 0}) => {
  const [sx, sy] = w2s(wx, wy + 14 * scale, cam);
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        transform: `translate(${sx + enterX * cam.zoom}px, ${sy}px) scale(${cam.zoom})`,
        transformOrigin: '0 0',
        opacity: enterO,
      }}
    >
      <MascotTunas
        x={0}
        y={0}
        scale={scale}
        pose={pose}
        face={face}
        expression={expression}
        words={words}
        frame={frame}
        seed={seed}
      />
    </div>
  );
};

/** Buku terbuka (prop). flip 0..1 = wipe balik halaman di awal beat;
 * page = nomor halaman kecil di halaman kanan (hanya poin bernomor). */
const OpenBook: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  title: string[];
  year: string;
  author: string;
  authorSize?: number;
  page?: string;
  flip?: number;
}> = ({x, y, w = 460, h = 280, title, year, author, authorSize = 16, page, flip = 1}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={h / 2 + 26} rx={w / 2 + 30} ry={16} fill={C.ink} opacity={0.25} />
    <path
      d={`M ${-w / 2} ${-h / 2 + 14} Q 0 ${-h / 2 - 14} ${w / 2} ${-h / 2 + 14} L ${w / 2} ${h / 2 - 14} Q 0 ${h / 2 + 14} ${-w / 2} ${h / 2 - 14} Z`}
      fill={V3.amber}
      stroke={C.ink}
      strokeWidth={3}
      strokeLinejoin="round"
    />
    <path
      d={`M ${-w / 2 + 14} ${-h / 2 + 26} Q ${-w / 4} ${-h / 2 + 8} -14 ${-h / 2 + 26} L -14 ${h / 2 - 26} Q ${-w / 4} ${h / 2 - 8} ${-w / 2 + 14} ${h / 2 - 26} Z`}
      fill={V3.cream}
      stroke={C.ink}
      strokeWidth={2.5}
    />
    <g transform={`translate(${(1 - flip) * 60} 0)`} opacity={flip}>
      <path
        d={`M 14 ${-h / 2 + 26} Q ${w / 4} ${-h / 2 + 8} ${w / 2 - 14} ${-h / 2 + 26} L ${w / 2 - 14} ${h / 2 - 26} Q ${w / 4} ${h / 2 - 8} 14 ${h / 2 - 26} Z`}
        fill={V3.cream}
        stroke={C.ink}
        strokeWidth={2.5}
      />
      {page ? (
        <text x={w / 4} y={h / 2 - 34} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} fill={C.ink}>
          {page}
        </text>
      ) : null}
    </g>
    <line x1={0} y1={-h / 2 + 22} x2={0} y2={h / 2 - 22} stroke={C.ink} strokeWidth={3} />
    {title.map((line, i) => (
      <text
        key={i}
        x={-w / 4}
        y={-h / 2 + 92 + i * 40}
        textAnchor="middle"
        fontFamily={FONT}
        fontWeight={800}
        fontSize={30}
        fill={C.ink}
      >
        {line}
      </text>
    ))}
    {year ? (
      <text x={w / 4} y={-h / 2 + 96} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={56} fill={C.ink}>
        {year}
      </text>
    ) : null}
    <text x={w / 4} y={-h / 2 + 142} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={authorSize} fill={C.ink}>
      {author}
    </text>
  </g>
);

/** HP flat (prop Beat 1): layar redup + tombol "terusin" amber.
 * Dipakai juga sebagai sumber frame cover V1. */
const Phone: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-75} y={-130} width={150} height={260} rx={18} fill="#101B2E" stroke={C.ink} strokeWidth={4} />
    <rect x={-63} y={-118} width={126} height={236} rx={12} fill="#1F2A44" stroke={C.ink} strokeWidth={2} />
    <rect x={-51} y={-104} width={102} height={14} rx={7} fill={V3.cream} opacity={0.85} />
    <rect x={-51} y={-82} width={102} height={10} rx={5} fill={V3.cream} opacity={0.45} />
    <rect x={-51} y={-64} width={70} height={10} rx={5} fill={V3.cream} opacity={0.45} />
    <rect x={-51} y={-40} width={102} height={10} rx={5} fill={V3.cream} opacity={0.3} />
    <rect x={-51} y={-22} width={102} height={10} rx={5} fill={V3.cream} opacity={0.3} />
    <rect x={-51} y={52} width={102} height={44} rx={10} fill={V3.amber} stroke={C.ink} strokeWidth={3} />
    <text x={0} y={82} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={22} fill={V3.navy}>
      TERUSIN
    </text>
    <circle cx={0} cy={-140} r={5} fill={V3.cream} opacity={0.7} />
  </g>
);


/** HP dicoret (prop HOOK Rupiah): layar tunjukkan "Rp18.800" + garis merah besar.
 * Angka di layar bisa salah — jangkar visual cerita. */
const PhoneCrossed: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-75} y={-130} width={150} height={260} rx={18} fill="#101B2E" stroke={C.ink} strokeWidth={4} />
    <rect x={-63} y={-118} width={126} height={236} rx={12} fill="#1F2A44" stroke={C.ink} strokeWidth={2} />
    <text x={0} y={-52} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={26} fill="white">
      Rp18.800
    </text>
    <line x1={-58} y1={-78} x2={58} y2={-30} stroke="#E5484D" strokeWidth={10} strokeLinecap="round" />
    <rect x={-51} y={-8} width={102} height={10} rx={5} fill={V3.cream} opacity={0.45} />
    <rect x={-51} y={14} width={70} height={10} rx={5} fill={V3.cream} opacity={0.45} />
    <rect x={-51} y={52} width={102} height={44} rx={10} fill={V3.amber} stroke={C.ink} strokeWidth={3} />
    <text x={0} y={82} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={22} fill={V3.navy}>
      CEK DULU
    </text>
    <circle cx={0} cy={-140} r={5} fill={V3.cream} opacity={0.7} />
  </g>
);

/** Tangga 3 hari (prop BEAT 1 Rupiah): Selasa 18.390 / Rabu 18.412 / Kamis 18.400-an.
 * Semua angka terverifikasi ledger R3/R5 — tangga turun satu anak tiap hari. */
const ChartStairs: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-140} y={-50} width={80} height={150} fill="#8FAE8B" stroke={C.ink} strokeWidth={3} />
    <rect x={-40} y={-10} width={80} height={110} fill={V3.amber} stroke={C.ink} strokeWidth={3} />
    <rect x={60} y={30} width={80} height={70} fill={V3.cream} stroke={C.ink} strokeWidth={3} />
    <line x1={-140} y1={100} x2={140} y2={100} stroke="white" strokeWidth={3} />
    <text x={-100} y={128} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={18} fill="white">
      SEL
    </text>
    <text x={0} y={128} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={18} fill="white">
      RAB
    </text>
    <text x={100} y={128} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={18} fill="white">
      KAM
    </text>
    <text x={-100} y={154} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={15} fill={V3.amber}>
      18.390
    </text>
    <text x={0} y={154} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={15} fill={V3.amber}>
      18.412
    </text>
    <text x={100} y={154} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={15} fill={V3.amber}>
      18.400-an
    </text>
  </g>
);

/** Tiga ember per dekade (prop BEAT 4 Die With Zero): 30-an penuh,
 * 40-an setengah, 60-an kosong — pengalaman ada kedaluwarsanya. */
const Buckets: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* ember 30-an: penuh + foto/tiket di atas bibir */}
    <rect x={-148} y={-96} width={16} height={16} fill={V3.cream} stroke={C.ink} strokeWidth={2} />
    <rect x={-128} y={-104} width={16} height={16} fill={V3.amber} stroke={C.ink} strokeWidth={2} />
    <rect x={-108} y={-92} width={16} height={16} fill="#8FAE8B" stroke={C.ink} strokeWidth={2} />
    <path d="M -150 -70 L -90 -70 L -98 70 L -142 70 Z" fill={V3.amber} stroke={C.ink} strokeWidth={3} />
    {/* ember 40-an: setengah */}
    <path d="M -40 -70 L 20 -70 L 12 70 L -32 70 Z" fill="#1F2A44" stroke={C.ink} strokeWidth={3} />
    <path d="M -36 0 L 16 0 L 12 70 L -32 70 Z" fill={V3.amber} stroke={C.ink} strokeWidth={2} />
    {/* ember 60-an: kosong */}
    <path d="M 70 -70 L 130 -70 L 122 70 L 78 70 Z" fill="#1F2A44" stroke={C.ink} strokeWidth={3} />
    <text x={-120} y={104} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={20} fill="white">
      30-an
    </text>
    <text x={-10} y={104} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={20} fill="white">
      40-an
    </text>
    <text x={100} y={104} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={20} fill="white">
      60-an
    </text>
  </g>
);

/** Jam pasir (prop BEAT 6 Die With Zero): waktu hidup yang terus jalan. */
const Hourglass: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-70} y={-130} width={140} height={14} fill={V3.amber} stroke={C.ink} strokeWidth={3} />
    <rect x={-70} y={116} width={140} height={14} fill={V3.amber} stroke={C.ink} strokeWidth={3} />
    <path d="M -58 -116 L 58 -116 L 0 0 Z" fill="#1F2A44" stroke={C.ink} strokeWidth={3} />
    <path d="M -58 116 L 58 116 L 0 0 Z" fill="#1F2A44" stroke={C.ink} strokeWidth={3} />
    <path d="M -38 -116 L 38 -116 L 0 -28 Z" fill={V3.amber} opacity={0.9} />
    <path d="M -30 116 L 30 116 L 0 52 Z" fill={V3.amber} opacity={0.9} />
    <line x1={0} y1={-28} x2={0} y2={52} stroke={V3.amber} strokeWidth={4} />
  </g>
);

/** Chip baris layar (HTML overlay): teks besar + sub amber. */
const ScreenLine: React.FC<{
  top: number;
  left?: number;
  width?: number;
  show: number;
  text: string;
  sub?: string;
  subShow?: number;
  sub2?: string;
  sub2Show?: number;
  fontSize?: number;
  bg?: string;
  fg?: string;
  subFg?: string;
  align?: 'left' | 'center';
  scale?: number;
}> = ({
  top,
  left = 96,
  width = 960,
  show,
  text,
  sub,
  subShow,
  sub2,
  sub2Show,
  fontSize = 40,
  bg = 'rgba(0,0,0,0.55)',
  fg = 'white',
  subFg,
  align = 'center',
  scale = 1,
}) => (
  <div
    style={{
      position: 'absolute',
      left,
      top,
      width,
      transform: `translateY(${(1 - show) * 40}px) scale(${scale})`,
      transformOrigin: '50% 0',
      opacity: show,
      backgroundColor: bg,
      padding: '16px 22px',
      textAlign: align,
    }}
  >
    <div style={{fontSize, fontWeight: 900, color: fg, lineHeight: 1.15, letterSpacing: 1}}>{text}</div>
    {sub ? (
      <div
        style={{
          marginTop: 8,
          fontSize: 26,
          fontWeight: 700,
          color: subFg ?? V3.amber,
          letterSpacing: 2,
          lineHeight: 1.2,
          opacity: subShow ?? 1,
        }}
      >
        {sub}
      </div>
    ) : null}
    {sub2 ? (
      <div
        style={{
          marginTop: 8,
          fontSize: 26,
          fontWeight: 700,
          color: subFg ?? V3.amber,
          letterSpacing: 2,
          lineHeight: 1.2,
          opacity: sub2Show ?? 0,
        }}
      >
        {sub2}
      </div>
    ) : null}
  </div>
);

/** Chip counter poin (HTML overlay, kanan atas). */
const CounterChip: React.FC<{show: number; num: string}> = ({show, num}) => (
  <div
    style={{
      position: 'absolute',
      left: 920,
      top: 150,
      transform: `translateY(${(1 - show) * 30}px)`,
      opacity: show,
      backgroundColor: V3.amber,
      color: V3.navy,
      padding: '12px 20px',
      fontSize: 38,
      fontWeight: 900,
      lineHeight: 1,
    }}
  >
    {num}
  </div>
);

/* ------------------------------------------------------------------ */
/* Konfigurasi visual per beat (panel dari render-spec.md)             */
/* ------------------------------------------------------------------ */

type PanelCfg = {
  text: string;
  sub?: string;
  sub2?: string;
  subSwapAt?: number; // local frame: sub diganti sub2
  at: number; // local frame muncul
  top: number;
  fontSize?: number;
  flash?: boolean; // panel amber (darurat)
};

type BeatVisual = {
  pose: 'idle' | 'read' | 'present' | 'sit' | 'none';
  face: TunasExprName;
  faceTo?: TunasExprName;
  faceAt?: number;
  book: 'open' | null;
  page?: string;
  panels: PanelCfg[];
  counter?: string;
  punch?: boolean;
  seed: number;
  tone: 'cream' | 'sage';
  slamLocal?: number; // local frame slam panel (pop scale)
  disclaimer?: boolean;
  endcard?: boolean;
  phone?: boolean; // prop HP flat (Beat 1)
  phoneCrossed?: boolean; // prop HP dicoret (Rupiah HOOK)
  chart?: boolean; // prop tangga 3 hari (Rupiah BEAT 1)
  buckets?: boolean; // prop 3 ember (Die With Zero BEAT 4)
  hourglass?: boolean; // prop jam pasir (Die With Zero BEAT 6)
  bookTitle?: string[];
  bookYear?: string;
  bookAuthor?: string;
};

const VISUALS: BeatVisual[] = [
  {
    // HOOK — buku Die With Zero terbuka sejak awal
    pose: 'present', face: 'curious', book: 'open', bookTitle: ['DIE WITH', 'ZERO'], bookYear: '2020',
    bookAuthor: 'BILL PERKINS', seed: 11, tone: 'cream',
    panels: [
      {text: 'KERJA 40 TAHUN,', at: 10, top: 250, fontSize: 44},
      {text: 'MATI NINGGALIN TABUNGAN?', at: 200, top: 360, fontSize: 40},
    ],
  },
  {
    // BEAT 1 — life energy
    pose: 'present', face: 'thinking', book: 'open', bookTitle: ['DIE WITH', 'ZERO'], bookYear: '2020',
    bookAuthor: 'BILL PERKINS', seed: 23, tone: 'sage',
    panels: [{text: 'UANG = JAM HIDUP LO', at: 10, top: 250, fontSize: 40}],
  },
  {
    // BEAT 2 — tujuan; slam BANYAK f1103 global -> lokal 142
    pose: 'present', face: 'curious', faceTo: 'happy', faceAt: 142, book: 'open',
    bookTitle: ['DIE WITH', 'ZERO'], bookYear: '2020', bookAuthor: 'BILL PERKINS',
    seed: 37, tone: 'cream', slamLocal: 142,
    panels: [{text: 'MATI DENGAN PENGALAMAN', at: 10, top: 250, fontSize: 40}],
  },
  {
    // BEAT 3 — ide 1/3: memory dividend
    pose: 'present', face: 'happy', book: 'open', bookTitle: ['DIE WITH', 'ZERO'], bookYear: '2020',
    bookAuthor: 'BILL PERKINS', counter: '1/3', seed: 51, tone: 'sage',
    panels: [{text: 'MEMORY DIVIDEND', at: 10, top: 250, fontSize: 44}],
  },
  {
    // BEAT 4 — ide 2/3: time bucketing; prop 3 ember; slam KEDALUWARSANYA f2381 global -> lokal 636
    pose: 'present', face: 'thinking', book: 'open', bookTitle: ['DIE WITH', 'ZERO'], bookYear: '2020',
    bookAuthor: 'BILL PERKINS', counter: '2/3', seed: 67, tone: 'cream', slamLocal: 636,
    buckets: true,
    panels: [{text: 'EMBER PER DEKADE', at: 10, top: 250, fontSize: 44}],
  },
  {
    // BEAT 5 — ide 3/3: tiga musim hidup; CAMERA PUNCH di awal beat (50,0%)
    pose: 'sit', face: 'worried', faceTo: 'thinking', faceAt: 150, book: 'open',
    bookTitle: ['DIE WITH', 'ZERO'], bookYear: '2020', bookAuthor: 'BILL PERKINS',
    counter: '3/3', punch: true, seed: 83, tone: 'sage',
    panels: [{text: 'TIGA MUSIM HIDUP', at: 10, top: 250, fontSize: 44}],
  },
  {
    // BEAT 6 — D14 puncak kekayaan 45-60 (kata-kata Bima verbatim di VO + panel sub penjaga)
    pose: 'present', face: 'thinking', book: 'open', bookTitle: ['DIE WITH', 'ZERO'], bookYear: '2020',
    bookAuthor: 'BILL PERKINS', seed: 97, tone: 'cream', hourglass: true,
    panels: [{text: 'PUNCAK KEKAYAAN 45–60', sub: 'SARAN PERKINS, BUKAN FAKTA', at: 10, top: 250, fontSize: 40}],
  },
  {
    // PAYOFF — balancer "jangan salah baca"
    pose: 'present', face: 'worried', faceTo: 'curious', faceAt: 150, book: 'open',
    bookTitle: ['DIE WITH', 'ZERO'], bookYear: '2020', bookAuthor: 'BILL PERKINS',
    seed: 111, tone: 'sage',
    panels: [{text: 'JANGAN SALAH BACA', sub: 'BUKAN AJAKAN BOROS', at: 10, top: 250, fontSize: 44}],
  },
  {
    // CTA + end card (VO habis lokal 613, hold sampai 658); slam BASI f4459 global -> lokal 221
    pose: 'present', face: 'curious', faceTo: 'happy', faceAt: 221, book: 'open',
    bookTitle: ['DIE WITH', 'ZERO'], bookYear: '2020', bookAuthor: 'BILL PERKINS',
    seed: 127, tone: 'cream', endcard: true, slamLocal: 221,
    panels: [{text: 'PENGALAMAN APA YANG', sub: 'PALING BERKESAN BUAT LO?', at: 10, top: 250, fontSize: 40}],
  },
];

/** Satu scene generik untuk semua beat (pola Alchemy, diparametri VISUALS). */
const BeatScene: React.FC<{index: number; startFrame: number}> = ({index, startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const tg = gFrame / FPS;
  const v = VISUALS[index];
  const len = SCENES[index].len;

  const base = idle(tg);
  let pose: Partial<TunasPose> | undefined;
  if (v.pose === 'present') pose = present(base, prog(frame, 20, 38, eOut));
  else if (v.pose === 'read') pose = read(base, prog(frame, 14, 38, eOut));
  else if (v.pose === 'sit') pose = sit(tg);
  else if (v.pose === 'idle') pose = base;
  const face = tunasEmotionTransition(frame, FPS, v.face, v.faceTo ?? v.face, v.faceAt ?? 99999);

  const cam = v.punch
    ? keysObj(frame, [
        [0, {x: 0, y: 32, zoom: 1.08, rot: 0}],
        [14, {x: 0, y: 32, zoom: 1.22, rot: 0}],
        [34, {x: 0, y: 32, zoom: 1.1, rot: 0}],
        [len, {x: 10, y: 32, zoom: 1.12, rot: 0}],
      ])
    : keysObj(frame, [
        [0, {x: 0, y: 32, zoom: 1.05, rot: 0}],
        [len, {x: 10, y: 32, zoom: 1.1, rot: 0}],
      ]);
  const enter = useEnter(frame);
  const flipK = prog(frame, 2, 14, EMPHASIZED);
  const bookK = prog(frame, 6, 20, EMPHASIZED);
  const counterK = v.counter ? prog(frame, 10, 24, EMPHASIZED) : 0;
  // Pop panel di slam (4f sebelum kata kunci) — pola caption slam Alchemy.
  let panelScale = 1;
  if (v.slamLocal !== undefined) {
    panelScale = interpolate(
      frame,
      [v.slamLocal - 7, v.slamLocal, v.slamLocal + 10],
      [1.5, 0.96, 1],
      {easing: EXPO_OUT, extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
    );
  }
  const endK = v.endcard ? prog(frame, len - 45, len - 27, EMPHASIZED) : 0;

  return (
    <AbsoluteFill>
      <Camera2D cam={cam} t={t} handheld={0.4} background={BG}>
        <g transform={`translate(${enter.x} 0)`} opacity={enter.o}>
          <Layer depth={0.2}>
            <Background4Layer
              t={t}
              seed={v.seed}
              carrier={{cx: -60, cy: -60, rx: 430, ry: 540, rot: -4, tone: v.tone}}
              gapX={0}
              gapHalf={230}
            />
          </Layer>
          {v.book === 'open' ? (
            <Layer depth={1}>
              <g opacity={bookK} transform={`translate(0 ${(1 - bookK) * 60})`}>
                <OpenBook
                  x={200}
                  y={90}
                  w={460}
                  h={280}
                  title={v.bookTitle ?? ['AKSARA', 'PIKIR']}
                  year={v.bookYear ?? ''}
                  author={v.bookAuthor ?? 'BUKU • PIKIR • CERITA'}
                  authorSize={13}
                  page={v.page}
                  flip={flipK}
                />
                {v.phone ? <Phone x={261} y={604} s={1} /> : null}
                {v.phoneCrossed ? <PhoneCrossed x={261} y={604} s={1} /> : null}
                {v.chart ? <ChartStairs x={261} y={604} s={1} /> : null}
                {v.buckets ? <Buckets x={261} y={604} s={1} /> : null}
                {v.hourglass ? <Hourglass x={261} y={604} s={1} /> : null}
              </g>
            </Layer>
          ) : null}
        </g>
      </Camera2D>
      {v.pose !== 'none' ? (
        <MascotInWorld
          wx={-260}
          wy={STAGE}
          scale={SCALE}
          cam={effCam(cam, t)}
          enterX={enter.x}
          enterO={enter.o}
          pose={pose}
          face={face}
          words={WORDS_D}
          frame={gFrame}
        />
      ) : null}
      {v.disclaimer ? (
        <div
          style={{
            position: 'absolute',
            left: 76,
            top: 720,
            width: 1000,
            backgroundColor: '#101B2E',
            borderTop: '10px solid #E8A82C',
            padding: '44px 40px',
            opacity: prog(frame, 8, 22, EMPHASIZED),
            transform: `translateY(${(1 - prog(frame, 8, 22, EMPHASIZED)) * 30}px)`,
          }}
        >
          <div style={{fontSize: 40, fontWeight: 700, color: 'white', lineHeight: 1.45}}>
            Video ini membahas bullying sebagai pelajaran hidup. Identitas anak yang terlibat sengaja tidak
            ditampilkan, dan kami tidak menampilkan video kejadian aslinya.
          </div>
        </div>
      ) : null}
      {v.panels.map((p, i) => {
        const show = prog(frame, p.at, p.at + 14, EMPHASIZED);
        const subShow = p.subSwapAt !== undefined ? 1 - prog(frame, p.subSwapAt - 4, p.subSwapAt + 8, EMPHASIZED) : 1;
        const sub2Show = p.subSwapAt !== undefined ? prog(frame, p.subSwapAt, p.subSwapAt + 14, EMPHASIZED) : 0;
        return (
          <ScreenLine
            key={i}
            top={p.top}
            show={show}
            text={p.text}
            sub={p.sub}
            subShow={subShow}
            sub2={p.sub2}
            sub2Show={sub2Show}
            fontSize={p.fontSize ?? 40}
            bg={p.flash ? V3.amber : 'rgba(0,0,0,0.55)'}
            fg={p.flash ? V3.navy : 'white'}
            subFg={p.flash ? V3.navy : undefined}
            scale={panelScale}
          />
        );
      })}
      {v.counter ? <CounterChip show={counterK} num={v.counter} /> : null}
      {v.endcard ? (
        <div
          style={{
            position: 'absolute',
            left: 96,
            top: 1450,
            width: 960,
            textAlign: 'center',
            opacity: endK,
            transform: `translateY(${(1 - endK) * 30}px)`,
          }}
        >
          <div style={{fontSize: 44, fontWeight: 900, color: V3.amber, letterSpacing: 2, lineHeight: 1.2}}>
            DIE WITH ZERO • NABUNG BUAT HIDUP
          </div>
          <div style={{marginTop: 14, fontSize: 36, fontWeight: 900, color: 'white', letterSpacing: 4}}>
            AKSARAPIKIR
          </div>
          <div style={{marginTop: 8, fontSize: 24, fontWeight: 700, color: V3.amber, letterSpacing: 3}}>
            BUKU • PIKIR • CERITA
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const OUTLINE =
  '-3px 0 0 #000, 3px 0 0 #000, 0 -3px 0 #000, 0 3px 0 #000, -3px -3px 0 #000, 3px 3px 0 #000, -3px 3px 0 #000, 3px -3px 0 #000';
const FONT_STACK = '"DejaVu Sans", "Liberation Sans", Arial, sans-serif';

export const DieWithZero: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const t = frame / fps;

  const current =
    CAPTIONS.find((c) => t >= c.start && t < c.end) ?? CAPTIONS[CAPTIONS.length - 1];

  // Caption pop: normal units slide up + settle; keyword units slam 4f
  // sebelum kata kuncinya (KEYWORD_IMPACTS, bukan awal unit).
  const startFrame = current.start * fps;
  const elapsed = frame - startFrame;
  const slideY = interpolate(elapsed, [0, 4.5], [60, 0], {
    easing: EMPHASIZED,
    extrapolateRight: 'clamp',
  });
  let capScale = interpolate(elapsed, [0, 4.5], [1, 1.12], {
    easing: EMPHASIZED,
    extrapolateRight: 'clamp',
  });
  if (current.keyword) {
    const hit = KEYWORD_IMPACTS.find((k) => k.unit === current.text);
    if (hit && frame >= hit.impactFrame - 7) {
      capScale = interpolate(
        frame,
        [hit.impactFrame - 7, hit.impactFrame, hit.impactFrame + 10],
        [1.5, 0.96, 1],
        {
          easing: EXPO_OUT,
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        },
      );
    }
  }

  const progressWidth = (frame / durationInFrames) * 1152;
  // End-card hold: caption disembunyikan setelah VO habis (f4851).
  const showCaption = frame < VO_FRAMES;

  return (
    <AbsoluteFill style={{backgroundColor: BG, fontFamily: FONT_STACK, overflow: 'hidden'}}>
      <Audio src={staticFile('die-with-zero-voiceover-f33.mp3')} />

      {SCENES.map((s, i) => (
        <Sequence key={s.label} from={s.from} durationInFrames={s.len}>
          <BeatScene index={i} startFrame={s.from} />
        </Sequence>
      ))}

      <div
        style={{
          position: 'absolute',
          left: 40,
          top: 60,
          backgroundColor: 'rgba(0,0,0,0.5)',
          padding: 14,
          color: 'white',
          fontSize: 32,
          fontWeight: 700,
          lineHeight: 1.2,
        }}
      >
        AKSARAPIKIR • MASKOT
      </div>

      {showCaption ? (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 1330,
            width: 1032,
            transform: `translate(-50%, -50%) translateY(${slideY}px) scale(${capScale})`,
            textAlign: 'center',
            color: current.keyword ? '#FFFF00' : 'white',
            fontSize: 72,
            fontWeight: 700,
            lineHeight: 1.2,
            textShadow: OUTLINE,
          }}
        >
          {current.text}
        </div>
      ) : null}

      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 2030,
          width: progressWidth,
          height: 18,
          backgroundColor: '#FFFF00',
        }}
      />
    </AbsoluteFill>
  );
};

export const DIE_WITH_ZERO_TOTAL = TOTAL;
export const DIE_WITH_ZERO_FRAMES = 4896;
