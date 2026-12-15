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
import {blinkAt, celebrate, idle, mixPose, present, read, sit} from './mascot/poses';
import {BEATS, CAPTIONS, DIP_FRAME, KEYWORD_IMPACTS, TOTAL, VO_FRAMES} from './data-kopi-harford';
import {WORDS_K} from './data-kopi-harford-words';

/*
 * KopiHarford — Tes 2 video wiring 0xsoul (2026-12-07) | The Undercover Economist (Tim Harford)
 * 1 scene per TTS segment (11 shots) + rossark engine: flow layer (napas/lengan/kepala),
 * blink kontinu, head-turn + blink paksa, counter-motion kepala (110 ms), daun trailing,
 * weight shift, glance mata->prop, enter 8f/40px, dip-to-black 1x di DIP_FRAME.
 * Bukti: VO f33 (speed 115), caption NW (297 raw words -> 294).
 * Dip-to-black DIP_FRAME di 'data-kopi-harford.ts'; render BERURUTAN (satu slot Remotion).
 */

const BG = V3.navy;
const SCALE = 1.5;
const STAGE = 190;
const EMPHASIZED = Easing.bezier(0.05, 0.7, 0.1, 1);
const EXPO_OUT = Easing.out(Easing.exp);

const F = (s: number) => Math.round(s * 30);
const SCENES = BEATS.map((b) => ({label: b.label, from: F(b.start), len: F(b.end) - F(b.start)}));

/** R8: satu gaya transisi — 18f slide-in dari kanan + fade. */
// Tes 0xsoul: masuk cepat 8f / 40px (bukan 18f / 80px) — whip-cut.
const useEnter = (frame: number) => {
  const k = prog(frame, 0, 8, EMPHASIZED);
  return {x: (1 - k) * 40, o: k};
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
        fontSize={24}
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


/** Baris label breakdown (layer terpisah dari caption): chip nomor + label + sub. */
const LabelRow: React.FC<{x: number; y: number; num: string; label: string; sub: string; hot?: boolean}> = ({x, y, num, label, sub, hot}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={0} y={0} width={560} height={46} fill={hot ? V3.amber : '#1F2A44'} stroke={C.ink} strokeWidth={2.5} />
    <rect x={8} y={8} width={34} height={30} fill={hot ? V3.navy : V3.amber} stroke={C.ink} strokeWidth={2} />
    <text x={25} y={30} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={18} fill={hot ? 'white' : V3.navy}>
      {num}
    </text>
    <text x={52} y={30} fontFamily={FONT} fontWeight={900} fontSize={19} fill={hot ? V3.navy : 'white'}>
      {label}
    </text>
    <text x={548} y={30} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={16} fill={hot ? V3.navy : V3.amber}>
      {sub}
    </text>
  </g>
);

/** Tumpukan 6 baris label, muncul stagger 2f per baris. `mini` = sudah tersusun (latar S5). */
const LabelStack: React.FC<{x: number; y: number; frame: number; rows: [string, string, string][]; hotIdx?: number; mini?: boolean}> = ({x, y, frame, rows, hotIdx, mini}) => (
  <g transform={`translate(${x} ${y}) scale(${mini ? 0.55 : 1})`}>
    {rows.map((r, i) => {
      const at = mini ? -100 : 10 + i * 2;
      const k = prog(frame, at, at + 8, eOut);
      return (
        <g key={i} opacity={k} transform={`translate(${(1 - k) * -40} 0)`}>
          <LabelRow x={0} y={i * 52} num={r[0]} label={r[1]} sub={r[2]} hot={i === hotIdx} />
        </g>
      );
    })}
  </g>
);

/** Sosok mini flat (kepala + badan + kaki + gelas): antrean / pembeli / pasangan. */
const MiniFigure: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={-52} r={16} fill={C.sage} stroke={C.ink} strokeWidth={3} />
    <rect x={-14} y={-36} width={28} height={44} rx={12} fill={C.sage} stroke={C.ink} strokeWidth={3} />
    <line x1={-8} y1={8} x2={-14} y2={34} stroke={C.ink} strokeWidth={7} strokeLinecap="round" />
    <line x1={8} y1={8} x2={14} y2={34} stroke={C.ink} strokeWidth={7} strokeLinecap="round" />
    <rect x={16} y={-30} width={18} height={26} rx={4} fill={V3.cream} stroke={C.ink} strokeWidth={2.5} />
  </g>
);

/** Kursi flat (dipakai S6 + S10 V1). */
const Chair: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-50} y={-90} width={100} height={14} rx={6} fill={V3.amber} stroke={C.ink} strokeWidth={3} />
    <rect x={-50} y={-90} width={14} height={54} fill={V3.amber} stroke={C.ink} strokeWidth={3} />
    <rect x={-50} y={-40} width={100} height={14} rx={6} fill={V3.amber} stroke={C.ink} strokeWidth={3} />
    <rect x={-50} y={-26} width={14} height={60} fill={V3.amber} stroke={C.ink} strokeWidth={3} />
    <rect x={36} y={-26} width={14} height={60} fill={V3.amber} stroke={C.ink} strokeWidth={3} />
  </g>
);

/** Gelas kopi + struk melayang (S1: struk slide-in di f45-60; S2: struk membesar). */
const CoffeeCup: React.FC<{x: number; y: number; frame: number; mode: 'walk' | 'receipt'}> = ({x, y, frame, mode}) => {
  const slideK = mode === 'walk' ? prog(frame, 45, 60, eOut) : 1;
  const scale = mode === 'receipt' ? 1 + 0.1 * prog(frame, 10, 30, eOut) : 1;
  return (
    <g transform={`translate(${x} ${y})`}>
      <g transform="translate(-90 40)">
        <path d="M -40 -60 L 40 -60 L 30 60 L -30 60 Z" fill={V3.cream} stroke={C.ink} strokeWidth={3} />
        <rect x={-40} y={-74} width={80} height={14} rx={7} fill={C.ink} />
        <path d="M 40 -40 Q 70 -40 70 -10 Q 70 10 40 10" fill="none" stroke={C.ink} strokeWidth={6} />
        <text x={0} y={12} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={20} fill={C.ink}>
          KOPI
        </text>
      </g>
      <g transform={`translate(${120 - (1 - slideK) * 120} -60) scale(${scale})`}>
        <rect x={-70} y={-90} width={140} height={180} fill="white" stroke={C.ink} strokeWidth={3} />
        <text x={0} y={-55} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={20} fill={C.ink}>
          US$2,55
        </text>
        <text x={0} y={-28} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={15} fill={C.ink}>
          di buku, 2005
        </text>
        <rect x={-50} y={-8} width={100} height={8} rx={4} fill={V3.amber} />
        <rect x={-50} y={10} width={70} height={8} rx={4} fill="#C9CDD6" />
        <rect x={-50} y={28} width={100} height={8} rx={4} fill="#C9CDD6" />
        <rect x={-50} y={56} width={100} height={26} rx={6} fill={V3.amber} stroke={C.ink} strokeWidth={2} />
        <text x={0} y={75} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={15} fill={V3.navy}>
          STRUK
        </text>
      </g>
    </g>
  );
};

/** Denah flat 2 tempat (S3): stasiun kiri, gang kanan, dua gelas identik.
 * Flat editorial (bukan isometric 2.5D penuh — gaya seri terkunci). */
const MapStasiun: React.FC<{x: number; y: number; frame: number}> = ({x, y, frame}) => {
  const k = prog(frame, 18, 40, eOut);
  return (
    <g transform={`translate(${x} ${y}) scale(${1 + 0.06 * k}) translate(0 ${-10 * k})`}>
      <g transform="translate(-140 0)">
        <path d="M -120 30 L -120 -50 L -60 -80 L 0 -50 L 0 30 Z" fill="#1F2A44" stroke={C.ink} strokeWidth={3} />
        <path d="M -120 30 L 0 30 L 0 -50 L -120 -50 Z" fill="#16233C" stroke={C.ink} strokeWidth={3} />
        <text x={-60} y={8} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={21} fill="white">
          STASIUN
        </text>
        <rect x={-78} y={-116} width={36} height={50} rx={4} fill={V3.cream} stroke={C.ink} strokeWidth={3} />
      </g>
      <g transform="translate(140 0)">
        <path d="M -120 30 L -120 -50 L -60 -80 L 0 -50 L 0 30 Z" fill="#8FAE8B" stroke={C.ink} strokeWidth={3} />
        <path d="M -120 30 L 0 30 L 0 -50 L -120 -50 Z" fill="#7A9C76" stroke={C.ink} strokeWidth={3} />
        <text x={-60} y={8} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={21} fill={V3.navy}>
          GANG
        </text>
        <rect x={-78} y={-116} width={36} height={50} rx={4} fill={V3.cream} stroke={C.ink} strokeWidth={3} />
      </g>
    </g>
  );
};

/** Breakdown 6 label isi harga kopi (S4; S5 = versi mini di latar). */
const BREAKDOWN_KOPI: [string, string, string][] = [
  ['01', 'HARGA KASIR', 'US$2,55 di buku 2005'],
  ['02', 'SEWA LOKASI', 'ini yang paling gede'],
  ['03', 'GAJI BARISTA', 'bayar senyum seharian'],
  ['04', 'GELAS KERTAS', 'ikut dihitung juga'],
  ['05', 'SUSU & LISTRIK', 'biaya kecil semua'],
  ['06', 'BIJI KOPI', 'harganya recehan'],
];

/** SNAP lokasi (S6): denah stasiun + kursi, scale 1,0->1,35 dalam 12f. */
const LocationSnap: React.FC<{x: number; y: number; frame: number}> = ({x, y, frame}) => {
  const s = 1 + 0.35 * prog(frame, 0, 12, eOut);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-170} y={-90} width={340} height={120} rx={10} fill="#1F2A44" stroke={C.ink} strokeWidth={3} />
      <text x={0} y={-38} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={23} fill="white">
        STASIUN FARAGUT WEST
      </text>
      <text x={0} y={-6} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={16} fill={V3.amber}>
        TANAH LANGKA, NGGAK BISA PINDAH
      </text>
      <Chair x={0} y={110} s={0.9} />
    </g>
  );
};

/** Antrean jam sibuk (S7): 3 sosok mini bergerak kiri-ke-kanan + jam dinding. */
const QueueMinis: React.FC<{x: number; y: number; frame: number; len: number}> = ({x, y, frame, len}) => {
  const k = prog(frame, 0, len, eOut);
  const tx = -260 + k * 520;
  return (
    <g transform={`translate(${x} ${y})`}>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${tx - i * 130} 20)`}>
          <MiniFigure x={0} y={0} />
        </g>
      ))}
      <g transform="translate(250 -50)">
        <circle r={42} fill="white" stroke={C.ink} strokeWidth={4} />
        <line x1={0} y1={0} x2={0} y2={-28} stroke={C.ink} strokeWidth={4} strokeLinecap="round" transform={`rotate(${frame * 1.8} 0 0)`} />
        <line x1={0} y1={0} x2={20} y2={0} stroke={C.ink} strokeWidth={4} strokeLinecap="round" />
      </g>
    </g>
  );
};

/** Tiga tipe pembeli + bar 'rela bayar' (S8): bar tumbuh stagger dari pangkal. */
const BuyerBars: React.FC<{x: number; y: number; frame: number}> = ({x, y, frame}) => {
  const bars = [150, 100, 55];
  const labels = ['LARI', 'SANTAI', 'NONGKRONG'];
  return (
    <g transform={`translate(${x} ${y})`}>
      {bars.map((h, i) => {
        const k = prog(frame, 10 + i * 2, 10 + i * 2 + 12, eOut);
        const bx = -180 + i * 180;
        return (
          <g key={i} transform={`translate(${bx} 0)`}>
            <MiniFigure x={0} y={-h * k - 40} s={0.9} />
            <rect x={-35} y={-h * k} width={70} height={Math.max(h * k, 0.1)} fill={i === 0 ? V3.amber : '#1F2A44'} stroke={C.ink} strokeWidth={3} />
            <text x={0} y={34} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={17} fill="white">
              {labels[i]}
            </text>
          </g>
        );
      })}
    </g>
  );
};

/** Tiga kartu lokasi (S9): slide-in satu-satu. Ikon flat (bukan emoji). */
const LocationCards: React.FC<{x: number; y: number; frame: number}> = ({x, y, frame}) => {
  const cards = ['BANDARA', 'BIOSKOP', 'STASIUN'];
  return (
    <g transform={`translate(${x} ${y})`}>
      {cards.map((label, i) => {
        const k = prog(frame, 10 + i * 15, 10 + i * 15 + 12, eOut);
        return (
          <g key={i} transform={`translate(${-200 + i * 200} ${(1 - k) * 40})`} opacity={k}>
            <rect x={-80} y={-80} width={160} height={170} rx={12} fill={i === 2 ? V3.amber : '#1F2A44'} stroke={C.ink} strokeWidth={3} />
            {i === 0 ? (
              <path d="M -30 10 L 30 -22 L 18 12 L 2 4 Z" fill={V3.amber} stroke={C.ink} strokeWidth={2} />
            ) : i === 1 ? (
              <g>
                <rect x={-28} y={-22} width={56} height={40} rx={6} fill={V3.amber} stroke={C.ink} strokeWidth={2} />
                <rect x={-20} y={-14} width={10} height={10} fill={V3.cream} />
                <rect x={-5} y={-14} width={10} height={10} fill={V3.cream} />
                <rect x={10} y={-14} width={10} height={10} fill={V3.cream} />
              </g>
            ) : (
              <g>
                <rect x={-26} y={-24} width={52} height={44} rx={8} fill={V3.navy} stroke={C.ink} strokeWidth={2} />
                <rect x={-18} y={-16} width={14} height={14} fill={V3.cream} />
                <rect x={4} y={-16} width={14} height={14} fill={V3.cream} />
                <circle cx={-12} cy={26} r={6} fill={V3.navy} stroke={C.ink} strokeWidth={2} />
                <circle cx={12} cy={26} r={6} fill={V3.navy} stroke={C.ink} strokeWidth={2} />
              </g>
            )}
            <text x={0} y={58} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={19} fill={i === 2 ? V3.navy : 'white'}>
              {label}
            </text>
          </g>
        );
      })}
    </g>
  );
};

/** Kursi kosong (S10): fade-in saat muncul (opacity hanya untuk muncul). */
const EmptyChair: React.FC<{x: number; y: number; frame: number}> = ({x, y, frame}) => (
  <g transform={`translate(${x} ${y})`} opacity={prog(frame, 10, 30, eOut)}>
    <Chair x={0} y={0} s={1.4} />
    <text x={0} y={130} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={18} fill={V3.cream}>
      KURSI KOSONG
    </text>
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
  bookTitle?: string[];
  bookYear?: string;
  bookAuthor?: string;
  page?: string;
  panels: PanelCfg[];
  counter?: string;
  punch?: boolean;
  seed: number;
  tone: 'cream' | 'sage';
  slamLocal?: number; // local frame slam panel (pop scale)
  disclaimer?: boolean;
  endcard?: boolean;
  // --- tes 0xsoul: rossark ---
  enterFrom?: 'left' | 'right';
  headTurn?: {at: number; from: number; to: number; dur: number};
  weightShift?: {at: number; dir: -1 | 1};
  glance?: {at: number; x: number; y: number; dur: number}[];
  armPump?: {at: number; amp: number; period: number};
  bobFast?: boolean;
  celebrateK?: number;
  // --- props per scene ---
  coffee?: 'walk' | 'receipt';
  mapStasiun?: boolean;
  breakdown?: boolean;
  breakdownMini?: boolean;
  locationSnap?: boolean;
  queueMinis?: boolean;
  buyerBars?: boolean;
  locationCards?: boolean;
  emptyChair?: boolean;
  phoneSscasn?: boolean;
  counterBig?: {startLocal: number; endLocal: number};
  mapPusat?: boolean;
  stickerCards?: 'select' | 'remove';
  layerCard?: boolean;
  clockCal?: boolean;
  timeline5y?: {scaleAt: number};
  swapCards?: boolean;
  pairMinis?: boolean;
  submitBtn?: boolean;
  calendar21?: boolean;
};

const VISUALS: BeatVisual[] = [
  {
    pose: 'present', face: 'neutral', faceTo: 'curious', faceAt: 45, seed: 11, tone: 'cream',
    enterFrom: 'left',
    glance: [{at: 45, x: 0.8, y: -0.2, dur: 45}],
    panels: [{text: 'KOPI MAHAL?', at: 10, top: 250, fontSize: 44}],
    slamLocal: 10,
    coffee: 'walk',
    book: 'open', bookTitle: ['THE', 'UNDERCOVER', 'ECONOMIST'], bookYear: '2005', bookAuthor: 'TIM HARFORD',
  },
  {
    pose: 'present', face: 'surprised', seed: 23, tone: 'sage',
    headTurn: {at: 30, from: 0, to: 3, dur: 12},
    glance: [{at: 10, x: 0.8, y: 0, dur: 60}],
    panels: [{text: 'STRUKNYA NGGAK STANDAR', at: 10, top: 250, fontSize: 40}],
    coffee: 'receipt',
    book: 'open', bookTitle: ['THE', 'UNDERCOVER', 'ECONOMIST'], bookYear: '2005', bookAuthor: 'TIM HARFORD',
  },
  {
    pose: 'present', face: 'curious', seed: 37, tone: 'cream',
    weightShift: {at: 30, dir: 1},
    glance: [{at: 20, x: 0.8, y: -0.3, dur: 60}],
    panels: [{text: 'KOPI SAMA, HARGA BEDA', at: 10, top: 250, fontSize: 40}],
    mapStasiun: true,
    book: 'open', bookTitle: ['THE', 'UNDERCOVER', 'ECONOMIST'], bookYear: '2005', bookAuthor: 'TIM HARFORD',
  },
  {
    pose: 'read', face: 'thinking', seed: 51, tone: 'sage',
    armPump: {at: 10, amp: 4, period: 40},
    panels: [{text: 'US$2,55 DI BUKU, 2005', at: 10, top: 250, fontSize: 40}],
    counter: '1/3', page: '1',
    breakdown: true,
    book: 'open', bookTitle: ['THE', 'UNDERCOVER', 'ECONOMIST'], bookYear: '2005', bookAuthor: 'TIM HARFORD',
  },
  {
    pose: 'present', face: 'thinking', faceTo: 'worried', faceAt: 200, seed: 67, tone: 'cream',
    armPump: {at: 10, amp: 8, period: 45},
    panels: [{text: 'DITUNG SEMUA, NGGAK NYAMPE', at: 10, top: 250, fontSize: 40}],
    breakdownMini: true,
    book: 'open', bookTitle: ['THE', 'UNDERCOVER', 'ECONOMIST'], bookYear: '2005', bookAuthor: 'TIM HARFORD',
  },
  {
    pose: 'present', face: 'surprised', faceTo: 'curious', faceAt: 60, seed: 83, tone: 'sage',
    weightShift: {at: 20, dir: -1},
    headTurn: {at: 20, from: 0, to: -3, dur: 12},
    glance: [{at: 20, x: -0.6, y: -0.2, dur: 60}],
    panels: [{text: 'LOKASI', sub: 'LOKASI, LOKASI, LOKASI', at: 10, top: 250, fontSize: 44}],
    slamLocal: 59,
    counter: '2/3', page: '2',
    locationSnap: true,
    book: 'open', bookTitle: ['THE', 'UNDERCOVER', 'ECONOMIST'], bookYear: '2005', bookAuthor: 'TIM HARFORD',
  },
  {
    pose: 'present', face: 'worried', seed: 97, tone: 'cream',
    bobFast: true,
    panels: [{text: 'PRAKTIS BUTA HARGA', at: 10, top: 250, fontSize: 40}],
    queueMinis: true,
    book: 'open', bookTitle: ['THE', 'UNDERCOVER', 'ECONOMIST'], bookYear: '2005', bookAuthor: 'TIM HARFORD',
  },
  {
    pose: 'sit', face: 'curious', faceTo: 'happy', faceAt: 150, seed: 111, tone: 'sage',
    headTurn: {at: 60, from: -2, to: 2, dur: 40},
    panels: [{text: 'YANG BURU-BURU BAYAR MAHAL', at: 10, top: 250, fontSize: 40}],
    counter: '3/3', page: '3',
    buyerBars: true,
    book: 'open', bookTitle: ['THE', 'UNDERCOVER', 'ECONOMIST'], bookYear: '2005', bookAuthor: 'TIM HARFORD',
  },
  {
    pose: 'present', face: 'proud', seed: 127, tone: 'cream',
    celebrateK: 0.4,
    glance: [{at: 10, x: 0.5, y: -0.2, dur: 40}, {at: 55, x: 0.5, y: -0.2, dur: 40}, {at: 100, x: 0.5, y: -0.2, dur: 40}],
    panels: [{text: 'BIASANYA LEBIH MAHAL', at: 10, top: 250, fontSize: 40}],
    slamLocal: 141,
    locationCards: true,
    book: 'open', bookTitle: ['THE', 'UNDERCOVER', 'ECONOMIST'], bookYear: '2005', bookAuthor: 'TIM HARFORD',
  },
  {
    pose: 'present', face: 'happy', seed: 141, tone: 'sage',
    panels: [{text: 'LO BELI KOPI, ATAU NYEWA KURSI?', at: 10, top: 250, fontSize: 36}],
    emptyChair: true,
    book: 'open', bookTitle: ['THE', 'UNDERCOVER', 'ECONOMIST'], bookYear: '2005', bookAuthor: 'TIM HARFORD',
  },
  {
    pose: 'read', face: 'happy', seed: 157, tone: 'cream',
    headTurn: {at: 60, from: 0, to: 3, dur: 12},
    panels: [{text: 'LO MASIH INGET NGGAK?', sub: 'KAPAN TERAKHIR LO BAYAR MAHAL?', at: 10, top: 250, fontSize: 40}],
    endcard: true,
    book: 'open', bookTitle: ['THE', 'UNDERCOVER', 'ECONOMIST'], bookYear: '2005', bookAuthor: 'TIM HARFORD',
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

  // --- rossark engine (tes 0xsoul): pose murni fungsi frame; poseAt(f)
  // mengevaluasi pose di frame mana pun (untuk counter-motion 110 ms).
  const poseAt = (f: number): TunasPose => {
    const tt = (startFrame + f) / FPS;
    const b = idle(tt);
    if (v.pose === 'present') return {...b, ...present(b, prog(f, 20, 38, eOut))};
    if (v.pose === 'read') return {...b, ...read(b, prog(f, 14, 38, eOut))};
    if (v.pose === 'sit') return sit(tt);
    return b;
  };
  let pose: TunasPose = poseAt(frame);
  // --- flow layer: moving holds (napas + lengan + kepala + berat, tidak sefase).
  // Amplitudo kecil (paruh dari yang ditulis di playbook saat ragu).
  const sd = v.seed;
  const bobFreq = v.bobFast ? 3.14 : 2.2;
  const bobAmp = v.bobFast ? 2 : 1.5;
  const armAmp = v.bobFast ? 4 : 2;
  pose = {
    ...pose,
    bob: pose.bob + Math.sin(tg * bobFreq + sd) * bobAmp,
    shL: pose.shL + noise(tg * 0.6, sd + 3) * armAmp,
    shR: pose.shR + noise(tg * 0.55, sd + 7) * armAmp,
    headTilt: pose.headTilt + noise(tg * 0.45, sd + 11) * 2,
    lean: pose.lean + noise(tg * 0.4, sd + 13) * 1.2,
  };
  // --- head-turn primitive + blink paksa saat putar (4f).
  let turnBlink = 0;
  if (v.headTurn) {
    const ht = v.headTurn;
    pose.headTilt += interpolate(frame, [ht.at, ht.at + ht.dur], [ht.from, ht.to], {
      easing: eOut,
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    if (frame >= ht.at && frame < ht.at + 4) turnBlink = 1;
  }
  // --- weight shift: lean +-2 + hip +-5 + knee kompensasi, ease 12f, ditahan.
  if (v.weightShift) {
    const ws = v.weightShift;
    const k = prog(frame, ws.at, ws.at + 12, eOut);
    pose.lean += ws.dir * 2 * k;
    pose.hipL += ws.dir * 5 * k;
    pose.hipR -= ws.dir * 4 * k;
    pose.kneeL -= ws.dir * 4 * k;
    pose.kneeR += ws.dir * 3 * k;
  }
  // --- arm pump (menghitung / menunjuk, gelombang pelan).
  if (v.armPump) {
    const ap = v.armPump;
    pose.shR += Math.sin(((frame - ap.at) / ap.period) * Math.PI * 2) * ap.amp * prog(frame, ap.at, ap.at + 10, eOut);
  }
  // --- celebrate kecil (campur, bukan ganti pose).
  if (v.celebrateK !== undefined) {
    pose = mixPose(pose, celebrate(tg, sd), v.celebrateK);
  }
  // --- counter-motion: kepala menegakkan diri 110 ms (3f) setelah badan miring.
  const delayedPose = poseAt(Math.max(frame - 3, 0));
  pose.headTilt -= 0.45 * delayedPose.lean;
  // --- blink kontinu (override blink=0 pada present/read setelah settle).
  pose.blink = Math.max(blinkAt(tg, sd), turnBlink);
  const faceRaw = tunasEmotionTransition(frame, FPS, v.face, v.faceTo ?? v.face, v.faceAt ?? 99999);
  const face: TunasFaceVals = {...faceRaw};
  // --- daun trailing: daun mengikuti kepala 110 ms kemudian.
  const delayedFace = tunasEmotionTransition(Math.max(frame - 3, 0), FPS, v.face, v.faceTo ?? v.face, v.faceAt ?? 99999);
  const totalHeadDelayed = delayedPose.headTilt + delayedFace.headTilt;
  face.leafL += 0.35 * totalHeadDelayed;
  face.leafR += 0.35 * totalHeadDelayed;
  // --- glance: mata mengikuti prop (glide 15f, tahan, kembali).
  if (v.glance) {
    for (const g of v.glance) {
      const k = prog(frame, g.at, g.at + 15, eOut) * (1 - prog(frame, g.at + g.dur, g.at + g.dur + 15, eOut));
      face.gazeX = face.gazeX + (g.x - face.gazeX) * k;
      face.gazeY = face.gazeY + (g.y - face.gazeY) * k;
    }
  }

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
  const enterX = v.enterFrom === 'left' ? -enter.x : enter.x;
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
        <g transform={`translate(${enterX} 0)`} opacity={enter.o}>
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
              </g>
            </Layer>
          ) : null}
          <Layer depth={1}>
            <g opacity={bookK} transform={`translate(0 ${(1 - bookK) * 60})`}>
                {v.coffee === 'walk' ? <CoffeeCup x={261} y={604} frame={frame} mode="walk" /> : null}
                {v.coffee === 'receipt' ? <CoffeeCup x={261} y={604} frame={frame} mode="receipt" /> : null}
                {v.mapStasiun ? <MapStasiun x={261} y={604} frame={frame} /> : null}
                {v.breakdown ? <LabelStack x={-19} y={440} frame={frame} rows={BREAKDOWN_KOPI} hotIdx={1} /> : null}
                {v.breakdownMini ? <LabelStack x={-19} y={330} frame={frame} rows={BREAKDOWN_KOPI} hotIdx={1} mini /> : null}
                {v.locationSnap ? <LocationSnap x={261} y={580} frame={frame} /> : null}
                {v.queueMinis ? <QueueMinis x={261} y={640} frame={frame} len={len} /> : null}
                {v.buyerBars ? <BuyerBars x={261} y={640} frame={frame} /> : null}
                {v.locationCards ? <LocationCards x={261} y={620} frame={frame} /> : null}
                {v.emptyChair ? <EmptyChair x={261} y={620} frame={frame} /> : null}
            </g>
          </Layer>
        </g>
      </Camera2D>
      {v.pose !== 'none' ? (
        <MascotInWorld
          wx={-260}
          wy={STAGE}
          scale={SCALE}
          cam={effCam(cam, t)}
          enterX={enterX}
          enterO={enter.o}
          pose={pose}
          face={face}
          words={WORDS_K}
          frame={gFrame}
          seed={v.seed}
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
            LO BELI KOPI, ATAU NYEWA KURSI?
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

export const KopiHarford: React.FC = () => {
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
  // End-card hold: caption disembunyikan setelah VO habis (f3580).
  const showCaption = frame < VO_FRAMES;

  return (
    <AbsoluteFill style={{backgroundColor: BG, fontFamily: FONT_STACK, overflow: 'hidden'}}>
      <Audio src={staticFile('kopi-harford-voiceover-f33.mp3')} />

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
      {/* Dip-to-black 1x (tes 0xsoul, Edo): hitam penuh +-6f di sekitar DIP_FRAME; VO jalan terus. */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 1152,
          height: 2048,
          backgroundColor: 'black',
          opacity: Math.max(0, 1 - Math.abs(frame - DIP_FRAME) / 6),
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};

export const KOPIHARFORD_TOTAL = TOTAL;
export const KOPIHARFORD_FRAMES = 3531;
