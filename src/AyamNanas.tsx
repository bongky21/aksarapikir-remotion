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
import {BEATS, CAPTIONS, DIP_FRAME, KEYWORD_IMPACTS, TOTAL, VO_FRAMES} from './data-ayam-nanas';
import {WORDS_A} from './data-ayam-nanas-words';

/*
 * AyamNanas — Part 2 serial Sunpride (2026-12-08) | Salt, Fat, Acid, Heat (Samin Nosrat, 2017)
 * 12 beat, 1 scene per beat (Beat 7 = seg07+seg08, jeda 1,0 dtk di dalam scene) + rossark engine.
 * §8: U1 slam visual saja (tanpa pop B1, tanpa THWACK B3); U2 label 06 di Beat 6;
 * U3 Beat 7 head tilt + gaze, Beat 11 slide-out + bob + latar geser tanpa bayangan mengecil.
 * Bukti: VO f33 (speed 115), caption NW (307 raw words -> 311, exact-match 311/311).
 * Dip-to-black DIP_FRAME di 'data-ayam-nanas.ts'; render BERURUTAN (satu slot Remotion).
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

/** Wajan + ayam + potongan nanas (B1): wajan geser ke samping (flow), fokus ke ayam + nanas. */
const WokChicken: React.FC<{x: number; y: number; frame: number}> = ({x, y, frame}) => {
  const slideK = prog(frame, 10, 40, eOut);
  return (
    <g transform={`translate(${x} ${y})`}>
      <g transform={`translate(${-260 - slideK * 60} 0)`} opacity={1 - slideK * 0.4}>
        <path d="M -110 0 A 110 60 0 0 0 110 0 Z" fill="#9AA3B2" stroke={C.ink} strokeWidth={3} />
        <rect x={-130} y={-8} width={40} height={10} rx={5} fill={C.ink} />
        <circle cx={-60} cy={-18} r={8} fill={V3.amber} stroke={C.ink} strokeWidth={2} />
        <circle cx={0} cy={-24} r={8} fill="#8FAE8B" stroke={C.ink} strokeWidth={2} />
        <circle cx={60} cy={-18} r={8} fill={V3.amber} stroke={C.ink} strokeWidth={2} />
      </g>
      <g transform="translate(60 10)">
        <ellipse cx={0} cy={40} rx={90} ry={55} fill="white" stroke={C.ink} strokeWidth={3} />
        <circle cx={70} cy={-30} r={34} fill="white" stroke={C.ink} strokeWidth={3} />
        <path d="M 96 -44 L 112 -30 L 96 -22 Z" fill={V3.amber} stroke={C.ink} strokeWidth={2} />
        <circle cx={82} cy={-38} r={4} fill={C.ink} />
        <path d="M 60 -62 Q 70 -78 82 -62" fill={V3.amber} stroke={C.ink} strokeWidth={2} />
        <path d="M -70 20 Q -100 40 -70 60" fill="none" stroke={C.ink} strokeWidth={4} />
      </g>
      <g transform="translate(200 60)">
        <circle r={42} fill="#F5D76E" stroke={C.ink} strokeWidth={3} />
        <circle r={14} fill={V3.cream} stroke={C.ink} strokeWidth={2} />
        <circle cx={-22} cy={-18} r={4} fill={C.ink} />
        <circle cx={22} cy={-18} r={4} fill={C.ink} />
        <circle cx={-22} cy={18} r={4} fill={C.ink} />
        <circle cx={22} cy={18} r={4} fill={C.ink} />
      </g>
      <path d="M 40 -80 Q 50 -110 40 -140" fill="none" stroke={V3.cream} strokeWidth={4} strokeLinecap="round" opacity={0.6} />
      <path d="M 80 -80 Q 90 -110 80 -140" fill="none" stroke={V3.cream} strokeWidth={4} strokeLinecap="round" opacity={0.4} />
    </g>
  );
};

/** Kaleng nanas + panah limbah belok + siluet sapi samar (B2). */
const CanPineapple: React.FC<{x: number; y: number; frame: number}> = ({x, y, frame}) => {
  const arrowK = prog(frame, 30, 60, eOut);
  return (
    <g transform={`translate(${x} ${y})`}>
      <g transform="translate(180 -120)" opacity={0.25}>
        <rect x={-60} y={-30} width={120} height={60} rx={20} fill="#5A6577" stroke={C.ink} strokeWidth={2} />
        <circle cx={70} cy={-40} r={24} fill="#5A6577" stroke={C.ink} strokeWidth={2} />
        <line x1={-40} y1={30} x2={-40} y2={70} stroke={C.ink} strokeWidth={6} />
        <line x1={40} y1={30} x2={40} y2={70} stroke={C.ink} strokeWidth={6} />
      </g>
      <g transform="translate(-80 0)">
        <rect x={-70} y={-110} width={140} height={220} rx={10} fill={V3.cream} stroke={C.ink} strokeWidth={3} />
        <rect x={-70} y={-110} width={140} height={30} rx={10} fill="#C9CDD6" stroke={C.ink} strokeWidth={3} />
        <rect x={-55} y={-60} width={110} height={70} rx={6} fill={V3.amber} stroke={C.ink} strokeWidth={2} />
        <text x={0} y={-14} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={22} fill={V3.navy}>
          NANAS
        </text>
        <text x={0} y={50} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={15} fill={C.ink}>
          SUNPRIDE
        </text>
        <circle cx={0} cy={90} r={16} fill="#F5D76E" stroke={C.ink} strokeWidth={2} />
      </g>
      <g transform="translate(60 40)" opacity={arrowK}>
        <path d="M -40 40 L 40 40 L 40 -20" fill="none" stroke={V3.amber} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 40 -44 L 52 -16 L 28 -16 Z" fill={V3.amber} stroke={C.ink} strokeWidth={2} />
        <text x={0} y={90} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={16} fill={V3.amber}>
          LIMBAH
        </text>
      </g>
    </g>
  );
};

/** Ayam + tanda silang merah (B3): pelurusan — jatahnya sapi, ayam dapat ekstraknya. */
const ChickenCross: React.FC<{x: number; y: number; frame: number}> = ({x, y, frame}) => {
  const k = prog(frame, 20, 35, eOut);
  return (
    <g transform={`translate(${x} ${y})`}>
      <g transform="translate(-40 0)">
        <ellipse cx={0} cy={40} rx={90} ry={55} fill="white" stroke={C.ink} strokeWidth={3} />
        <circle cx={70} cy={-30} r={34} fill="white" stroke={C.ink} strokeWidth={3} />
        <path d="M 96 -44 L 112 -30 L 96 -22 Z" fill={V3.amber} stroke={C.ink} strokeWidth={2} />
        <circle cx={82} cy={-38} r={4} fill={C.ink} />
      </g>
      <g transform={`translate(120 -40) scale(${0.6 + 0.4 * k})`} opacity={k}>
        <line x1={-50} y1={-50} x2={50} y2={50} stroke="#E5484D" strokeWidth={14} strokeLinecap="round" />
        <line x1={50} y1={-50} x2={-50} y2={50} stroke="#E5484D" strokeWidth={14} strokeLinecap="round" />
      </g>
    </g>
  );
};

/** Diagram 3 langkah (B4): nanas -> ekstrak -> pakan -> ayam + badge tanggal + klaim. */
const ThreeStep: React.FC<{x: number; y: number; frame: number}> = ({x, y, frame}) => {
  const nodes = [
    {label: 'NANAS', sub: 'buahnya'},
    {label: 'EKSTRAK', sub: 'bromelain'},
    {label: 'PAKAN', sub: 'campur pakan'},
    {label: 'AYAM', sub: 'broiler'},
  ];
  return (
    <g transform={`translate(${x} ${y})`}>
      {nodes.map((n, i) => {
        const k = prog(frame, 10 + i * 12, 10 + i * 12 + 12, eOut);
        const cx = -210 + i * 140;
        return (
          <g key={i} transform={`translate(${cx} 0) scale(${0.7 + 0.3 * k})`} opacity={k}>
            <rect x={-60} y={-70} width={120} height={110} rx={12} fill={i === 3 ? V3.amber : '#1F2A44'} stroke={C.ink} strokeWidth={3} />
            <text x={0} y={-8} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={20} fill={i === 3 ? V3.navy : 'white'}>
              {n.label}
            </text>
            <text x={0} y={22} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={14} fill={i === 3 ? V3.navy : V3.amber}>
              {n.sub}
            </text>
            {i < 3 ? (
              <path d="M 66 -24 L 78 -15 L 66 -6" fill="none" stroke={V3.amber} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
            ) : null}
          </g>
        );
      })}
      <g transform="translate(0 90)">
        <rect x={-190} y={-22} width={380} height={44} rx={8} fill={V3.amber} stroke={C.ink} strokeWidth={3} />
        <text x={0} y={8} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={19} fill={V3.navy}>
          KUARTAL KEDUA 2021
        </text>
      </g>
      <g transform="translate(0 150)">
        <rect x={-90} y={-20} width={180} height={40} rx={20} fill="#1F2A44" stroke={C.ink} strokeWidth={3} />
        <text x={0} y={8} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={18} fill="white">
          KATA SREEYA
        </text>
      </g>
    </g>
  );
};

/** Label breakdown mekanisme (B5) — dipakai di dalam Mechanism. */
const BREAKDOWN_AYAM: [string, string, string][] = [
  ['01', 'Ekstrak nanas', 'dari nanas'],
  ['02', 'Bromelain', 'enzim pemecah protein'],
  ['03', 'Pakan ayam', 'masuk lewat pakan'],
  ['04', 'Usus sehat', 'pencernaan lebih sehat'],
  ['05', 'Ayam broiler', 'hasil akhirnya'],
];

/** Mekanisme 3 fase (B5, K2): (a) rantai terakit 1,0 dtk + push-in 1-2%;
 * (b) label 01-05; (c) diagram usus + gunting motong pita. Fase berurutan,
 * tidak tumpuk. DILARANG: zoom serat daging / nanas dilumurkan ke daging. */
const Mechanism: React.FC<{x: number; y: number; frame: number; len: number}> = ({x, y, frame, len}) => {
  const chainK = 1 - prog(frame, 25, 35, eOut);
  const labelOut = 1 - prog(frame, 115, 130, eOut);
  const gutK = prog(frame, 110, 125, eOut);
  const cutK = prog(frame, 150, 165, eOut);
  return (
    <g transform={`translate(${x} ${y})`}>
      <g opacity={chainK} transform={`scale(${1 + 0.02 * prog(frame, 0, 30, eOut)})`}>
        {['NANAS', 'EKSTRAK', 'PAKAN'].map((t, i) => (
          <g key={i} transform={`translate(${-140 + i * 140} -180)`}>
            <circle r={34} fill={i === 1 ? V3.amber : '#1F2A44'} stroke={C.ink} strokeWidth={3} />
            <text x={0} y={7} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={15} fill={i === 1 ? V3.navy : 'white'}>
              {t}
            </text>
          </g>
        ))}
      </g>
      <g opacity={labelOut}>
        {BREAKDOWN_AYAM.map((r, i) => {
          const k = prog(frame, 10 + i * 2, 10 + i * 2 + 8, eOut);
          return (
            <g key={i} opacity={k} transform={`translate(${(1 - k) * -40} 0)`}>
              <LabelRow x={-280} y={-140 + i * 52} num={r[0]} label={r[1]} sub={r[2]} hot={i === 1} />
            </g>
          );
        })}
      </g>
      <g opacity={gutK}>
        <path d="M -260 40 Q -130 -40 0 40 Q 130 120 220 40" fill="none" stroke="#8FAE8B" strokeWidth={26} strokeLinecap="round" />
        <path d="M -210 0 L -180 20 L -210 40 Z" fill={V3.amber} stroke={C.ink} strokeWidth={2} />
        <text x={-260} y={-20} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={16} fill={V3.cream}>
          PAKAN MASUK
        </text>
        <text x={170} y={100} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={16} fill={V3.cream}>
          NUTRISI TERSERAP
        </text>
        <g transform="translate(0 170)">
          <rect x={-160} y={-14} width={160 - cutK * 40} height={28} rx={14} fill={V3.amber} stroke={C.ink} strokeWidth={3} />
          <rect x={40 + cutK * 40} y={-14} width={120 - cutK * 40} height={28} rx={14} fill={V3.amber} stroke={C.ink} strokeWidth={3} />
          <text x={0} y={-30} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={14} fill={V3.cream}>
            PITA PROTEIN
          </text>
          <g transform={`translate(0 -6) rotate(${Math.sin((frame - 130) / 6) * 8 * prog(frame, 130, 145, eOut)})`}>
            <circle cx={-14} cy={-16} r={10} fill="none" stroke={C.ink} strokeWidth={3} />
            <circle cx={14} cy={-16} r={10} fill="none" stroke={C.ink} strokeWidth={3} />
            <line x1={-8} y1={-8} x2={-22} y2={14} stroke={C.ink} strokeWidth={4} strokeLinecap="round" />
            <line x1={8} y1={-8} x2={22} y2={14} stroke={C.ink} strokeWidth={4} strokeLinecap="round" />
          </g>
        </g>
      </g>
    </g>
  );
};

/** Tiga kartu kutipan (B6): klaim rasa selalu diatribusi; kartu ke-3 = disclaimer + label 06 (U2). */
const QuoteCards: React.FC<{x: number; y: number; frame: number}> = ({x, y, frame}) => {
  const cards = [
    {q: 'LEBIH EMPUK DAN GURIH', src: 'KATA SREEYA', hot: true, dash: false},
    {q: 'LEBIH JUICY, LEBIH LEMBUT, KURANG BAU', src: 'KATA PELANGGAN', hot: false, dash: false},
    {q: 'BELUM DITEMUKAN UJI INDEPENDEN', src: 'LABEL 06 • KLAIM SREEYA', hot: false, dash: true},
  ];
  return (
    <g transform={`translate(${x} ${y})`}>
      {cards.map((c, i) => {
        const k = prog(frame, 10 + i * 2, 10 + i * 2 + 10, eOut);
        const cy = -130 + i * 130;
        return (
          <g key={i} transform={`translate(0 ${cy})`} opacity={k}>
            <rect x={-280} y={-52} width={560} height={104} rx={12} fill={c.hot ? V3.amber : c.dash ? '#3A4356' : '#1F2A44'} stroke={C.ink} strokeWidth={3} strokeDasharray={c.dash ? '10 8' : undefined} />
            <text x={-256} y={-8} fontFamily={FONT} fontWeight={900} fontSize={20} fill={c.hot ? V3.navy : 'white'}>
              {c.q}
            </text>
            <text x={-256} y={26} fontFamily={FONT} fontWeight={700} fontSize={15} fill={c.hot ? V3.navy : V3.amber}>
              {c.src}
            </text>
            <text x={250} y={-8} fontFamily={FONT} fontWeight={900} fontSize={28} fill={c.hot ? V3.navy : V3.amber}>
              &ldquo;
            </text>
          </g>
        );
      })}
    </g>
  );
};

/** Split screen dapur vs peternakan (B7): kiri marut nanas + daging direndam, kanan pakan. */
const SplitKitchenFarm: React.FC<{x: number; y: number; frame: number}> = ({x, y, frame}) => (
  <g transform={`translate(${x} ${y})`}>
    <g transform="translate(-135 0)">
      <rect x={-125} y={-140} width={250} height={280} rx={12} fill="#1F2A44" stroke={C.ink} strokeWidth={3} />
      <text x={0} y={-100} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={20} fill="white">
        DI RUMAH
      </text>
      <rect x={-90} y={-60} width={60} height={80} rx={8} fill={V3.cream} stroke={C.ink} strokeWidth={3} />
      <circle cx={-60} cy={-20} r={14} fill="#F5D76E" stroke={C.ink} strokeWidth={2} />
      <ellipse cx={60} cy={0} rx={45} ry={30} fill={V3.amber} stroke={C.ink} strokeWidth={3} />
      <text x={60} y={-2} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={13} fill={V3.navy}>
        DAGING
      </text>
      <text x={60} y={18} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={11} fill={V3.navy}>
        DIRENDAM
      </text>
    </g>
    <g transform="translate(135 0)">
      <rect x={-125} y={-140} width={250} height={280} rx={12} fill="#2A4A2E" stroke={C.ink} strokeWidth={3} />
      <text x={0} y={-100} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={18} fill="white">
        DI PETERNAKAN
      </text>
      <rect x={-70} y={20} width={140} height={50} rx={10} fill={V3.amber} stroke={C.ink} strokeWidth={3} />
      <text x={0} y={52} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={13} fill={V3.navy}>
        PAKAN + EKSTRAK
      </text>
      <g transform="translate(0 -40)">
        <ellipse cx={0} cy={20} rx={40} ry={26} fill="white" stroke={C.ink} strokeWidth={3} />
        <circle cx={34} cy={-14} r={16} fill="white" stroke={C.ink} strokeWidth={3} />
      </g>
    </g>
    <line x1={0} y1={-140} x2={0} y2={140} stroke={V3.amber} strokeWidth={6} />
  </g>
);

/** 4 kartu unsur (B8): Asam menyala amber (satu aksen jenuh). */
const ElementCards: React.FC<{x: number; y: number; frame: number}> = ({x, y, frame}) => {
  const cards = ['GARAM', 'LEMAK', 'ASAM', 'PANAS'];
  return (
    <g transform={`translate(${x} ${y})`}>
      {cards.map((label, i) => {
        const k = prog(frame, 10 + i * 8, 10 + i * 8 + 12, eOut);
        const cx = -210 + i * 140;
        const hot = label === 'ASAM';
        return (
          <g key={i} transform={`translate(${cx} ${(1 - k) * 40})`} opacity={k}>
            <rect x={-65} y={-80} width={130} height={160} rx={12} fill={hot ? V3.amber : '#1F2A44'} stroke={C.ink} strokeWidth={hot ? 5 : 3} />
            <text x={0} y={8} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={22} fill={hot ? V3.navy : 'white'}>
              {label}
            </text>
            {hot ? <circle cx={0} cy={-42} r={10} fill={V3.navy} /> : null}
          </g>
        );
      })}
    </g>
  );
};

/** Tunas kecil tumbuh (B9): unsur kecil di awal. */
const Sprout: React.FC<{x: number; y: number; frame: number; len: number}> = ({x, y, frame, len}) => {
  const k = prog(frame, 10, len - 10, eOut);
  return (
    <g transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * k})`}>
      <ellipse cx={0} cy={60} rx={70} ry={20} fill="#1F2A44" stroke={C.ink} strokeWidth={3} />
      <path d="M 0 60 L 0 -40" stroke="#8FAE8B" strokeWidth={8} strokeLinecap="round" />
      <path d="M 0 -20 Q -50 -60 -80 -40 Q -40 -10 0 -20" fill="#8FAE8B" stroke={C.ink} strokeWidth={2} />
      <path d="M 0 -30 Q 50 -70 80 -50 Q 40 -20 0 -30" fill="#8FAE8B" stroke={C.ink} strokeWidth={2} />
    </g>
  );
};

/** Etalase ritel generik (B10): 5 varian, TANPA logo toko, TANPA harga. */
const Etalase: React.FC<{x: number; y: number; frame: number}> = ({x, y, frame}) => {
  const variants = ['POTONG 8', 'POTONG 9', 'FILLET', 'DADA BONELESS', 'KATSU'];
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-280} y={-90} width={560} height={180} rx={12} fill="#1F2A44" stroke={C.ink} strokeWidth={3} />
      <rect x={-280} y={90} width={560} height={14} fill={V3.amber} stroke={C.ink} strokeWidth={2} />
      {variants.map((v, i) => {
        const k = prog(frame, 10 + i * 8, 10 + i * 8 + 10, eOut);
        const cx = -190 + (i % 3) * 190;
        const cy = i < 3 ? -30 : 50;
        return (
          <g key={i} transform={`translate(${cx} ${cy}) scale(${0.7 + 0.3 * k})`} opacity={k}>
            <rect x={-80} y={-24} width={160} height={48} rx={24} fill={i === 4 ? V3.amber : V3.cream} stroke={C.ink} strokeWidth={2.5} />
            <text x={0} y={7} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={17} fill={V3.navy}>
              {v}
            </text>
          </g>
        );
      })}
    </g>
  );
};

/** Pintu/tirai + ayam pamit + sapi muncul (B11, U3): slide-out + bob + latar
 * geser; TANPA bayangan mengecil. */
const DoorCow: React.FC<{x: number; y: number; frame: number; len: number}> = ({x, y, frame, len}) => {
  const exitK = prog(frame, 10, len - 10, eOut);
  const cowK = prog(frame, 100, 160, eOut);
  const bgShift = exitK * 60;
  return (
    <g transform={`translate(${x} ${y})`}>
      <g transform={`translate(${-bgShift} 0)`}>
        <rect x={-280} y={-120} width={560} height={240} rx={12} fill="#2A4A2E" stroke={C.ink} strokeWidth={3} />
        <line x1={-280} y1={60} x2={280} y2={60} stroke={C.ink} strokeWidth={4} />
      </g>
      <g transform="translate(0 0)">
        <rect x={-120} y={-140} width={240} height={280} rx={8} fill="#1F2A44" stroke={C.ink} strokeWidth={3} />
        <rect x={-120} y={-140} width={60} height={280} fill={V3.amber} stroke={C.ink} strokeWidth={2} opacity={0.9} />
        <rect x={60} y={-140} width={60} height={280} fill={V3.amber} stroke={C.ink} strokeWidth={2} opacity={0.9} />
      </g>
      <g transform={`translate(-190 40) scale(${0.6 + 0.4 * cowK})`} opacity={cowK}>
        <rect x={-60} y={-30} width={120} height={60} rx={20} fill="#F1E8D7" stroke={C.ink} strokeWidth={2} />
        <ellipse cx={-20} cy={-8} rx={22} ry={14} fill="#5A6577" stroke={C.ink} strokeWidth={2} />
        <circle cx={70} cy={-40} r={24} fill="#F1E8D7" stroke={C.ink} strokeWidth={2} />
        <circle cx={78} cy={-34} r={3} fill={C.ink} />
        <line x1={-40} y1={30} x2={-40} y2={70} stroke={C.ink} strokeWidth={6} />
        <line x1={40} y1={30} x2={40} y2={70} stroke={C.ink} strokeWidth={6} />
      </g>
      <g transform={`translate(${exitK * 320} ${Math.sin(frame / 5) * 3 * exitK})`}>
        <ellipse cx={0} cy={40} rx={70} ry={44} fill="white" stroke={C.ink} strokeWidth={3} />
        <circle cx={56} cy={-24} r={26} fill="white" stroke={C.ink} strokeWidth={3} />
        <path d="M 76 -36 L 90 -24 L 76 -16 Z" fill={V3.amber} stroke={C.ink} strokeWidth={2} />
        <circle cx={64} cy={-30} r={3} fill={C.ink} />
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
  wokChicken?: boolean;
  canPineapple?: boolean;
  chickenCross?: boolean;
  threeStep?: boolean;
  mechanism?: boolean;
  quoteCards?: boolean;
  splitScreen?: boolean;
  elementCards?: boolean;
  sprout?: boolean;
  etalase?: boolean;
  doorCow?: boolean;
};

const VISUALS: BeatVisual[] = [
  {
    pose: 'present', face: 'curious', seed: 11, tone: 'cream',
    enterFrom: 'left',
    glance: [{at: 40, x: 0.8, y: -0.2, dur: 60}],
    panels: [{text: 'ENAKNYA DIATUR DARI AWAL', at: 10, top: 250, fontSize: 40}],
    counter: '01/12',
    wokChicken: true,
    book: null,
  },
  {
    pose: 'present', face: 'curious', seed: 23, tone: 'sage',
    headTurn: {at: 20, from: 0, to: 3, dur: 12},
    glance: [{at: 30, x: 0.8, y: 0, dur: 60}],
    panels: [{text: 'LIMBAHNYA KE MANA?', at: 10, top: 250, fontSize: 44}],
    counter: '02/12',
    canPineapple: true,
    book: null,
  },
  {
    pose: 'present', face: 'thinking', seed: 37, tone: 'cream',
    headTurn: {at: 30, from: 0, to: 2, dur: 12},
    glance: [{at: 30, x: 0.8, y: 0, dur: 40}],
    panels: [{text: 'JATAHNYA SAPI', at: 10, top: 230, fontSize: 44}, {text: 'AYAM DAPAT EKSTRAKNYA', at: 86, top: 340, fontSize: 40}],
    slamLocal: 156,
    counter: '03/12',
    chickenCross: true,
    book: null,
  },
  {
    pose: 'read', face: 'thinking', seed: 51, tone: 'sage',
    armPump: {at: 10, amp: 4, period: 40},
    panels: [{text: 'AYAM NANAS', sub: 'SREEYA • ANAK USAHA GGP', at: 10, top: 250, fontSize: 44}],
    counter: '04/12', page: '1',
    threeStep: true,
    book: null,
  },
  {
    pose: 'present', face: 'curious', seed: 67, tone: 'cream',
    panels: [{text: 'BROMELAIN', sub: 'GUNTING KECIL', at: 10, top: 250, fontSize: 44}],
    slamLocal: 32,
    counter: '05/12',
    mechanism: true,
    book: null,
  },
  {
    pose: 'present', face: 'curious', faceTo: 'happy', faceAt: 100, seed: 83, tone: 'sage',
    panels: [{text: 'LEBIH EMPUK DAN GURIH', sub: 'KATA SREEYA • KATA PELANGGAN', at: 10, top: 250, fontSize: 40}],
    counter: '06/12',
    quoteCards: true,
    book: null,
  },
  {
    pose: 'present', face: 'curious', seed: 97, tone: 'cream',
    headTurn: {at: 40, from: 0, to: 2, dur: 12},
    glance: [{at: 40, x: -0.7, y: 0, dur: 100}, {at: 220, x: 0.7, y: 0, dur: 100}],
    panels: [{text: 'ENZIMNYA SAMA, JALURNYA BEDA', at: 10, top: 250, fontSize: 36}],
    counter: '07/12',
    splitScreen: true,
    book: null,
  },
  {
    pose: 'present', face: 'proud', seed: 111, tone: 'sage',
    celebrateK: 0.4,
    glance: [{at: 10, x: 0.5, y: -0.2, dur: 40}],
    panels: [{text: 'SALT, FAT, ACID, HEAT', sub: 'SAMIN NOSRAT 2017', at: 10, top: 250, fontSize: 40}],
    slamLocal: 235,
    counter: '08/12',
    elementCards: true,
    book: 'open', bookTitle: ['SALT, FAT,', 'ACID, HEAT'], bookYear: '2017', bookAuthor: 'SAMIN NOSRAT',
  },
  {
    pose: 'present', face: 'happy', seed: 127, tone: 'cream',
    panels: [{text: 'UNSUR KECIL DI AWAL', at: 10, top: 250, fontSize: 44}],
    counter: '09/12',
    sprout: true,
    book: null,
  },
  {
    pose: 'present', face: 'curious', seed: 141, tone: 'sage',
    panels: [{text: 'KETEMU DIJUAL DI MANA?', at: 10, top: 250, fontSize: 40}],
    counter: '10/12',
    etalase: true,
    book: null,
  },
  {
    pose: 'present', face: 'curious', faceTo: 'happy', faceAt: 100, seed: 157, tone: 'cream',
    panels: [{text: 'BESOK PART 3', sub: 'BONANZA BEEF', at: 10, top: 250, fontSize: 44}],
    counter: '11/12',
    doorCow: true,
    book: null,
  },
  {
    pose: 'read', face: 'happy', seed: 171, tone: 'sage',
    headTurn: {at: 50, from: 0, to: 3, dur: 12},
    panels: [{text: 'PALING KAGET YANG MANA?', sub: 'KOMEN 1 ATAU 2', at: 10, top: 250, fontSize: 40}, {text: 'BERSAMBUNG', at: 200, top: 340, fontSize: 44}],
    counter: '12/12',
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
                {v.wokChicken ? <WokChicken x={261} y={604} frame={frame} /> : null}
                {v.canPineapple ? <CanPineapple x={261} y={604} frame={frame} /> : null}
                {v.chickenCross ? <ChickenCross x={261} y={604} frame={frame} /> : null}
                {v.threeStep ? <ThreeStep x={261} y={560} frame={frame} /> : null}
                {v.mechanism ? <Mechanism x={261} y={560} frame={frame} len={len} /> : null}
                {v.quoteCards ? <QuoteCards x={261} y={600} frame={frame} /> : null}
                {v.splitScreen ? <SplitKitchenFarm x={261} y={620} frame={frame} /> : null}
                {v.elementCards ? <ElementCards x={261} y={620} frame={frame} /> : null}
                {v.sprout ? <Sprout x={261} y={620} frame={frame} len={len} /> : null}
                {v.etalase ? <Etalase x={261} y={620} frame={frame} /> : null}
                {v.doorCow ? <DoorCow x={261} y={620} frame={frame} len={len} /> : null}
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
          words={WORDS_A}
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
            BESOK PART 3 • BONANZA BEEF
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

export const AyamNanas: React.FC = () => {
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
      <Audio src={staticFile('ayam-nanas-voiceover-f33.mp3')} />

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

export const AYAMNANAS_TOTAL = TOTAL;
export const AYAMNANAS_FRAMES = 4016;
