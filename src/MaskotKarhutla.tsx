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
import {FLOOR} from './stickman/environment/Furniture';
import {BulbEmote, QuestionEmote, emotePop, popK} from './stickman/environment/Emotes';
import {eInOut, eOut, keysObj, lerp, noise, prog} from './stickman/motion/ease';
import {C, FONT, FPS} from './stickman/styles/palette';
import {V3} from './stickman/styles/paletteV3';
import {MascotTunas} from './mascot/MascotTunas';
import type {TunasExprName, TunasFaceVals, Word} from './mascot/expressions';
import {tunasEmotionTransition} from './mascot/expressions';
import type {TunasPose} from './mascot/poses';
import {celebrate, idle, mixPose, present, read, sit} from './mascot/poses';
import {BEATS, CAPTIONS, TOTAL} from './data-karhutla';
import {WORDS_K} from './data-karhutla-words';

/*
 * MaskotKarhutla — video FB Pro "Karhutla x Ostrom" v2 (KRITIS), 99.33 dtk.
 * Naskah final 202 kata / 36 kalimat (draf v2 disetujui 2026-11-21).
 * 8 beat: HOOK, 1. 1968 HARDIN, 2. BUKTI, 3. 1990 OSTROM, 4. FOOD ESTATE,
 * 5. MPA, PAYOFF, PENUTUP. Karakter gerak = Maskot Tunas (rig src/mascot/).
 *
 * Aturan draf yang dijaga di staging:
 *   - "Bukan" cuma 1x (kalimat 6, Beat 1) — tidak ada penekanan tambahan.
 *   - Tahun HANYA di layar: 1968 (Beat 1), 1990 + 2009 (Beat 3), 2026 (chip sumber).
 *   - Penomoran di layar: counter 1/3-3/3 untuk 3 prinsip Ostrom (Beat 3).
 *   - Teks layar wajib "3 DARI 8 ATURAN OSTROM" (Beat 3, banner amber).
 *   - Angka di layar bawa scope + sumber (ledger): "313.777 HA - JAN-SEP 2026 -
 *     MAPBIOMAS", "1.433 HOTSPOT - 1-8 NOV 2026 - WALHI", "8.324 TITIK PANAS -
 *     JAN-OKT 2026 - WALHI", "1.834 TITIK DI FOOD ESTATE".
 *   - Micro-shift: Tunas MENUTUP buku di PENUTUP (buku terbuka -> tertutup).
 *   - Screenshot Line (Payoff): "Asapnya berkurang, tapi penderitaan warga
 *     masih jalan terus." (parafrasa WALHI) di quote panel, hold ke PENUTUP.
 *   - CTA biner: "Komen 1 kalau serius, komen 2 kalau nggak." (end-card).
 *   - Gear change di ~50% (frame 1490, lokal Beat 3 f438): punch-in kamera
 *     1.15 -> 1.25 + chip prinsip ke-2.
 *   - Snap "Selesai katamu." (global f804, lokal Beat 2 f113): "!" pop +
 *     caption keyword slam di f800.
 *   - Keyword slam = 4f sebelum kata pertama unit keyword (R1):
 *     "313.777 hektare." f102, "Selesai katamu." f800, "jalan terus." f2508.
 *
 * Counter angka (beda dari v3): frasa angka di sini panjang (5 kata, ~2 dtk),
 * jadi counter menghitung SELAMA frasa diucapkan dan mendarat (pulse) saat
 * kata terakhir frasa selesai — caption keyword tetap slam di awal unit.
 */

const BG = V3.navy;
const SCALE = 2.0;
const EMPHASIZED = Easing.bezier(0.05, 0.7, 0.1, 1);
const EXPO_OUT = Easing.out(Easing.exp);

const F = (s: number) => Math.round(s * 30);
const SCENES = BEATS.map((b) => ({label: b.label, from: F(b.start), len: F(b.end) - F(b.start)}));

/** R8: satu gaya transisi untuk seluruh video — 18f slide-in dari kanan + fade. */
const useEnter = (frame: number) => {
  const k = prog(frame, 0, 18, EMPHASIZED);
  return {x: (1 - k) * 80, o: k};
};

/** Keyword slam anchor karhutla: 4f sebelum kata pertama unit keyword. */
const keywordImpactFrame = (unitStart: number): number => Math.round(unitStart * FPS) - 4;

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

/** "!" — emote seru (salinan dari MaskotSejarahKomputer, pola QuestionMark). */
const ExclaimEmote: React.FC<{x: number; y: number; k: number; size?: number}> = ({x, y, k, size = 84}) => {
  const {scale, opacity} = emotePop(k);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      <circle r={size / 2} fill={V3.amber} stroke={C.ink} strokeWidth={3} />
      <text y={size * 0.28} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={size * 0.72} fill={C.ink}>
        !
      </text>
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Props karhutla (SVG inline, digambar dengan kode — bukan gambar)    */
/* ------------------------------------------------------------------ */

/** Lidah api 3 lapis + flicker. x,y = alas api (world). */
const Flame: React.FC<{x: number; y: number; s?: number; frame: number; seed?: number}> = ({
  x,
  y,
  s = 1,
  frame,
  seed = 0,
}) => {
  const fl = 1 + 0.09 * Math.sin(frame * 0.35 + seed * 1.7);
  const fl2 = 1 + 0.12 * Math.sin(frame * 0.5 + seed * 2.3 + 1);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g transform={`scale(1 ${fl})`}>
        <path d="M 0 0 C -46 -34 -38 -104 0 -152 C 38 -104 46 -34 0 0 Z" fill="#E86A1C" stroke={C.ink} strokeWidth={3} strokeLinejoin="round" />
      </g>
      <g transform={`scale(0.62 ${fl2}) translate(0 -18)`}>
        <path d="M 0 0 C -30 -22 -24 -68 0 -100 C 24 -68 30 -22 0 0 Z" fill={V3.amber} stroke={C.ink} strokeWidth={2.5} strokeLinejoin="round" />
      </g>
      <g transform={`scale(0.34 ${fl}) translate(0 -30)`}>
        <path d="M 0 0 C -16 -12 -13 -38 0 -56 C 13 -38 16 -12 0 0 Z" fill={V3.yellow} />
      </g>
    </g>
  );
};

/** Asap: 3 lingkaran naik + memudar, loop 200f. */
const Smoke: React.FC<{x: number; y: number; frame: number; seed?: number}> = ({x, y, frame, seed = 0}) => (
  <g opacity={0.55}>
    {[0, 1, 2].map((i) => {
      const p = ((frame * 0.9 + i * 67 + seed * 31) % 200) / 200;
      return (
        <circle
          key={i}
          cx={x + Math.sin((frame + i * 50) * 0.05) * 18}
          cy={y - p * 220}
          r={14 + p * 34}
          fill="#8A8A8A"
          opacity={(1 - p) * 0.5}
        />
      );
    })}
  </g>
);

/** Buku besar terbuka di atas meja. Judul di halaman kiri, tahun + penulis di kanan. */
const BigBook: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  title: string[];
  year: string;
  author: string;
}> = ({x, y, w = 560, h = 340, title, year, author}) => (
  <g transform={`translate(${x} ${y})`}>
    {/* meja */}
    <rect x={-w / 2 - 40} y={h / 2 - 6} width={w + 80} height={26} rx={6} fill={V3.wood} stroke={C.ink} strokeWidth={3} />
    <rect x={-w / 2 - 20} y={h / 2 + 20} width={24} height={FLOOR - (y + h / 2 + 20)} fill={V3.woodDark} stroke={C.ink} strokeWidth={2.5} />
    <rect x={w / 2 - 4} y={h / 2 + 20} width={24} height={FLOOR - (y + h / 2 + 20)} fill={V3.woodDark} stroke={C.ink} strokeWidth={2.5} />
    {/* sampul */}
    <path
      d={`M ${-w / 2} ${-h / 2 + 14} Q 0 ${-h / 2 - 14} ${w / 2} ${-h / 2 + 14} L ${w / 2} ${h / 2 - 14} Q 0 ${h / 2 + 14} ${-w / 2} ${h / 2 - 14} Z`}
      fill={V3.amber}
      stroke={C.ink}
      strokeWidth={3}
      strokeLinejoin="round"
    />
    {/* halaman kiri */}
    <path
      d={`M ${-w / 2 + 14} ${-h / 2 + 26} Q ${-w / 4} ${-h / 2 + 8} -14 ${-h / 2 + 26} L -14 ${h / 2 - 26} Q ${-w / 4} ${h / 2 - 8} ${-w / 2 + 14} ${h / 2 - 26} Z`}
      fill={V3.cream}
      stroke={C.ink}
      strokeWidth={2.5}
    />
    {/* halaman kanan */}
    <path
      d={`M 14 ${-h / 2 + 26} Q ${w / 4} ${-h / 2 + 8} ${w / 2 - 14} ${-h / 2 + 26} L ${w / 2 - 14} ${h / 2 - 26} Q ${w / 4} ${h / 2 - 8} 14 ${h / 2 - 26} Z`}
      fill={V3.cream}
      stroke={C.ink}
      strokeWidth={2.5}
    />
    <line x1={0} y1={-h / 2 + 22} x2={0} y2={h / 2 - 22} stroke={C.ink} strokeWidth={3} />
    {/* judul */}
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
    <text x={w / 4} y={-h / 2 + 96} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={64} fill={C.ink}>
      {year}
    </text>
    <text x={w / 4} y={-h / 2 + 150} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={24} fill={C.ink}>
      {author}
    </text>
  </g>
);

/** Buku tertutup (micro-shift PENUTUP): sampul amber + judul 2 baris. */
const ClosedBook: React.FC<{x: number; y: number; w?: number; h?: number; title: string[]; year: string}> = ({
  x,
  y,
  w = 420,
  h = 300,
  title,
  year,
}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2 - 40} y={h / 2 - 6} width={w + 80} height={26} rx={6} fill={V3.wood} stroke={C.ink} strokeWidth={3} />
    <rect x={-w / 2 - 20} y={h / 2 + 20} width={24} height={FLOOR - (y + h / 2 + 20)} fill={V3.woodDark} stroke={C.ink} strokeWidth={2.5} />
    <rect x={w / 2 - 4} y={h / 2 + 20} width={24} height={FLOOR - (y + h / 2 + 20)} fill={V3.woodDark} stroke={C.ink} strokeWidth={2.5} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill={V3.amber} stroke={C.ink} strokeWidth={3} />
    <rect x={-w / 2 + 18} y={-h / 2 + 18} width={w - 36} height={h - 36} rx={6} fill="none" stroke={C.ink} strokeWidth={2} />
    {title.map((line, i) => (
      <text key={i} x={0} y={-52 + i * 40} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={32} fill={C.ink}>
        {line}
      </text>
    ))}
    <text x={0} y={56} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={64} fill={C.ink}>
      {year}
    </text>
    <text x={0} y={108} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill={C.ink}>
      ELINOR OSTROM
    </text>
  </g>
);

/** Papan tanda kayu dengan 1-2 baris teks. postH = panjang tiang dari bawah papan. */
const SignBoard: React.FC<{x: number; y: number; w?: number; lines: string[]; sub?: string; postH?: number}> = ({
  x,
  y,
  w = 520,
  lines,
  sub,
  postH = 300,
}) => {
  const boardH = lines.length * 52 + (sub ? 44 : 16);
  const boardBottom = -150 + boardH;
  return (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-16} y={boardBottom} width={18} height={postH} fill={V3.woodDark} stroke={C.ink} strokeWidth={2.5} />
    <rect x={w - 2} y={boardBottom} width={18} height={postH} fill={V3.woodDark} stroke={C.ink} strokeWidth={2.5} />
    <rect x={-30} y={-150} width={w + 60} height={boardH} rx={10} fill={V3.wood} stroke={C.ink} strokeWidth={3} />
    {lines.map((line, i) => (
      <text
        key={i}
        x={w / 2}
        y={-150 + 52 + i * 52}
        textAnchor="middle"
        fontFamily={FONT}
        fontWeight={900}
        fontSize={44}
        fill={V3.cream}
      >
        {line}
      </text>
    ))}
    {sub ? (
      <text x={w / 2} y={-150 + 52 + lines.length * 52} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={V3.amber}>
        {sub}
      </text>
    ) : null}
  </g>
  );
};

/** Ember merah kecil (Beat 5). */
const Bucket: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -34 -70 A 34 34 0 0 1 34 -70" fill="none" stroke={C.ink} strokeWidth={5} />
    <path d="M -40 -70 L -28 0 L 28 0 L 40 -70 Z" fill="#C0392B" stroke={C.ink} strokeWidth={3} strokeLinejoin="round" />
    <rect x={-40} y={-78} width={80} height={14} rx={6} fill="#E74C3C" stroke={C.ink} strokeWidth={3} />
    <ellipse cx={0} cy={-70} rx={34} ry={7} fill="#7FB3D5" stroke={C.ink} strokeWidth={2.5} />
  </g>
);

/** Lahan: kiri hijau (belum dibuka), kanan cokelat beralur (sudah dibuka). */
const FieldSplit: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 900}) => (
  <g transform={`translate(${x} ${y})`}>
    {/* sisi hijau */}
    <rect x={-w / 2} y={0} width={w / 2} height={FLOOR - y} fill={V3.sage} stroke={C.ink} strokeWidth={3} />
    {[-160, -90, -20, 50, 120].map((px) => (
      <g key={px} transform={`translate(${px} ${60 + (px % 3) * 30})`}>
        <circle r={16} fill="#6B9E66" stroke={C.ink} strokeWidth={2.5} />
        <circle cx={-12} cy={8} r={10} fill="#6B9E66" stroke={C.ink} strokeWidth={2.5} />
        <circle cx={12} cy={8} r={10} fill="#6B9E66" stroke={C.ink} strokeWidth={2.5} />
      </g>
    ))}
    {/* sisi cokelat beralur */}
    <rect x={0} y={0} width={w / 2} height={FLOOR - y} fill="#8A6D4B" stroke={C.ink} strokeWidth={3} />
    {[30, 80, 130, 180, 230, 280, 330].map((py, i) => (
      <path
        key={i}
        d={`M 10 ${py} Q ${w / 4} ${py + 14} ${w / 2 - 10} ${py}`}
        fill="none"
        stroke="#6B4F33"
        strokeWidth={7}
        strokeLinecap="round"
      />
    ))}
    <line x1={0} y1={0} x2={0} y2={FLOOR - y} stroke={C.ink} strokeWidth={3} />
  </g>
);

/** Panel angka besar (HTML overlay): label + angka + satuan + sumber.
 * compact = angka lebih kecil (dipakai HOOK supaya tidak menabrak maskot). */
const CounterPanel: React.FC<{
  top: number;
  left?: number;
  show: number;
  label: string;
  value: string;
  unit: string;
  source: string;
  punch?: number;
  compact?: boolean;
}> = ({top, left = 76, show, label, value, unit, source, punch = 1, compact = false}) => (
  <div
    style={{
      position: 'absolute',
      left,
      top,
      transform: `translateY(${(1 - show) * 40}px)`,
      opacity: show,
      textAlign: 'left',
    }}
  >
    <div
      style={{
        fontSize: compact ? 28 : 32,
        fontWeight: 700,
        color: C.bone,
        letterSpacing: 6,
        textShadow:
          '-3px 0 0 #000, 3px 0 0 #000, 0 -3px 0 #000, 0 3px 0 #000, -3px -3px 0 #000, 3px 3px 0 #000, -3px 3px 0 #000, 3px -3px 0 #000',
      }}
    >
      {label}
    </div>
    <div style={{display: 'flex', alignItems: 'baseline', gap: 20}}>
      <span
        style={{
          fontSize: compact ? 80 : 118,
          fontWeight: 900,
          color: '#FFFF00',
          fontVariantNumeric: 'tabular-nums',
          lineHeight: 1,
          transform: `scale(${punch})`,
          display: 'inline-block',
          textShadow:
            '-3px 0 0 #000, 3px 0 0 #000, 0 -3px 0 #000, 0 3px 0 #000, -3px -3px 0 #000, 3px 3px 0 #000, -3px 3px 0 #000, 3px -3px 0 #000',
        }}
      >
        {value}
      </span>
      <span
        style={{
          fontSize: compact ? 40 : 52,
          fontWeight: 900,
          color: 'white',
          textShadow:
            '-3px 0 0 #000, 3px 0 0 #000, 0 -3px 0 #000, 0 3px 0 #000, -3px -3px 0 #000, 3px 3px 0 #000, -3px 3px 0 #000, 3px -3px 0 #000',
        }}
      >
        {unit}
      </span>
    </div>
    <div
      style={{
        marginTop: 6,
        fontSize: compact ? 22 : 24,
        fontWeight: 700,
        color: '#8A8A8A',
        letterSpacing: 3,
        textShadow: '-2px 0 0 #000, 2px 0 0 #000, 0 -2px 0 #000, 0 2px 0 #000',
      }}
    >
      {source}
    </div>
  </div>
);

/** Chip prinsip Ostrom (HTML overlay): nomor counter + teks. */
const PrincipleChip: React.FC<{
  top: number;
  left?: number;
  show: number;
  num: string;
  text: string;
}> = ({top, left = 620, show, num, text}) => (
  <div
    style={{
      position: 'absolute',
      left,
      top,
      width: 460,
      transform: `translateX(${(1 - show) * 60}px)`,
      opacity: show,
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      backgroundColor: '#1F2A44',
      border: '3px solid #E8A82C',
      padding: '18px 20px',
    }}
  >
    <div
      style={{
        backgroundColor: '#E8A82C',
        color: '#1F2A44',
        fontSize: 38,
        fontWeight: 900,
        padding: '8px 14px',
        lineHeight: 1,
        flexShrink: 0,
      }}
    >
      {num}
    </div>
    <div style={{fontSize: 34, fontWeight: 800, color: 'white', lineHeight: 1.1}}>{text}</div>
  </div>
);

/* ------------------------------------------------------------------ */
/* Scenes                                                              */
/* ------------------------------------------------------------------ */

/** HOOK (0-10.64 dtk): kutipan Menlu + counter 313.777 ha Papua.
 * Panel counter masuk f70-88, hitung f88-158, pulse f158 (kata "hektare").
 * Chip Merauke masuk f171-189. Tunas lompat masuk, surprised -> worried f50. */
const HookScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const tg = gFrame / FPS;
  const hopP = prog(frame, 0, 110, (v) => v);
  const wx = lerp(-450, -30, hopP);
  const wy = FLOOR - (frame < 110 ? Math.abs(Math.sin(hopP * Math.PI * 3)) * 28 : 0);
  const base = idle(tg);
  const pose = frame >= 63 ? present(base, prog(frame, 63, 78, eInOut)) : base;
  const face = tunasEmotionTransition(frame, FPS, 'surprised', 'worried', 50);
  const cam = keysObj(frame, [
    [0, {x: -300, y: 32, zoom: 1.05, rot: 0}],
    [SCENES[0].len, {x: -40, y: 32, zoom: 1.15, rot: 0}],
  ]);
  const enter = useEnter(frame);
  const quoteK = prog(frame, 10, 28, EMPHASIZED);
  const panelK = prog(frame, 70, 88, EMPHASIZED);
  const countP = Math.max(0, Math.min(1, (frame - 88) / 70));
  const countVal = Math.round(313777 * (1 - Math.pow(1 - countP, 2.2)));
  const punch =
    frame < 158
      ? 1
      : interpolate(frame, [158, 161, 166], [1, 1.08, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
  return (
    <AbsoluteFill>
      <Camera2D cam={cam} t={t} handheld={0.4} background={BG}>
        <g transform={`translate(${enter.x} 0)`} opacity={enter.o}>
          <Layer depth={0.2}>
            <Background4Layer
              t={t}
              seed={11}
              carrier={{cx: -100, cy: -100, rx: 420, ry: 540, rot: -8, tone: 'cream'}}
              gapX={-80}
              gapHalf={230}
            />
          </Layer>
          <Layer depth={1}>
            <Smoke x={-320} y={FLOOR - 60} frame={frame} seed={1} />
            <Flame x={-360} y={FLOOR} s={0.9} frame={frame} seed={1} />
            <Flame x={-260} y={FLOOR} s={0.7} frame={frame} seed={2} />
            <Smoke x={320} y={FLOOR - 60} frame={frame} seed={3} />
            <Flame x={360} y={FLOOR} s={0.8} frame={frame} seed={4} />
          </Layer>
        </g>
      </Camera2D>
      <MascotInWorld
        wx={wx}
        wy={wy}
        scale={SCALE}
        cam={effCam(cam, t)}
        enterX={enter.x}
        enterO={enter.o}
        pose={pose}
        face={face}
        words={WORDS_K}
        frame={gFrame}
      />
      {/* Kutipan Menlu */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          top: 330,
          width: 1032,
          transform: `translateY(${(1 - quoteK) * 40}px)`,
          opacity: quoteK,
        }}
      >
        <div
          style={{
            fontSize: 54,
            fontWeight: 900,
            color: 'white',
            lineHeight: 1.15,
            textShadow:
              '-3px 0 0 #000, 3px 0 0 #000, 0 -3px 0 #000, 0 3px 0 #000, -3px -3px 0 #000, 3px 3px 0 #000, -3px 3px 0 #000, 3px -3px 0 #000',
          }}
        >
          &ldquo;KARHUTLA SUDAH SELESAI&rdquo;
        </div>
        <div
          style={{
            marginTop: 10,
            fontSize: 28,
            fontWeight: 700,
            color: '#8A8A8A',
            letterSpacing: 4,
            textShadow: '-2px 0 0 #000, 2px 0 0 #000, 0 -2px 0 #000, 0 2px 0 #000',
          }}
        >
          — MENLU, KTT ASEAN
        </div>
      </div>
      {/* D1 fix: panel compact di top 460 (angka 80px) supaya "HA" tidak
          tertutup kepala/daun maskot; chip Merauke DIHAPUS — angkanya sudah
          dibawa caption ("Merauke sendiri" / "hampir 200 ribu."). */}
      <CounterPanel
        top={460}
        show={panelK}
        label="PAPUA KEBAKAR"
        value={countVal.toLocaleString('id-ID')}
        unit="HA"
        source="JAN–SEP 2026 • MAPBIOMAS"
        punch={punch}
        compact
      />
    </AbsoluteFill>
  );
};

/** Beat 1 — HARDIN (10.64-23.02 dtk): buku "The Tragedy of the Commons"
 * 1968 di meja; Tunas menunjuk pakai pensil; "?" pop di re-hook f297. */
const HardinScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const tg = gFrame / FPS;
  const pose = present(idle(tg), prog(frame, 14, 38, eOut));
  const face =
    frame < 290
      ? tunasEmotionTransition(frame, FPS, 'thinking', 'thinking', 290)
      : tunasEmotionTransition(frame, FPS, 'thinking', 'curious', 290);
  const bookX = interpolate(frame, [6, 17], [100, 0], {
    easing: EMPHASIZED,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bookArc = Math.sin(prog(frame, 6, 17, EMPHASIZED) * Math.PI) * 15;
  const bookO = interpolate(frame, [6, 17], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cam = keysObj(frame, [
    [0, {x: 0, y: 32, zoom: 1.05, rot: 0}],
    [18, {x: 0, y: 32, zoom: 1.12, rot: 0}],
    [42, {x: 0, y: 32, zoom: 1.12, rot: 0}],
    [60, {x: 5, y: 32, zoom: 1.08, rot: 0}],
    [SCENES[1].len, {x: 20, y: 32, zoom: 1.1, rot: 0}],
  ]);
  const enter = useEnter(frame);
  const qK = popK(frame, 297, 8); // "?" di "Jadi siapa yang mesti beresin?"
  return (
    <AbsoluteFill>
      <Camera2D cam={cam} t={t} handheld={0.4} background={BG}>
        <g transform={`translate(${enter.x} 0)`} opacity={enter.o}>
          <Layer depth={0.2}>
            <Background4Layer
              t={t}
              seed={23}
              carrier={{cx: 100, cy: -50, rx: 440, ry: 520, rot: 6, tone: 'cream'}}
              gapX={-220}
              gapHalf={230}
            />
          </Layer>
          <Layer depth={1}>
            <g transform={`translate(${bookX} ${bookArc})`} opacity={bookO}>
              <BigBook
                x={200}
                y={FLOOR - 260}
                title={['THE TRAGEDY', 'OF THE', 'COMMONS']}
                year="1968"
                author="GARRETT HARDIN"
              />
            </g>
          </Layer>
        </g>
      </Camera2D>
      <MascotInWorld
        wx={-260}
        wy={FLOOR}
        scale={1.5}
        cam={effCam(cam, t)}
        enterX={enter.x}
        enterO={enter.o}
        pose={pose}
        face={face}
        words={WORDS_K}
        frame={gFrame}
      />
      <svg width={1152} height={2048} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
        <g transform="translate(880 420)">
          <QuestionEmote x={0} y={0} k={qK} size={96} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** Beat 2 — BUKTI (23.02-35.06 dtk): api + asap; snap "Selesai katamu."
 * f113 ("!" pop); counter 1.433 hotspot masuk f154, hitung f154-254,
 * pulse f254; Tunas kaget di f264 ("Gue aja baca angkanya..."). */
const BuktiScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const tg = gFrame / FPS;
  const base = idle(tg);
  const pose = frame >= 113 && frame < 140 ? present(base, prog(frame, 113, 125, eOut)) : base;
  const face =
    frame < 113
      ? tunasEmotionTransition(frame, FPS, 'worried', 'worried', 113)
      : frame < 264
        ? tunasEmotionTransition(frame, FPS, 'worried', 'surprised', 113)
        : tunasEmotionTransition(frame, FPS, 'surprised', 'worried', 264);
  const cam = keysObj(frame, [
    [0, {x: -40, y: 32, zoom: 1.15, rot: 0}],
    [SCENES[2].len, {x: 20, y: 32, zoom: 1.15, rot: 0}],
  ]);
  const enter = useEnter(frame);
  const qK = popK(frame, 113, 8); // "!" di snap "Selesai katamu."
  const panelK = prog(frame, 154, 172, EMPHASIZED);
  const countP = Math.max(0, Math.min(1, (frame - 154) / 100));
  const countVal = Math.round(1433 * (1 - Math.pow(1 - countP, 2.2)));
  const punch =
    frame < 254
      ? 1
      : interpolate(frame, [254, 257, 262], [1, 1.08, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
  return (
    <AbsoluteFill>
      <Camera2D cam={cam} t={t} handheld={0.4} background={BG}>
        <g transform={`translate(${enter.x} 0)`} opacity={enter.o}>
          <Layer depth={0.2}>
            <Background4Layer
              t={t}
              seed={37}
              carrier={{cx: -60, cy: -60, rx: 430, ry: 540, rot: -4, tone: 'sage'}}
              gapX={120}
              gapHalf={230}
            />
          </Layer>
          <Layer depth={1}>
            <Smoke x={-380} y={FLOOR - 80} frame={frame} seed={5} />
            <Smoke x={380} y={FLOOR - 80} frame={frame} seed={6} />
            <Flame x={-380} y={FLOOR} s={1.1} frame={frame} seed={5} />
            <Flame x={-280} y={FLOOR} s={0.8} frame={frame} seed={6} />
            <Flame x={380} y={FLOOR} s={1.0} frame={frame} seed={7} />
            <Flame x={280} y={FLOOR} s={0.7} frame={frame} seed={8} />
          </Layer>
        </g>
      </Camera2D>
      <MascotInWorld
        wx={0}
        wy={FLOOR}
        scale={1.8}
        cam={effCam(cam, t)}
        enterX={enter.x}
        enterO={enter.o}
        pose={pose}
        face={face}
        words={WORDS_K}
        frame={gFrame}
      />
      <CounterPanel
        top={250}
        show={panelK}
        label="HOTSPOT MASIH NYALA"
        value={countVal.toLocaleString('id-ID')}
        unit="TITIK"
        source="1–8 NOV 2026 • WALHI"
        punch={punch}
      />
      <svg width={1152} height={2048} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
        <g transform="translate(907 205)">
          <ExclaimEmote x={0} y={0} k={qK} size={84} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** Beat 3 — OSTROM (35.06-54.20 dtk): buku "Governing the Commons" 1990;
 * banner "3 DARI 8 ATURAN OSTROM"; 3 chip prinsip (1/3 f317, 2/3 f452,
 * 3/3 f522); gear change f438: punch-in kamera 1.15 -> 1.25. */
const OstromScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const tg = gFrame / FPS;
  const base = idle(tg);
  const pose: TunasPose = {
    ...read(base, prog(frame, 8, 32, eOut)),
    pencilAngle: 135 * prog(frame, 8, 32, eOut),
  };
  const face =
    frame < 250
      ? tunasEmotionTransition(frame, FPS, 'thinking', 'curious', 250)
      : tunasEmotionTransition(frame, FPS, 'curious', 'happy', 522);
  const bookX = interpolate(frame, [6, 17], [100, 0], {
    easing: EMPHASIZED,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bookO = interpolate(frame, [6, 17], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cam = keysObj(frame, [
    [0, {x: -60, y: 32, zoom: 1.05, rot: 0}],
    [18, {x: -60, y: 32, zoom: 1.15, rot: 0}],
    [438, {x: -60, y: 32, zoom: 1.15, rot: 0}],
    [470, {x: -40, y: 32, zoom: 1.25, rot: 0}],
    [SCENES[3].len, {x: -40, y: 32, zoom: 1.25, rot: 0}],
  ]);
  const enter = useEnter(frame);
  const bannerK = prog(frame, 0, 18, EMPHASIZED);
  const chip1K = prog(frame, 310, 328, EMPHASIZED);
  const chip2K = prog(frame, 445, 463, EMPHASIZED);
  const chip3K = prog(frame, 515, 533, EMPHASIZED);
  return (
    <AbsoluteFill>
      <Camera2D cam={cam} t={t} handheld={0.4} background={BG}>
        <g transform={`translate(${enter.x} 0)`} opacity={enter.o}>
          <Layer depth={0.2}>
            <Background4Layer
              t={t}
              seed={51}
              carrier={{cx: 60, cy: 0, rx: 460, ry: 560, rot: 3, tone: 'cream'}}
              gapX={100}
              gapHalf={380}
            />
          </Layer>
          <Layer depth={1}>
            <g transform={`translate(${bookX} 0)`} opacity={bookO}>
              {/* D2 fix: buku di kanan (x=+140, w=520) seperti Hardin — di x=-140
                  judul halaman kiri tertutup badan maskot; di x=+200 halaman
                  kanan terpotong tepi frame (kamera x=-60, zoom 1.15). */}
              <BigBook
                x={140}
                y={FLOOR - 260}
                w={520}
                h={320}
                title={['GOVERNING', 'THE', 'COMMONS']}
                year="1990"
                author="ELINOR OSTROM"
              />
            </g>
          </Layer>
        </g>
      </Camera2D>
      <MascotInWorld
        wx={-300}
        wy={FLOOR}
        scale={1.7}
        cam={effCam(cam, t)}
        enterX={enter.x}
        enterO={enter.o}
        pose={pose}
        face={face}
        words={WORDS_K}
        frame={gFrame}
      />
      {/* Banner wajib: 3 DARI 8 ATURAN OSTROM */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 330,
          transform: `translateX(-50%) translateY(${(1 - bannerK) * 40}px)`,
          opacity: bannerK,
          backgroundColor: '#E8A82C',
          color: '#1F2A44',
          padding: '18px 28px',
          fontSize: 40,
          fontWeight: 900,
          letterSpacing: 2,
          whiteSpace: 'nowrap',
        }}
      >
        3 DARI 8 ATURAN OSTROM
      </div>
      <PrincipleChip top={480} show={chip1K} num="1/3" text="BATAS JELAS" />
      <PrincipleChip top={620} show={chip2K} num="2/3" text="WARGA NENTUIN" />
      <PrincipleChip top={760} show={chip3K} num="3/3" text="WARGA NGAWASIN" />
    </AbsoluteFill>
  );
};

/** Beat 4 — FOOD ESTATE (54.20-69.02 dtk): lahan terbelah (hijau vs
 * cokelat beralur) + papan "FOOD ESTATE"; counter 8.324 masuk f0, hitung
 * f10-40, pulse f40; chip 1.834 masuk f271, hitung f271-320, pulse f320;
 * Tunas kaget di f220 ("Ternyata paling parah"). */
const FoodEstateScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const tg = gFrame / FPS;
  const base = idle(tg);
  const pose = frame >= 220 && frame < 245 ? present(base, prog(frame, 220, 232, eOut)) : base;
  const face =
    frame < 220
      ? tunasEmotionTransition(frame, FPS, 'worried', 'worried', 220)
      : tunasEmotionTransition(frame, FPS, 'worried', 'surprised', 220);
  const cam = keysObj(frame, [
    [0, {x: 0, y: 32, zoom: 1.15, rot: 0}],
    [SCENES[4].len, {x: 40, y: 32, zoom: 1.15, rot: 0}],
  ]);
  const enter = useEnter(frame);
  const panelK = prog(frame, 0, 12, EMPHASIZED);
  const countP = Math.max(0, Math.min(1, (frame - 10) / 30));
  const countVal = Math.round(8324 * (1 - Math.pow(1 - countP, 2.2)));
  const punch =
    frame < 40
      ? 1
      : interpolate(frame, [40, 43, 48], [1, 1.08, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
  const chipK = prog(frame, 271, 289, EMPHASIZED);
  const count2P = Math.max(0, Math.min(1, (frame - 271) / 49));
  const count2Val = Math.round(1834 * (1 - Math.pow(1 - count2P, 2.2)));
  const punch2 =
    frame < 320
      ? 1
      : interpolate(frame, [320, 323, 328], [1, 1.08, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
  return (
    <AbsoluteFill>
      <Camera2D cam={cam} t={t} handheld={0.4} background={BG}>
        <g transform={`translate(${enter.x} 0)`} opacity={enter.o}>
          <Layer depth={0.2}>
            <Background4Layer
              t={t}
              seed={67}
              carrier={{cx: 100, cy: -50, rx: 440, ry: 520, rot: -5, tone: 'cream'}}
              gapX={-280}
              gapHalf={230}
            />
          </Layer>
          <Layer depth={1}>
            {/* D3 fix: lahan turun ke y=60 (di bawah seam background);
                papan kecil di kanan (x=300, tiang pendek) supaya tidak
                menabrak beat label + counter seperti papan besar lama. */}
            <FieldSplit x={0} y={60} />
            <g transform="translate(0 -30)">
              {/* D3b: papan di x=100 (pusat papan world 280) — di x=300 papan
                  terpotong tepi kanan (kamera zoom 1.15, world terlihat -501..501). */}
              <SignBoard x={100} y={-60} w={360} lines={['FOOD ESTATE']} sub="PAPUA SELATAN" postH={200} />
            </g>
            <Smoke x={300} y={FLOOR - 120} frame={frame} seed={9} />
            <Flame x={320} y={FLOOR - 40} s={0.9} frame={frame} seed={9} />
            <Flame x={240} y={FLOOR - 40} s={0.6} frame={frame} seed={10} />
          </Layer>
        </g>
      </Camera2D>
      <MascotInWorld
        wx={-180}
        wy={FLOOR}
        scale={1.8}
        cam={effCam(cam, t)}
        enterX={enter.x}
        enterO={enter.o}
        pose={pose}
        face={face}
        words={WORDS_K}
        frame={gFrame}
      />
      <CounterPanel
        top={250}
        show={panelK}
        label="TITIK PANAS DI PAPUA"
        value={countVal.toLocaleString('id-ID')}
        unit="TITIK"
        source="JAN–OKT 2026 • WALHI"
        punch={punch}
      />
      <div
        style={{
          position: 'absolute',
          left: 76,
          top: 640,
          transform: `translateY(${(1 - chipK) * 30}px) scale(${punch2})`,
          opacity: chipK,
          backgroundColor: 'rgba(0,0,0,0.55)',
          padding: '16px 22px',
        }}
      >
        <span style={{fontSize: 52, fontWeight: 900, color: '#FFFF00', fontVariantNumeric: 'tabular-nums'}}>
          {count2Val.toLocaleString('id-ID')}
        </span>
        <span style={{fontSize: 34, fontWeight: 800, color: 'white'}}> TITIK DI FOOD ESTATE</span>
      </div>
    </AbsoluteFill>
  );
};

/** Beat 5 — MPA (69.02-78.14 dtk): papan "LAHAN PROYEK NEGARA" + ember
 * merah kecil di kaki Tunas + api kecil yang mengecil di f105
 * ("Mereka padamin api kecil"); Tunas worried di f209. */
const MpaScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const tg = gFrame / FPS;
  const base = idle(tg);
  const pose = frame >= 105 ? present(base, prog(frame, 105, 129, eOut)) : base;
  const face =
    frame < 209
      ? tunasEmotionTransition(frame, FPS, 'thinking', 'thinking', 209)
      : tunasEmotionTransition(frame, FPS, 'thinking', 'worried', 209);
  const cam = keysObj(frame, [
    [0, {x: 0, y: 32, zoom: 1.1, rot: 0}],
    [SCENES[5].len, {x: 20, y: 32, zoom: 1.1, rot: 0}],
  ]);
  const enter = useEnter(frame);
  const flameK = 1 - prog(frame, 105, 135, eOut); // api kecil padam
  return (
    <AbsoluteFill>
      <Camera2D cam={cam} t={t} handheld={0.4} background={BG}>
        <g transform={`translate(${enter.x} 0)`} opacity={enter.o}>
          <Layer depth={0.2}>
            <Background4Layer
              t={t}
              seed={83}
              carrier={{cx: 0, cy: -80, rx: 430, ry: 540, rot: 5, tone: 'sage'}}
              gapX={-200}
              gapHalf={230}
            />
          </Layer>
          <Layer depth={1}>
            {/* D4 fix: papan kecil rendah di kanan (x=300, y=100, tiang sampai
                lantai) — papan besar lama menabrak beat label; ember pindah
                ke kanan (x=240) karena di kiri tertutup buku maskot; api di
                x=420 supaya tidak menabrak tiang papan. */}
            {/* D4b: papan di x=110 (pusat papan world 300) — di x=300 papan
                terpotong tepi kanan (kamera x=20, zoom 1.1). */}
            <SignBoard x={110} y={100} w={380} lines={['LAHAN PROYEK', 'NEGARA']} postH={350} />
            <Bucket x={240} y={FLOOR} s={1.0} />
            <g opacity={flameK}>
              <Flame x={420} y={FLOOR} s={0.55 * flameK + 0.05} frame={frame} seed={11} />
            </g>
            <Smoke x={420} y={FLOOR - 40} frame={frame} seed={12} />
          </Layer>
        </g>
      </Camera2D>
      <MascotInWorld
        wx={-180}
        wy={FLOOR}
        scale={1.9}
        cam={effCam(cam, t)}
        enterX={enter.x}
        enterO={enter.o}
        pose={pose}
        face={face}
        words={WORDS_K}
        frame={gFrame}
      />
    </AbsoluteFill>
  );
};

/** PAYOFF (78.14-85.58 dtk): quote panel Screenshot Line (parafrasa WALHI),
 * fade-in f10-30, baris stagger; Tunas worried, bob pelan; panel HOLD ke PENUTUP. */
const PayoffScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const tg = gFrame / FPS;
  const pose = idle(tg);
  const face = tunasEmotionTransition(frame, FPS, 'worried', 'worried', 0);
  const cam = keysObj(frame, [
    [0, {x: 60, y: 32, zoom: 1.15, rot: 0}],
    [SCENES[6].len, {x: 60, y: 32, zoom: 1.05, rot: 0}],
  ]);
  const enter = useEnter(frame);
  const panelO = interpolate(frame, [10, 22], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const line0 = prog(frame, 12, 24, eOut);
  const line1 = prog(frame, 18, 30, eOut);
  const line2 = prog(frame, 24, 36, eOut);
  const srcO = interpolate(frame, [40, 50], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill>
      <Camera2D cam={cam} t={t} handheld={0.4} background={BG}>
        <g transform={`translate(${enter.x} 0)`} opacity={enter.o}>
          <Layer depth={0.2}>
            <Background4Layer
              t={t}
              seed={97}
              carrier={{cx: 150, cy: -100, rx: 440, ry: 540, rot: 8, tone: 'cream'}}
              gapX={360}
              gapHalf={230}
            />
          </Layer>
          <Layer depth={1}>
            <Smoke x={-320} y={FLOOR - 80} frame={frame} seed={13} />
            <Flame x={-340} y={FLOOR} s={0.7} frame={frame} seed={13} />
          </Layer>
        </g>
      </Camera2D>
      <MascotInWorld
        wx={240}
        wy={FLOOR}
        scale={1.9}
        cam={effCam(cam, t)}
        enterX={enter.x}
        enterO={enter.o}
        pose={pose}
        face={face}
        words={WORDS_K}
        frame={gFrame}
      />
      <QuotePanelKarhutla panelO={panelO} line0={line0} line1={line1} line2={line2} srcO={srcO} />
    </AbsoluteFill>
  );
};

/** Quote panel karhutla — Screenshot Line, hold dari PAYOFF ke PENUTUP. */
const QuotePanelKarhutla: React.FC<{
  panelO: number;
  line0: number;
  line1: number;
  line2: number;
  srcO: number;
}> = ({panelO, line0, line1, line2, srcO}) => (
  <div
    style={{
      position: 'absolute',
      left: 60,
      width: 460,
      top: 230,
      backgroundColor: '#1F2A44',
      borderLeft: '12px solid #E8A82C',
      padding: '30px 32px',
      opacity: panelO,
    }}
  >
    <div
      style={{
        opacity: line0,
        transform: `translateY(${(1 - line0) * 30}px)`,
        fontSize: 38,
        fontWeight: 900,
        color: 'white',
        lineHeight: 1.15,
      }}
    >
      ASAPNYA BERKURANG,
    </div>
    <div
      style={{
        opacity: line1,
        transform: `translateY(${(1 - line1) * 30}px)`,
        fontSize: 38,
        fontWeight: 900,
        color: 'white',
        lineHeight: 1.15,
      }}
    >
      TAPI PENDERITAAN WARGA
    </div>
    <div
      style={{
        opacity: line2,
        transform: `translateY(${(1 - line2) * 30}px)`,
        fontSize: 38,
        fontWeight: 900,
        color: '#FFFF00',
        lineHeight: 1.15,
      }}
    >
      MASIH JALAN TERUS.
    </div>
    <div style={{opacity: srcO, marginTop: 14, fontSize: 22, color: '#8A8A8A', letterSpacing: 4}}>
      — WALHI, NOV 2026
    </div>
  </div>
);

/** PENUTUP (85.58-99.33 dtk): micro-shift — buku OSTROM menutup di f100
 * ("Apinya bisa dicegah"); quote panel HOLD; CTA biner masuk f284;
 * "?" pop f10; end-card hold 1,5 dtk (f368-413 tanpa animasi baru). */
const ClosingScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const tg = gFrame / FPS;
  const pose = frame >= 284 ? celebrate(tg) : present(idle(tg), prog(frame, 8, 32, eOut));
  const cam = keysObj(frame, [
    [0, {x: 0, y: 32, zoom: 1.05, rot: 0}],
    [SCENES[7].len, {x: 0, y: 32, zoom: 1.0, rot: 0}],
  ]);
  const enter = useEnter(frame);
  const qK = popK(frame, 10, 8);
  // Buku: terbuka (BigBook) -> tertutup (ClosedBook) di f100-118.
  const openO = interpolate(frame, [100, 112], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const closedK = prog(frame, 100, 118, eOut);
  const ctaK = prog(frame, 284, 302, EMPHASIZED);
  return (
    <AbsoluteFill>
      <Camera2D cam={cam} t={t} handheld={0.4} background={BG}>
        <g transform={`translate(${enter.x} 0)`} opacity={enter.o}>
          <Layer depth={0.2}>
            <Background4Layer
              t={t}
              seed={97}
              carrier={{cx: 150, cy: -100, rx: 440, ry: 540, rot: 8, tone: 'cream'}}
              gapX={360}
              gapHalf={230}
            />
          </Layer>
          <Layer depth={1}>
            {/* D6 fix: buku di kanan (x=+200) — di x=-140 judul tertutup
                badan maskot; maskot geser ke -220 + kamera x=0 supaya daun
                kiri tidak terpotong tepi frame. */}
            <g opacity={openO}>
              <BigBook x={200} y={FLOOR - 260} title={['GOVERNING', 'THE', 'COMMONS']} year="1990" author="ELINOR OSTROM" />
            </g>
            <g opacity={closedK} transform={`scale(${0.85 + 0.15 * closedK})`}>
              <ClosedBook x={200} y={FLOOR - 260} title={['GOVERNING THE', 'COMMONS']} year="1990" />
            </g>
          </Layer>
        </g>
      </Camera2D>
      <MascotInWorld
        wx={-220}
        wy={FLOOR}
        scale={1.7}
        cam={effCam(cam, t)}
        enterX={enter.x}
        enterO={enter.o}
        pose={pose}
        expression="proud"
        words={WORDS_K}
        frame={gFrame}
      />
      <QuotePanelKarhutla panelO={1} line0={1} line1={1} line2={1} srcO={1} />
      {/* CTA biner end-card — D6 fix: pindah ke kanan (left 620) supaya tidak
          menabrak kepala/daun maskot yang di kiri. */}
      <div
        style={{
          position: 'absolute',
          left: 620,
          top: 700,
          width: 460,
          transform: `translateY(${(1 - ctaK) * 30}px)`,
          opacity: ctaK,
          backgroundColor: '#E8A82C',
          padding: '22px 24px',
        }}
      >
        <div style={{fontSize: 36, fontWeight: 900, color: '#1F2A44', lineHeight: 1.2}}>KOMEN 1 = SERIUS</div>
        <div style={{fontSize: 36, fontWeight: 900, color: '#1F2A44', lineHeight: 1.2}}>KOMEN 2 = NGGAK</div>
      </div>
      <svg width={1152} height={2048} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
        <g transform="translate(880 420)">
          <QuestionEmote x={0} y={0} k={qK} size={96} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

const SCENE_COMPONENTS = [
  HookScene,
  HardinScene,
  BuktiScene,
  OstromScene,
  FoodEstateScene,
  MpaScene,
  PayoffScene,
  ClosingScene,
];

const DISPLAY_LABEL: Record<string, string> = {
  HOOK: 'KARHUTLA × OSTROM',
  PAYOFF: 'JAWABANNYA',
  PENUTUP: 'GILIRAN LO',
};

const OUTLINE =
  '-3px 0 0 #000, 3px 0 0 #000, 0 -3px 0 #000, 0 3px 0 #000, -3px -3px 0 #000, 3px 3px 0 #000, -3px 3px 0 #000, 3px -3px 0 #000';
const FONT_STACK = '"DejaVu Sans", "Liberation Sans", Arial, sans-serif';

export const MaskotKarhutla: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const t = frame / fps;

  const current =
    CAPTIONS.find((c) => t >= c.start && t < c.end) ?? CAPTIONS[CAPTIONS.length - 1];
  const beat = BEATS.find((b) => t >= b.start && t < b.end) ?? BEATS[BEATS.length - 1];
  const beatStartFrame = F(beat.start);
  const labelK = prog(frame - beatStartFrame, 0, 13, EMPHASIZED);

  // Caption pop: normal units slide up + settle; keyword units slam 4f sebelum kata pertama unit.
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
    const impact = keywordImpactFrame(current.start);
    if (frame >= impact - 7) {
      capScale = interpolate(frame, [impact - 7, impact, impact + 10], [1.5, 0.96, 1], {
        easing: EXPO_OUT,
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    }
  }

  const progressWidth = (frame / durationInFrames) * 1152;

  return (
    <AbsoluteFill style={{backgroundColor: BG, fontFamily: FONT_STACK, overflow: 'hidden'}}>
      <Audio src={staticFile('kh-voiceover-f33.mp3')} />

      {SCENES.map((s, i) => {
        const Comp = SCENE_COMPONENTS[i];
        return (
          <Sequence key={s.label} from={s.from} durationInFrames={s.len}>
            <Comp startFrame={s.from} />
          </Sequence>
        );
      })}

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

      {/* Beat label, never spoken enumeration. */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 140,
          transform: `translateX(-50%) translateY(${(1 - labelK) * 40}px)`,
          opacity: labelK,
          display: 'flex',
          alignItems: 'center',
          gap: 18,
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(0,0,0,0.55)',
            padding: 16,
            color: '#FFFF00',
            fontSize: 42,
            fontWeight: 700,
            lineHeight: 1.2,
            whiteSpace: 'nowrap',
          }}
        >
          {DISPLAY_LABEL[beat.label] ?? beat.label}
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 1560,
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

export const KARHUTLA_TOTAL = TOTAL;
export const KARHUTLA_FRAMES = Math.round(TOTAL * 30);
