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
import {QuestionEmote, popK} from './stickman/environment/Emotes';
import {BEATS, CAPTIONS, DIP_FRAME, KEYWORD_IMPACTS, TOTAL, VO_FRAMES} from './data-nanas-kaleng';
import {WORDS_N} from './data-nanas-kaleng-words';

/*
 * NanasKaleng — Part 1 serial Sunpride (2026-12-10) | Made to Stick (Chip & Dan Heath, 2007)
 * 13 beat, 1 scene per beat + rossark engine. SATU slam B7 "SELALU MANIS" (frame 2196);
 * dip-to-black 1x di kata "Tapi" (DIP_FRAME 1511). P1 rig LOLOS (tugas 113):
 * B1 worried + nanas sudah terpotong; B5 present+curious (aproksimasi "tahan dulu");
 * B8 tutup pop-off + tuang sendiri + cicip glance-down (aproksimasi, tanpa pose-switch);
 * B12 celebrate SATU hop (celebrateOnce); B13 emote "?" pop-in lokal 130.
 * Bukti: VO f33 (speed 115), caption NW (372 raw words -> 373, exact-match 371/373, 0 unmatched).
 * Bed: Opalescent (Mixkit 593) 93,8 BPM, 284,1 dtk.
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

/** Nanas utuh kecil (flat): badan oval + mahkota daun. */
const Pine: React.FC<{x: number; y: number; s?: number; tone?: string}> = ({x, y, s = 1, tone = '#F5D76E'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -18 -40 L -28 -78 L -6 -48 Z" fill="#8FAE8B" stroke={C.ink} strokeWidth={2} />
    <path d="M -6 -44 L 0 -84 L 8 -44 Z" fill="#8FAE8B" stroke={C.ink} strokeWidth={2} />
    <path d="M 6 -48 L 28 -78 L 18 -40 Z" fill="#8FAE8B" stroke={C.ink} strokeWidth={2} />
    <ellipse cx={0} cy={0} rx={34} ry={46} fill={tone} stroke={C.ink} strokeWidth={3} />
    <path d="M -20 -20 L 20 -20 M -26 0 L 26 0 M -20 20 L 20 20" stroke={C.ink} strokeWidth={2} opacity={0.35} />
  </g>
);

/** Irisan nanas: daging pucat (pale) vs manis kuning. */
const PineSlice: React.FC<{x: number; y: number; s?: number; pale?: boolean}> = ({x, y, s = 1, pale = false}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={44} fill={pale ? '#EDE6C8' : '#F5D76E'} stroke={C.ink} strokeWidth={3} />
    <circle r={30} fill={pale ? '#F7F2DC' : '#F9E08A'} stroke={C.ink} strokeWidth={2} />
    <circle r={12} fill={V3.cream} stroke={C.ink} strokeWidth={2} />
    <circle cx={-18} cy={-14} r={3} fill={C.ink} />
    <circle cx={18} cy={-14} r={3} fill={C.ink} />
    <circle cx={-18} cy={16} r={3} fill={C.ink} />
    <circle cx={18} cy={16} r={3} fill={C.ink} />
  </g>
);

/** Kaleng nanas Sunpride (gaya sama dengan Part 2). */
const PineCan: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-62} y={-100} width={124} height={200} rx={10} fill={V3.cream} stroke={C.ink} strokeWidth={3} />
    <rect x={-62} y={-100} width={124} height={26} rx={10} fill="#C9CDD6" stroke={C.ink} strokeWidth={3} />
    <rect x={-48} y={-58} width={96} height={64} rx={6} fill={V3.amber} stroke={C.ink} strokeWidth={2} />
    <text x={0} y={-16} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={20} fill={V3.navy}>
      NANAS
    </text>
    <text x={0} y={48} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={14} fill={C.ink}>
      SUNPRIDE
    </text>
    <circle cx={0} cy={76} r={13} fill="#F5D76E" stroke={C.ink} strokeWidth={2} />
  </g>
);

/** B1 — rak buah: nanas utuh + nanas SUDAH terpotong di rak (P1: tanpa pisau, tanpa iris). */
const RackFruit: React.FC<{x: number; y: number; frame: number}> = ({x, y, frame}) => {
  const k = prog(frame, 10, 30, eOut);
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-260} y={-160} width={520} height={240} rx={12} fill="#1F2A44" stroke={C.ink} strokeWidth={3} />
      <rect x={-260} y={48} width={520} height={16} fill={V3.amber} stroke={C.ink} strokeWidth={2} />
      <Pine x={-170} y={0} />
      <Pine x={-40} y={0} />
      <Pine x={90} y={0} s={0.9} />
      <g transform={`translate(185 -5) scale(${0.7 + 0.3 * k})`} opacity={k}>
        <PineSlice x={0} y={0} pale />
      </g>
    </g>
  );
};

/** B2 — 2a deretan nanas identik, 2b potongan pucat vs manis (crossfade lokal 188). */
const IdenticalRows: React.FC<{x: number; y: number; frame: number}> = ({x, y, frame}) => {
  const k = prog(frame, 188, 200, eOut);
  return (
    <g transform={`translate(${x} ${y})`}>
      <g opacity={1 - k}>
        {[-200, -100, 0, 100, 200].map((px, i) => (
          <Pine key={i} x={px} y={0} s={0.85} />
        ))}
        <rect x={-260} y={52} width={520} height={14} fill={V3.amber} stroke={C.ink} strokeWidth={2} />
      </g>
      <g opacity={k}>
        <PineSlice x={-130} y={0} pale />
        <PineSlice x={130} y={0} />
        <text x={0} y={-90} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={24} fill={V3.amber}>
          VS
        </text>
      </g>
    </g>
  );
};

/** B3 — diagram mini: dipetik = berhenti mateng (panah draw-on + stop bar); pisang sekilas redup. */
const NoRipen: React.FC<{x: number; y: number; frame: number}> = ({x, y, frame}) => {
  const arrowK = prog(frame, 30, 60, eOut);
  return (
    <g transform={`translate(${x} ${y})`}>
      <Pine x={-170} y={0} />
      <g opacity={arrowK}>
        <path d="M -110 -10 L 50 -10" fill="none" stroke={V3.amber} strokeWidth={8} strokeLinecap="round" strokeDasharray="160 160" strokeDashoffset={160 * (1 - arrowK)} />
        <line x1={60} y1={-30} x2={60} y2={10} stroke="#E5484D" strokeWidth={10} strokeLinecap="round" />
      </g>
      <g transform="translate(180 30)" opacity={0.55}>
        <path d="M -55 -15 Q 0 45 55 -15 L 45 0 Q 0 30 -45 0 Z" fill="#F5D76E" stroke={C.ink} strokeWidth={3} />
      </g>
    </g>
  );
};

/** B4 — tiga sub-shot berurutan: 4a kebun (0-113), 4b potong->kaleng (113-318), 4c kaleng hero di rak (318-). */
const FarmFlow: React.FC<{x: number; y: number; frame: number}> = ({x, y, frame}) => {
  const kB = prog(frame, 113, 125, eOut);
  const kC = prog(frame, 318, 330, eOut);
  return (
    <g transform={`translate(${x} ${y})`}>
      <g opacity={1 - kB}>
        <circle cx={-180} cy={-120} r={34} fill={V3.amber} stroke={C.ink} strokeWidth={3} />
        <path d="M -260 80 L 260 80" stroke="#8FAE8B" strokeWidth={6} strokeLinecap="round" />
        <g transform="translate(-120 20)">
          <path d="M 0 60 L 0 -20" stroke="#8FAE8B" strokeWidth={8} strokeLinecap="round" />
          <path d="M 0 -20 Q -50 -50 -70 -30 Q -30 -20 0 -20" fill="#8FAE8B" stroke={C.ink} strokeWidth={2} />
          <path d="M 0 -20 Q 50 -50 70 -30 Q 30 -20 0 -20" fill="#8FAE8B" stroke={C.ink} strokeWidth={2} />
        </g>
        <Pine x={60} y={30} s={0.9} />
        <Pine x={170} y={30} s={0.9} />
      </g>
      <g opacity={kB * (1 - kC)}>
        <PineSlice x={-160} y={0} />
        <path d="M -90 -10 L 20 -10" stroke={V3.amber} strokeWidth={8} strokeLinecap="round" />
        <path d="M 20 -26 L 44 -10 L 20 6 Z" fill={V3.amber} stroke={C.ink} strokeWidth={2} />
        <PineCan x={150} y={0} s={0.85} />
      </g>
      <g opacity={kC}>
        <rect x={-260} y={-140} width={520} height={260} rx={12} fill="#1F2A44" stroke={C.ink} strokeWidth={3} />
        <rect x={-260} y={80} width={520} height={14} fill={V3.amber} stroke={C.ink} strokeWidth={2} />
        <g opacity={0.4}>
          <Pine x={-190} y={10} s={0.7} />
          <Pine x={190} y={10} s={0.7} />
        </g>
        <PineCan x={0} y={-10} s={1.05} />
      </g>
    </g>
  );
};

/** B5 — kaleng + potongan nanas DI LUAR kaleng (yang nggak masuk), geser keluar pelan. */
const CanGap: React.FC<{x: number; y: number; frame: number}> = ({x, y, frame}) => {
  const outK = prog(frame, 20, 50, eOut);
  return (
    <g transform={`translate(${x} ${y})`}>
      <PineCan x={-90} y={0} s={0.95} />
      <path d="M 30 -60 L 110 -40" stroke={V3.amber} strokeWidth={6} strokeLinecap="round" strokeDasharray="12 10" opacity={0.7 + 0.3 * outK} />
      <g transform={`translate(${140 + outK * 30} -20)`}>
        <PineSlice x={0} y={0} s={0.85} pale />
      </g>
    </g>
  );
};

/** B7 — kartu SIMPLE (amber), muncul lokal 10-22. */
const SimpleCard: React.FC<{x: number; y: number; frame: number}> = ({x, y, frame}) => {
  const k = prog(frame, 10, 22, eOut);
  return (
    <g transform={`translate(${x} ${y}) scale(${0.85 + 0.15 * k})`} opacity={k}>
      <rect x={-260} y={-90} width={520} height={180} rx={16} fill={V3.amber} stroke={C.ink} strokeWidth={4} />
      <text x={0} y={8} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={72} fill={V3.navy}>
        SIMPLE
      </text>
      <text x={0} y={56} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={20} fill={V3.navy}>
        MADE TO STICK • 2007
      </text>
    </g>
  );
};

/** B8 — buka kaleng (tutup pop-off lokal 127) -> tuang (miring 140-160, pivot kiri)
 * -> sirup draw-on (160-190) -> cicip (glance-down + happy di VISUALS, lokal 97). */
const CanPour: React.FC<{x: number; y: number; frame: number}> = ({x, y, frame}) => {
  const lidK = prog(frame, 127, 133, eOut);
  const tiltK = prog(frame, 140, 160, eOut);
  const syrupK = prog(frame, 160, 190, eOut);
  return (
    <g transform={`translate(${x} ${y})`}>
      <g transform="translate(60 110)">
        <path d="M -110 0 A 110 70 0 0 0 110 0 Z" fill={V3.cream} stroke={C.ink} strokeWidth={3} />
        <ellipse cx={0} cy={0} rx={110} ry={18} fill="#F9E08A" stroke={C.ink} strokeWidth={3} />
        <PineSlice x={-40} y={-6} s={0.55} />
        <PineSlice x={40} y={-6} s={0.55} />
      </g>
      <path d="M -60 -70 Q -30 20 20 95" fill="none" stroke="#E8A82C" strokeWidth={10} strokeLinecap="round" strokeDasharray="180 180" strokeDashoffset={180 * (1 - syrupK)} opacity={syrupK} />
      <g transform={`translate(-190 -40) rotate(${tiltK * 38}) translate(190 40)`}>
        <g transform="translate(-130 -60)">
          <rect x={-62} y={-100} width={124} height={200} rx={10} fill={V3.cream} stroke={C.ink} strokeWidth={3} />
          <rect x={-48} y={-58} width={96} height={64} rx={6} fill={V3.amber} stroke={C.ink} strokeWidth={2} />
          <text x={0} y={-16} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={20} fill={V3.navy}>
            NANAS
          </text>
          <text x={0} y={48} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={14} fill={C.ink}>
            SUNPRIDE
          </text>
          <g transform={`translate(${lidK * 50} ${-lidK * 100}) rotate(${lidK * 25})`} opacity={1 - prog(frame, 133, 152, eOut)}>
            <rect x={-62} y={-126} width={124} height={26} rx={10} fill="#C9CDD6" stroke={C.ink} strokeWidth={3} />
          </g>
        </g>
      </g>
    </g>
  );
};

/** B9 — kartu klaim "1 DARI 4" + atribusi MENURUT GGF (wajib). */
const CredibleCard: React.FC<{x: number; y: number; frame: number}> = ({x, y, frame}) => {
  const k = prog(frame, 10, 22, eOut);
  return (
    <g transform={`translate(${x} ${y}) scale(${0.85 + 0.15 * k})`} opacity={k}>
      <rect x={-260} y={-100} width={520} height={200} rx={16} fill="#1F2A44" stroke={C.ink} strokeWidth={3} />
      <text x={0} y={-8} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={76} fill={V3.amber}>
        1 DARI 4
      </text>
      <text x={0} y={44} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill="white">
        NANAS KALENG DI DUNIA
      </text>
      <text x={0} y={78} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={18} fill={V3.amber}>
        MENURUT GGF
      </text>
    </g>
  );
};

/** B10 — dua keranjang: kiri RIBET (nanas segar + pisau), kanan TENANG (kaleng + mangkok). */
const TwoBaskets: React.FC<{x: number; y: number; frame: number}> = ({x, y, frame}) => {
  const kL = prog(frame, 10, 24, eOut);
  const kR = prog(frame, 30, 44, eOut);
  return (
    <g transform={`translate(${x} ${y})`}>
      <g opacity={kL}>
        <path d="M -250 40 L -150 40 L -170 130 L -230 130 Z" fill="#5A4632" stroke={C.ink} strokeWidth={3} />
        <Pine x={-200} y={-10} s={0.8} />
        <path d="M -165 -40 L -135 20 L -145 28 L -175 -32 Z" fill="#C9CDD6" stroke={C.ink} strokeWidth={2} />
        <rect x={-260} y={150} width={120} height={44} rx={8} fill="#3A4356" stroke={C.ink} strokeWidth={3} />
        <text x={-200} y={180} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={22} fill="white">
          RIBET
        </text>
      </g>
      <g opacity={kR}>
        <path d="M 150 40 L 250 40 L 230 130 L 170 130 Z" fill="#5A4632" stroke={C.ink} strokeWidth={3} />
        <PineCan x={200} y={-30} s={0.6} />
        <PineSlice x={150} y={20} s={0.5} />
        <rect x={140} y={150} width={120} height={44} rx={8} fill={V3.amber} stroke={C.ink} strokeWidth={3} />
        <text x={200} y={180} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={22} fill={V3.navy}>
          TENANG
        </text>
      </g>
    </g>
  );
};

/** B11 — tiga sub-shot: 11a ekstrak/enzim (0-173), 11b kemasan Ayam Nanas (173-292),
 * 11c klaim rasa + Part 2 (292-). */
const ExtractFlow: React.FC<{x: number; y: number; frame: number}> = ({x, y, frame}) => {
  const kB = prog(frame, 173, 185, eOut);
  const kC = prog(frame, 292, 304, eOut);
  const dropK = prog(frame, 20, 60, eOut);
  return (
    <g transform={`translate(${x} ${y})`}>
      <g opacity={1 - kB}>
        <PineSlice x={-140} y={-20} />
        <path d="M -60 -20 L 20 -20" fill="none" stroke={V3.amber} strokeWidth={8} strokeLinecap="round" strokeDasharray="90 90" strokeDashoffset={90 * (1 - dropK)} />
        <g transform={`translate(60 ${-60 + dropK * 80})`} opacity={dropK}>
          <path d="M 0 -24 C 16 0 20 12 20 22 A 20 20 0 1 1 -20 22 C -20 12 -16 0 0 -24 Z" fill="#F9E08A" stroke={C.ink} strokeWidth={3} />
        </g>
        <text x={120} y={90} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={24} fill={V3.amber}>
          BROMELAIN
        </text>
      </g>
      <g opacity={kB * (1 - kC)}>
        <rect x={-200} y={-110} width={400} height={220} rx={16} fill={V3.cream} stroke={C.ink} strokeWidth={3} />
        <g transform="translate(-60 0)">
          <ellipse cx={0} cy={30} rx={70} ry={44} fill="white" stroke={C.ink} strokeWidth={3} />
          <circle cx={56} cy={-24} r={26} fill="white" stroke={C.ink} strokeWidth={3} />
          <path d="M 76 -36 L 90 -24 L 76 -16 Z" fill={V3.amber} stroke={C.ink} strokeWidth={2} />
          <circle cx={64} cy={-30} r={3} fill={C.ink} />
        </g>
        <text x={60} y={-20} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill={V3.navy}>
          AYAM
        </text>
        <text x={60} y={20} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill={V3.navy}>
          NANAS
        </text>
        <text x={60} y={60} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={18} fill={C.ink}>
          SREEYA
        </text>
      </g>
      <g opacity={kC}>
        <rect x={-260} y={-100} width={520} height={200} rx={16} fill={V3.amber} stroke={C.ink} strokeWidth={4} />
        <text x={0} y={-16} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={32} fill={V3.navy}>
          LEBIH EMPUK DAN GURIH
        </text>
        <text x={0} y={36} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill={V3.navy}>
          MENURUT SREEYA
        </text>
        <text x={0} y={76} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={24} fill={V3.navy}>
          PART 2 • CERITA LENGKAPNYA
        </text>
      </g>
    </g>
  );
};

/** B12 — 12a callback B1 (potongan + worried, 0-180), 12b kaleng + centang (180-). */
const CallbackSplit: React.FC<{x: number; y: number; frame: number}> = ({x, y, frame}) => {
  const k = prog(frame, 180, 192, eOut);
  return (
    <g transform={`translate(${x} ${y})`}>
      <g opacity={1 - k}>
        <rect x={-260} y={-140} width={520} height={240} rx={12} fill="#1F2A44" stroke={C.ink} strokeWidth={3} />
        <rect x={-260} y={60} width={520} height={16} fill={V3.amber} stroke={C.ink} strokeWidth={2} />
        <Pine x={-120} y={0} />
        <PineSlice x={120} y={0} pale />
      </g>
      <g opacity={k}>
        <PineCan x={-40} y={0} s={1.0} />
        <g transform="translate(170 -60)">
          <circle r={52} fill={V3.amber} stroke={C.ink} strokeWidth={3} />
          <path d="M -24 0 L -6 20 L 26 -18" fill="none" stroke={V3.navy} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
    </g>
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
  rackCut?: boolean;
  identicalRows?: boolean;
  noRipen?: boolean;
  farmFlow?: boolean;
  canGap?: boolean;
  simpleCard?: boolean;
  canPour?: boolean;
  credibleCard?: boolean;
  twoBaskets?: boolean;
  extractFlow?: boolean;
  callbackSplit?: boolean;
  celebrateOnce?: number; // local frame mulai celebrate SATU hop (B12)
  emoteQ?: number; // local frame pop-in emote '?' (B13)
};

const VISUALS: BeatVisual[] = [
  {
    pose: 'present', face: 'worried', seed: 11, tone: 'cream',
    enterFrom: 'left',
    headTurn: {at: 20, from: 0, to: 2, dur: 12},
    glance: [{at: 30, x: 0.8, y: 0.3, dur: 60}],
    panels: [{text: 'LOTRE BUAH', at: 10, top: 250, fontSize: 44}],
    counter: '01/13',
    rackCut: true,
    book: null,
  },
  {
    pose: 'present', face: 'curious', seed: 23, tone: 'sage',
    glance: [{at: 30, x: 0.8, y: 0, dur: 60}],
    panels: [{text: 'KULIT MENIPU', at: 10, top: 250, fontSize: 44}],
    counter: '02/13',
    identicalRows: true,
    book: null,
  },
  {
    pose: 'present', face: 'thinking', seed: 37, tone: 'cream',
    glance: [{at: 40, x: 0.8, y: -0.2, dur: 60}],
    panels: [{text: 'GULA NGGAK NAMBAH', at: 10, top: 250, fontSize: 40}],
    counter: '03/13',
    noRipen: true,
    book: null,
  },
  {
    pose: 'present', face: 'curious', seed: 51, tone: 'sage',
    glance: [{at: 120, x: 0.8, y: 0, dur: 60}, {at: 320, x: -0.5, y: 0, dur: 60}],
    panels: [{text: 'KEBUN LAMPUNG', at: 10, top: 230, fontSize: 40}, {text: 'DIPOTONG • DIKALENG', sub2: 'RITEL 2023', subSwapAt: 318, at: 113, top: 340, fontSize: 36}],
    counter: '04/13',
    farmFlow: true,
    book: null,
  },
  {
    pose: 'present', face: 'curious', seed: 67, tone: 'cream',
    panels: [{text: 'ADA YANG NGGAK MASUK KALENG', at: 10, top: 250, fontSize: 36}],
    counter: '05/13',
    canGap: true,
    book: null,
  },
  {
    pose: 'present', face: 'curious', seed: 83, tone: 'sage',
    headTurn: {at: 20, from: 0, to: 3, dur: 12},
    panels: [{text: 'JUALAN APA?', sub: 'MADE TO STICK • 2007', at: 10, top: 250, fontSize: 44}],
    counter: '06/13',
    book: 'open', bookTitle: ['MADE TO', 'STICK'], bookYear: '2007', bookAuthor: 'CHIP & DAN HEATH',
  },
  {
    pose: 'present', face: 'curious', faceTo: 'happy', faceAt: 230, seed: 97, tone: 'cream',
    panels: [{text: 'SIMPLE • SELALU MANIS', at: 10, top: 250, fontSize: 40}],
    slamLocal: 227,
    counter: '07/13',
    simpleCard: true,
    book: null,
  },
  {
    pose: 'present', face: 'curious', faceTo: 'happy', faceAt: 97, seed: 111, tone: 'sage',
    glance: [{at: 97, x: 0, y: 0.6, dur: 60}],
    panels: [{text: 'KONKRET • BISA DICICIP', at: 10, top: 250, fontSize: 40}],
    counter: '08/13',
    canPour: true,
    book: null,
  },
  {
    pose: 'present', face: 'proud', seed: 127, tone: 'cream',
    panels: [{text: 'CREDIBLE • MENURUT GGF', at: 10, top: 250, fontSize: 40}],
    counter: '09/13',
    credibleCard: true,
    book: null,
  },
  {
    pose: 'present', face: 'thinking', seed: 141, tone: 'sage',
    glance: [{at: 30, x: -0.7, y: 0, dur: 80}, {at: 120, x: 0.7, y: 0, dur: 80}],
    panels: [{text: 'RIBET VS TENANG', at: 10, top: 250, fontSize: 40}],
    counter: '10/13',
    twoBaskets: true,
    book: null,
  },
  {
    pose: 'present', face: 'curious', seed: 157, tone: 'cream',
    glance: [{at: 180, x: 0.8, y: 0, dur: 60}, {at: 300, x: -0.5, y: -0.2, dur: 60}],
    panels: [{text: 'EKSTRAK NANAS • BROMELAIN', at: 10, top: 230, fontSize: 36}, {text: 'AYAM NANAS • SREEYA', at: 173, top: 340, fontSize: 40}],
    counter: '11/13',
    extractFlow: true,
    book: null,
  },
  {
    pose: 'present', face: 'worried', faceTo: 'happy', faceAt: 180, seed: 171, tone: 'sage',
    celebrateK: 0.4,
    celebrateOnce: 180,
    panels: [{text: 'RASANYA PASTI, TIAP KALI', at: 10, top: 250, fontSize: 40}],
    counter: '12/13',
    callbackSplit: true,
    book: null,
  },
  {
    pose: 'read', face: 'happy', seed: 187, tone: 'cream',
    panels: [{text: 'KOMEN 1 / KOMEN 2', at: 10, top: 250, fontSize: 44}],
    counter: '13/13',
    emoteQ: 130,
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
    const celEnv = v.celebrateOnce !== undefined
      ? prog(frame, v.celebrateOnce, v.celebrateOnce + 6, eOut) * (1 - prog(frame, v.celebrateOnce + 27, v.celebrateOnce + 39, eOut))
      : 1;
    pose = mixPose(pose, celebrate(tg, sd), v.celebrateK * celEnv);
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
                {v.rackCut ? <RackFruit x={261} y={604} frame={frame} /> : null}
                {v.identicalRows ? <IdenticalRows x={261} y={604} frame={frame} /> : null}
                {v.noRipen ? <NoRipen x={261} y={604} frame={frame} /> : null}
                {v.farmFlow ? <FarmFlow x={261} y={560} frame={frame} /> : null}
                {v.canGap ? <CanGap x={261} y={604} frame={frame} /> : null}
                {v.simpleCard ? <SimpleCard x={261} y={600} frame={frame} /> : null}
                {v.canPour ? <CanPour x={261} y={600} frame={frame} /> : null}
                {v.credibleCard ? <CredibleCard x={261} y={600} frame={frame} /> : null}
                {v.twoBaskets ? <TwoBaskets x={261} y={604} frame={frame} /> : null}
                {v.extractFlow ? <ExtractFlow x={261} y={560} frame={frame} /> : null}
                {v.callbackSplit ? <CallbackSplit x={261} y={604} frame={frame} /> : null}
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
          words={WORDS_N}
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
      {v.emoteQ !== undefined ? (
        <div style={{position: 'absolute', left: 820, top: 360, width: 120, height: 120}}>
          <svg width={120} height={120}>
            <QuestionEmote x={60} y={60} k={popK(frame, v.emoteQ, 8)} size={96} />
          </svg>
        </div>
      ) : null}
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
            PART 2 • AYAM NANAS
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

export const NanasKaleng: React.FC = () => {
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
      <Audio src={staticFile('nanas-kaleng-voiceover-f33.mp3')} />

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

export const NANASKALENG_TOTAL = TOTAL;
export const NANASKALENG_FRAMES = 4301;
