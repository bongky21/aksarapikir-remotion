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
import {BEATS, CAPTIONS, DIP_FRAME, KEYWORD_IMPACTS, TOTAL, VO_FRAMES} from './data-cpns-2026';
import {WORDS_C} from './data-cpns-2026-words';

/*
 * Cpns2026 — Tes 2 video wiring 0xsoul (2026-12-07) | CPNS 2026
 * 1 scene per TTS segment (13 shots) + rossark engine (lihat KopiHarford.tsx).
 * GATE W2-06: 'lima tahun' (PermenPANRB 18/2026 Pasal 55 ayat 2+4, Pasal 66) —
 * BUKAN 'sepuluh tahun' (PermenPANRB 6/2024 sudah diganti); 5 tahun = aturan UMUM.
 * Bukti: VO f33 (speed 115), caption NW (237 raw words -> 244, 1 kata interpolasi 'lo').
 * Dip-to-black DIP_FRAME di 'data-cpns-2026.ts'; render BERURUTAN (satu slot Remotion).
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

/** HP mockup SSCASN (S1): layar scroll ke bawah (flow); lengan Tunas diam.
 * Mockup generik — BUKAN screenshot asli portal (jangan tampilkan data orang). */
const PhoneSscasn: React.FC<{x: number; y: number; frame: number; len: number}> = ({x, y, frame, len}) => {
  const sy = -40 * prog(frame, 10, len - 10, eOut);
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-75} y={-130} width={150} height={260} rx={18} fill="#101B2E" stroke={C.ink} strokeWidth={4} />
      <rect x={-63} y={-118} width={126} height={236} rx={12} fill="#1F2A44" stroke={C.ink} strokeWidth={2} />
      <g transform={`translate(0 ${sy})`}>
        <text x={0} y={-70} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={24} fill="white">
          SSCASN
        </text>
        <rect x={-51} y={-50} width={102} height={10} rx={5} fill={V3.cream} opacity={0.85} />
        <rect x={-51} y={-32} width={102} height={10} rx={5} fill={V3.cream} opacity={0.45} />
        <rect x={-51} y={-14} width={70} height={10} rx={5} fill={V3.cream} opacity={0.45} />
        <rect x={-51} y={20} width={102} height={10} rx={5} fill={V3.cream} opacity={0.3} />
        <rect x={-51} y={38} width={102} height={10} rx={5} fill={V3.cream} opacity={0.3} />
        <rect x={-51} y={56} width={102} height={10} rx={5} fill={V3.cream} opacity={0.3} />
      </g>
      <rect x={-51} y={86} width={102} height={20} rx={10} fill={V3.amber} stroke={C.ink} strokeWidth={2} />
    </g>
  );
};

/** Peta instansi pusat (S3): titik menyala stagger + slot pemda kosong. */
const MapPusat: React.FC<{x: number; y: number; frame: number}> = ({x, y, frame}) => {
  const dots = [-220, -132, -44, 44, 132, 220];
  return (
    <g transform={`translate(${x} ${y})`}>
      {dots.map((dx, i) => {
        const k = prog(frame, 10 + i * 8, 10 + i * 8 + 10, eOut);
        return (
          <g key={i} transform={`translate(${dx} 0) scale(${0.4 + 0.6 * k})`} opacity={k}>
            <circle r={20} fill={V3.amber} stroke={C.ink} strokeWidth={3} />
          </g>
        );
      })}
      <rect x={-280} y={70} width={560} height={56} rx={8} fill="#5A6577" stroke={C.ink} strokeWidth={3} strokeDasharray="10 8" />
      <text x={0} y={106} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={20} fill="white">
        SLOT PEMDA: KOSONG
      </text>
    </g>
  );
};

/** Tiga kartu stiker (S4: kartu terpilih naik; S5: kartu dicopot arc satu-satu). */
const StickerCards: React.FC<{x: number; y: number; frame: number; remove?: boolean}> = ({x, y, frame, remove}) => {
  const cards = ['GAJI GEDE', 'LOKASI JAUH', 'KERJAAN ASING'];
  return (
    <g transform={`translate(${x} ${y})`}>
      {cards.map((label, i) => {
        const cx = -200 + i * 200;
        let ty = 0;
        let rot = 0;
        if (!remove && i === 0) {
          ty = -30 * prog(frame, 20, 35, eOut);
        }
        if (remove) {
          const k = prog(frame, 10 + i * 30, 10 + i * 30 + 12, eOut);
          ty = -60 * k;
          rot = 12 * k;
        }
        return (
          <g key={i} transform={`translate(${cx} ${ty}) rotate(${rot})`}>
            <rect x={-85} y={-60} width={170} height={120} rx={12} fill={i === 0 ? V3.amber : '#1F2A44'} stroke={C.ink} strokeWidth={3} />
            <text x={0} y={8} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={20} fill={i === 0 ? V3.navy : 'white'}>
              {label}
            </text>
          </g>
        );
      })}
    </g>
  );
};

/** Kartu 6 lapis (S6): tiap lapis terbuka stagger; lapis 05 paling berat (amber). */
const LAYERS_CPNS: [string, string, string][] = [
  ['01', 'GAJI DI BROSUR', 'cuma angka pertama'],
  ['02', 'LOKASI KERJA', 'jauh = biaya pindah'],
  ['03', 'JENIS KERJAAN', 'lo jalanin tiap hari'],
  ['04', 'BIAYA HIDUP', 'beda kota beda harga'],
  ['05', 'IKATAN 5 TAHUN', 'nggak bisa pindah'],
  ['06', 'DEADLINE DAFTAR', '21 Des 2026, SSCASN'],
];

/** Jam + kalender (S7): jarum jam berputar 1 putaran/scene (arc di pivot). */
const ClockCal: React.FC<{x: number; y: number; frame: number; len: number}> = ({x, y, frame, len}) => {
  const rot = (frame / Math.max(len, 1)) * 360;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={70} fill="white" stroke={C.ink} strokeWidth={4} />
      <line x1={0} y1={0} x2={0} y2={-48} stroke={C.ink} strokeWidth={5} strokeLinecap="round" transform={`rotate(${rot} 0 0)`} />
      <line x1={0} y1={0} x2={34} y2={0} stroke={C.ink} strokeWidth={5} strokeLinecap="round" />
      <circle r={6} fill={V3.amber} stroke={C.ink} strokeWidth={2} />
      <g transform="translate(0 140)">
        <rect x={-110} y={-40} width={220} height={110} rx={10} fill="#1F2A44" stroke={C.ink} strokeWidth={3} />
        {[-80, -40, 0, 40, 80].map((dx, i) => (
          <rect key={i} x={dx - 14} y={-18} width={28} height={28} rx={4} fill={i === 2 ? V3.amber : V3.cream} stroke={C.ink} strokeWidth={2} />
        ))}
        <text x={0} y={58} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={16} fill={V3.cream}>
          DESEMBER 2026
        </text>
      </g>
    </g>
  );
};

/** Garis waktu 5 tahun (S8): draw-on kiri->kanan + lapis 05 membesar di scaleAt.
 * scaleAt = frame lokal kata "terikat" selesai (= frame kata "lima" mulai). */
const Timeline5y: React.FC<{x: number; y: number; frame: number; scaleAt: number}> = ({x, y, frame, scaleAt}) => {
  const drawK = prog(frame, 0, scaleAt, eOut);
  const scaleK = prog(frame, scaleAt, scaleAt + 10, eOut);
  return (
    <g transform={`translate(${x} ${y})`}>
      <line x1={-260} y1={0} x2={260} y2={0} stroke="#5A6577" strokeWidth={6} strokeLinecap="round" />
      <line x1={-260} y1={0} x2={-260 + 520 * drawK} y2={0} stroke={V3.amber} strokeWidth={6} strokeLinecap="round" />
      {[-260, -156, -52, 52, 156, 260].map((dx, i) => (
        <circle key={i} cx={dx} cy={0} r={10} fill={i <= 5 * drawK ? V3.amber : '#5A6577'} stroke={C.ink} strokeWidth={2.5} />
      ))}
      <g transform={`translate(0 -72) scale(${1 + 0.2 * scaleK})`}>
        <rect x={-130} y={-28} width={260} height={56} rx={10} fill={V3.amber} stroke={C.ink} strokeWidth={3} />
        <text x={0} y={8} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={22} fill={V3.navy}>
          IKATAN 5 TAHUN
        </text>
      </g>
      <text x={-260} y={44} fontFamily={FONT} fontWeight={700} fontSize={16} fill={V3.cream}>
        CPNS
      </text>
      <text x={260} y={44} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={16} fill={V3.cream}>
        TAHUN KE-5
      </text>
    </g>
  );
};

/** Kartu bertukar (S9): 'GAJI GEDE' turun, 'BISA GUE JALANIN 5 TAHUN' naik. */
const SwapCards: React.FC<{x: number; y: number; frame: number; len: number}> = ({x, y, frame, len}) => {
  const k = prog(frame, 10, len - 10, eOut);
  return (
    <g transform={`translate(${x} ${y})`}>
      <g transform={`translate(0 ${k * 90})`}>
        <rect x={-200} y={-50} width={400} height={80} rx={12} fill="#5A6577" stroke={C.ink} strokeWidth={3} />
        <text x={0} y={8} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={22} fill="white">
          GAJI GEDE
        </text>
      </g>
      <g transform={`translate(0 ${-90 + k * 90})`}>
        <rect x={-200} y={-50} width={400} height={80} rx={12} fill={V3.amber} stroke={C.ink} strokeWidth={3} />
        <text x={0} y={8} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={22} fill={V3.navy}>
          BISA GUE JALANIN 5 TAHUN
        </text>
      </g>
    </g>
  );
};

/** Brosur mengecil, dua sosok membesar (S10): scale berlawanan. */
const PairMinis: React.FC<{x: number; y: number; frame: number; len: number}> = ({x, y, frame, len}) => {
  const k = prog(frame, 10, len - 10, eOut);
  return (
    <g transform={`translate(${x} ${y})`}>
      <g transform={`translate(${-140} 0) scale(${1 - 0.4 * k})`}>
        <rect x={-90} y={-70} width={180} height={140} rx={10} fill="white" stroke={C.ink} strokeWidth={3} />
        <text x={0} y={-30} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={22} fill={C.ink}>
          GAJI GEDE
        </text>
        <rect x={-60} y={-8} width={120} height={10} rx={5} fill="#C9CDD6" />
        <rect x={-60} y={12} width={80} height={10} rx={5} fill="#C9CDD6" />
      </g>
      <g transform={`translate(${140} 0) scale(${0.6 + 0.4 * k})`}>
        <MiniFigure x={-30} y={20} />
        <MiniFigure x={30} y={20} />
      </g>
    </g>
  );
};

/** Tombol SUBMIT berdenyut 2-5% (S11): glow scale, bukan scale besar. */
const SubmitButton: React.FC<{x: number; y: number; frame: number}> = ({x, y, frame}) => {
  const s = 1 + 0.03 * Math.sin((frame / 30) * Math.PI);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-160} y={-45} width={320} height={90} rx={45} fill={V3.amber} stroke={C.ink} strokeWidth={4} />
      <text x={0} y={12} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill={V3.navy}>
        SUBMIT
      </text>
    </g>
  );
};

/** Kalender + lingkaran amber draw-on di tanggal 21 (S12). */
const Calendar21: React.FC<{x: number; y: number; frame: number; len: number}> = ({x, y, frame, len}) => {
  const drawK = prog(frame, 10, len - 10, eOut);
  const cLen = 2 * Math.PI * 34;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-190} y={-110} width={380} height={240} rx={12} fill="#1F2A44" stroke={C.ink} strokeWidth={3} />
      <text x={0} y={-70} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={22} fill="white">
        DESEMBER 2026
      </text>
      {[0, 1, 2, 3, 4, 5, 6].map((d) => (
        <g key={d} transform={`translate(${-150 + d * 50} -30)`}>
          <rect x={-20} y={-20} width={40} height={40} rx={6} fill={d === 6 ? V3.amber : V3.cream} stroke={C.ink} strokeWidth={2} />
          <text x={0} y={8} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={20} fill={V3.navy}>
            {15 + d}
          </text>
        </g>
      ))}
      {[0, 1, 2, 3, 4, 5, 6].map((d) => (
        <g key={d} transform={`translate(${-150 + d * 50} 30)`}>
          <rect x={-20} y={-20} width={40} height={40} rx={6} fill={V3.cream} stroke={C.ink} strokeWidth={2} />
          <text x={0} y={8} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={20} fill={V3.navy}>
            {22 + d}
          </text>
        </g>
      ))}
      <circle cx={150} cy={-30} r={34} fill="none" stroke={V3.amber} strokeWidth={6} strokeDasharray={cLen} strokeDashoffset={cLen * (1 - drawK)} transform="rotate(-90 150 -30)" />
    </g>
  );
};

/** Counter besar 0 -> 154.052 (S2, HTML overlay, tabular-nums).
 * Jalan mengikuti VO: mulai di kata "Seratus", selesai di akhir kata "formasi,". */
const CounterBig: React.FC<{show: number; frame: number; startLocal: number; endLocal: number}> = ({show, frame, startLocal, endLocal}) => {
  const k = prog(frame, startLocal, endLocal, eOut);
  const val = Math.round(154052 * k);
  const text = String(val).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return (
    <div
      style={{
        position: 'absolute',
        left: 96,
        top: 1500,
        width: 960,
        textAlign: 'center',
        opacity: show,
        fontSize: 110,
        fontWeight: 900,
        color: V3.amber,
        letterSpacing: 2,
        fontVariantNumeric: 'tabular-nums',
        textShadow: '0 4px 0 rgba(0,0,0,0.6)',
      }}
    >
      {text}
    </div>
  );
};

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
    pose: 'read', face: 'thinking', seed: 11, tone: 'cream',
    panels: [{text: 'TUTUP 21 DES 2026', at: 10, top: 250, fontSize: 44}],
    phoneSscasn: true,
    book: null,
  },
  {
    pose: 'present', face: 'surprised', seed: 23, tone: 'sage',
    headTurn: {at: 20, from: -3, to: 0, dur: 12},
    glance: [{at: 30, x: 0.3, y: -0.4, dur: 60}],
    panels: [{text: '154.052 FORMASI • 24 INSTANSI PUSAT', at: 10, top: 250, fontSize: 36}],
    counterBig: {startLocal: 142, endLocal: 221},
    book: null,
  },
  {
    pose: 'idle', face: 'curious', seed: 37, tone: 'cream',
    panels: [{text: 'TANPA PEMDA TAHUN INI', at: 10, top: 250, fontSize: 40}],
    mapPusat: true,
    book: null,
  },
  {
    pose: 'present', face: 'thinking', seed: 51, tone: 'sage',
    weightShift: {at: 30, dir: 1},
    headTurn: {at: 25, from: 0, to: 3, dur: 12},
    glance: [{at: 20, x: 0.6, y: 0, dur: 50}],
    panels: [{text: 'CUMA BOLEH PILIH SATU', at: 10, top: 250, fontSize: 40}],
    counter: '1/3', page: '1',
    stickerCards: 'select',
    book: null,
  },
  {
    pose: 'present', face: 'thinking', faceTo: 'worried', faceAt: 180, seed: 67, tone: 'cream',
    glance: [{at: 10, x: 0.6, y: 0, dur: 40}, {at: 70, x: 0, y: 0, dur: 40}, {at: 130, x: -0.6, y: 0, dur: 40}],
    panels: [{text: 'TIGA-TIGANYA KELIATAN OKE', at: 10, top: 250, fontSize: 40}],
    stickerCards: 'remove',
    book: null,
  },
  {
    pose: 'read', face: 'thinking', seed: 83, tone: 'sage',
    panels: [{text: 'GAJI CUMA ANGKA PERTAMA', at: 10, top: 250, fontSize: 40}],
    counter: '2/3', page: '2',
    layerCard: true,
    book: null,
  },
  {
    pose: 'idle', face: 'worried', faceTo: 'neutral', faceAt: 120, seed: 97, tone: 'cream',
    panels: [{text: 'DAFTAR GRATIS, WAKTU YANG MAHAL', at: 10, top: 250, fontSize: 36}],
    clockCal: true,
    book: null,
  },
  {
    pose: 'present', face: 'surprised', faceTo: 'worried', faceAt: 100, seed: 111, tone: 'sage',
    weightShift: {at: 30, dir: -1},
    headTurn: {at: 30, from: 0, to: 2, dur: 30},
    panels: [{text: '5 TAHUN', sub: 'SEKALI LOLOS, TERIKAT 5 TAHUN', at: 84, top: 250, fontSize: 44}],
    counter: '3/3', page: '3',
    timeline5y: {scaleAt: 84},
    book: null,
  },
  {
    pose: 'present', face: 'happy', seed: 127, tone: 'cream',
    glance: [{at: 20, x: 0.5, y: -0.2, dur: 50}],
    panels: [{text: 'BUKAN GAJI GEDE, TAPI BETAH', at: 10, top: 250, fontSize: 36}],
    swapCards: true,
    book: null,
  },
  {
    pose: 'present', face: 'happy', seed: 141, tone: 'sage',
    headTurn: {at: 30, from: 0, to: 2, dur: 12},
    panels: [{text: 'KAYAK MILIH PASANGAN', at: 10, top: 250, fontSize: 40}],
    pairMinis: true,
    book: null,
  },
  {
    pose: 'read', face: 'thinking', seed: 157, tone: 'cream',
    panels: [{text: 'SUBMIT?', at: 10, top: 250, fontSize: 44}],
    submitBtn: true,
    book: null,
  },
  {
    pose: 'present', face: 'curious', faceTo: 'happy', faceAt: 60, seed: 171, tone: 'sage',
    glance: [{at: 20, x: 0.4, y: -0.2, dur: 50}],
    panels: [{text: 'CEK SSCASN', sub: 'JANGAN TUNGGU HARI TERAKHIR', at: 10, top: 250, fontSize: 44}],
    calendar21: true,
    book: null,
  },
  {
    pose: 'read', face: 'happy', seed: 187, tone: 'cream',
    headTurn: {at: 50, from: 0, to: 3, dur: 12},
    panels: [{text: 'LO UDAH NEMU FORMASI', sub: 'YANG LO YAKIN 5 TAHUN?', at: 10, top: 250, fontSize: 40}],
    endcard: true,
    book: null,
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
                {v.phoneSscasn ? <PhoneSscasn x={261} y={604} frame={frame} len={len} /> : null}
                {v.mapPusat ? <MapPusat x={261} y={620} frame={frame} /> : null}
                {v.stickerCards === 'select' ? <StickerCards x={261} y={620} frame={frame} /> : null}
                {v.stickerCards === 'remove' ? <StickerCards x={261} y={620} frame={frame} remove /> : null}
                {v.layerCard ? <LabelStack x={-19} y={440} frame={frame} rows={LAYERS_CPNS} hotIdx={4} /> : null}
                {v.clockCal ? <ClockCal x={261} y={560} frame={frame} len={len} /> : null}
                {v.timeline5y ? <Timeline5y x={261} y={620} frame={frame} scaleAt={v.timeline5y.scaleAt} /> : null}
                {v.swapCards ? <SwapCards x={261} y={620} frame={frame} len={len} /> : null}
                {v.pairMinis ? <PairMinis x={261} y={620} frame={frame} len={len} /> : null}
                {v.submitBtn ? <SubmitButton x={261} y={620} frame={frame} /> : null}
                {v.calendar21 ? <Calendar21 x={261} y={620} frame={frame} len={len} /> : null}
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
          words={WORDS_C}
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
      {v.counterBig ? (
        <CounterBig show={prog(frame, 5, 15, EMPHASIZED)} frame={frame} startLocal={v.counterBig.startLocal} endLocal={v.counterBig.endLocal} />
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
            CPNS 2026 • TUTUP 21 DES 2026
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

export const Cpns2026: React.FC = () => {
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
      <Audio src={staticFile('cpns-2026-voiceover-f33.mp3')} />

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

export const CPNS2026_TOTAL = TOTAL;
export const CPNS2026_FRAMES = 2819;
