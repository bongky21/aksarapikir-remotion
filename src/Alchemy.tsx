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
import {QuestionEmote, popK} from './stickman/environment/Emotes';
import {eInOut, eOut, keysObj, lerp, noise, prog} from './stickman/motion/ease';
import {C, FONT, FPS} from './stickman/styles/palette';
import {V3} from './stickman/styles/paletteV3';
import {MascotTunas} from './mascot/MascotTunas';
import type {TunasExprName, TunasFaceVals, Word} from './mascot/expressions';
import {tunasEmotionTransition} from './mascot/expressions';
import type {TunasPose} from './mascot/poses';
import {celebrate, idle, present, read} from './mascot/poses';
import {BEATS, CAPTIONS, KEYWORD_IMPACTS, REVEAL_18_FRAME, TOTAL} from './data-alchemy';
import {WORDS_A} from './data-alchemy-words';

/*
 * Alchemy — Rory Sutherland (Red Bull / persepsi), FB Pro.
 * Naskah final 165 kata / 24 kalimat (Tahap 1+2, D1-D7 koordinator).
 * VO f33 71,704 dtk (2151f) + hold end-card 45f = 2196f / 73,2 dtk.
 * 7 beat: HOOK, 1. ALCHEMY, 2. RED BULL, 3. PSYCHO-LOGIC, 4. COUNTDOWN,
 * PAYOFF, PENUTUP. Karakter gerak = Maskot Tunas (rig src/mascot/).
 * Visual murni kode (rig SVG + bentuk flat) — tanpa gambar AI.
 *
 * Keputusan yang dijaga di staging:
 *   - D1: baris layar Beat 1 "EDISI DI INDONESIA: BAHASA INGGRIS" —
 *     TANPA "(PERIPLUS)" (ledger f-0008).
 *   - D6: F0 VO 248,7 Hz LOLOS — tidak ada perubahan VO.
 *   - D7: durasi 73,2 dtk diterima; durationInFrames dihitung dari durasi
 *     VO aktual (ffprobe 71,704 dtk) + 45f hold = 2196f.
 *   - Tahun HANYA di layar: MEI 2019 (Beat 1 + end card).
 *   - Penomoran di layar: counter 1/2 (Beat 2 + Beat 3), 2/2 (Beat 4).
 *   - R1 keyword slam (3 kata/video): "manjur" f970, "poten" f1024,
 *     "berkhasiat" f1080 — masing-masing 4f SEBELUM kata diucapkan.
 *   - R7.12 reveal kal. 18: pop "7 MENIT JELAS" mulai f1445 (4f sebelum
 *     kata "tujuh") + ding di f1449 (onset kata, 48,30 dtk) + ring amber
 *     papan countdown di jendela yang sama.
 *   - R11 beat of stillness: 15f awal PAYOFF nyaris diam sebelum panel.
 *   - Micro-shift: buku Alchemy MENUTUP di PAYOFF (terbuka -> tertutup).
 *   - Caption di pita 65% layar (top 1330); stage maskot di world y=190
 *     supaya buku maskot tidak menabrak pita caption.
 *   - Motion blur R7.22: SKIP — @remotion/motion-blur tidak terpasang.
 *   - useShot R7.19: tidak dipakai — pola karhutla dipakai apa adanya.
 */

const BG = V3.navy;
const SCALE = 1.5;
/** Stage line (world y) — alas buku maskot + semua prop di video ini. */
const STAGE = 190;
const EMPHASIZED = Easing.bezier(0.05, 0.7, 0.1, 1);
const EXPO_OUT = Easing.out(Easing.exp);

const F = (s: number) => Math.round(s * 30);
const SCENES = BEATS.map((b) => ({label: b.label, from: F(b.start), len: F(b.end) - F(b.start)}));

/** R8: satu gaya transisi untuk seluruh video — 18f slide-in dari kanan + fade. */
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

/* ------------------------------------------------------------------ */
/* Props Alchemy (SVG inline, digambar dengan kode — bukan gambar)     */
/* ------------------------------------------------------------------ */

/** Kaleng kecil generik (minuman energi): badan silver, pita navy, label amber. x,y = alas kaleng (world). */
const SmallCan: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={34} ry={8} fill={C.ink} opacity={0.25} />
    <rect x={-32} y={-150} width={64} height={150} rx={10} fill={V3.glass} stroke={C.ink} strokeWidth={3} />
    <rect x={-32} y={-104} width={64} height={52} fill={V3.navy} stroke={C.ink} strokeWidth={3} />
    <text x={0} y={-68} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={16} fill={V3.amber}>
      ENERGI
    </text>
    <ellipse cx={0} cy={-150} rx={32} ry={8} fill="#B9C6C2" stroke={C.ink} strokeWidth={3} />
    <ellipse cx={0} cy={-150} rx={12} ry={4} fill="#8A9792" stroke={C.ink} strokeWidth={2} />
    <rect x={-24} y={-146} width={8} height={140} rx={4} fill="white" opacity={0.35} />
  </g>
);

/** Botol besar generik (soda): kaca sage, label cream "SODA GEDE", tutup amber. x,y = alas botol (world). */
const BigBottle: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={52} ry={10} fill={C.ink} opacity={0.25} />
    <path
      d="M -48 0 L -48 -150 Q -48 -196 -28 -214 L -20 -252 L 20 -252 L 28 -214 Q 48 -196 48 -150 L 48 0 Q 0 14 -48 0 Z"
      fill={V3.sage}
      stroke={C.ink}
      strokeWidth={3}
      strokeLinejoin="round"
    />
    <rect x={-20} y={-272} width={40} height={22} rx={5} fill={V3.amber} stroke={C.ink} strokeWidth={3} />
    <rect x={-48} y={-140} width={96} height={84} fill={V3.cream} stroke={C.ink} strokeWidth={3} />
    <text x={0} y={-106} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={26} fill={C.ink}>
      SODA
    </text>
    <text x={0} y={-74} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={26} fill={C.ink}>
      GEDE
    </text>
    <rect x={-36} y={-146} width={10} height={140} rx={5} fill="white" opacity={0.3} />
  </g>
);

/** Buku terbuka tanpa meja (bayangan elips saja — supaya pita caption bersih).
 * x,y = tengah buku (world). */
const OpenBook: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  title: string[];
  year: string;
  author: string;
}> = ({x, y, w = 460, h = 280, title, year, author}) => (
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
    <path
      d={`M 14 ${-h / 2 + 26} Q ${w / 4} ${-h / 2 + 8} ${w / 2 - 14} ${-h / 2 + 26} L ${w / 2 - 14} ${h / 2 - 26} Q ${w / 4} ${h / 2 - 8} 14 ${h / 2 - 26} Z`}
      fill={V3.cream}
      stroke={C.ink}
      strokeWidth={2.5}
    />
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
    <text x={w / 4} y={-h / 2 + 96} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={56} fill={C.ink}>
      {year}
    </text>
    <text x={w / 4} y={-h / 2 + 142} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={16} fill={C.ink}>
      {author}
    </text>
  </g>
);

/** Buku tertutup (micro-shift PAYOFF): sampul amber + judul 2 baris. */
const ClosedBook: React.FC<{x: number; y: number; w?: number; h?: number; title: string[]; year: string}> = ({
  x,
  y,
  w = 400,
  h = 280,
  title,
  year,
}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={h / 2 + 26} rx={w / 2 + 30} ry={16} fill={C.ink} opacity={0.25} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill={V3.amber} stroke={C.ink} strokeWidth={3} />
    <rect x={-w / 2 + 18} y={-h / 2 + 18} width={w - 36} height={h - 36} rx={6} fill="none" stroke={C.ink} strokeWidth={2} />
    {title.map((line, i) => (
      <text key={i} x={0} y={-52 + i * 40} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={C.ink}>
        {line}
      </text>
    ))}
    <text x={0} y={56} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={56} fill={C.ink}>
      {year}
    </text>
    <text x={0} y={104} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={21} fill={C.ink}>
      RORY SUTHERLAND
    </text>
  </g>
);

/** Papan countdown stasiun: papan gelap, digit amber, label STASIUN.
 * x,y = tengah papan (world). highlight = ring amber (nyala di reveal f1449). */
const CountdownBoard: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  seconds: number;
  highlight: number;
}> = ({x, y, w = 440, h = 280, seconds, highlight}) => {
  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-w / 2 - 8} y={-h / 2 - 8} width={w + 16} height={h + 16} rx={12} fill="none" stroke={V3.amber} strokeWidth={6} opacity={highlight} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill="#101B2E" stroke={C.ink} strokeWidth={4} />
      <rect x={-w / 2 + 16} y={-h / 2 + 16} width={w - 32} height={44} rx={6} fill={V3.navy} stroke={C.ink} strokeWidth={2} />
      <text x={0} y={-h / 2 + 48} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill={V3.cream} letterSpacing={6}>
        STASIUN
      </text>
      <text
        x={0}
        y={40}
        textAnchor="middle"
        fontFamily={FONT}
        fontWeight={900}
        fontSize={120}
        fill={V3.amber}
        style={{fontVariantNumeric: 'tabular-nums'}}
      >
        {mm}:{ss}
      </text>
      <text x={0} y={96} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={24} fill={V3.cream} letterSpacing={3}>
        KERETA BERIKUTNYA
      </text>
      <circle cx={-w / 2 + 34} cy={h / 2 - 30} r={8} fill={V3.sage} />
      <circle cx={w / 2 - 34} cy={h / 2 - 30} r={8} fill={V3.sage} />
    </g>
  );
};

/** Chip baris layar (HTML overlay): label kecil + teks besar. */
const ScreenLine: React.FC<{
  top: number;
  left?: number;
  width?: number;
  show: number;
  text: string;
  sub?: string;
  fontSize?: number;
  bg?: string;
  fg?: string;
  align?: 'left' | 'center';
}> = ({top, left = 96, width = 960, show, text, sub, fontSize = 40, bg = 'rgba(0,0,0,0.55)', fg = 'white', align = 'center'}) => (
  <div
    style={{
      position: 'absolute',
      left,
      top,
      width,
      transform: `translateY(${(1 - show) * 40}px)`,
      opacity: show,
      backgroundColor: bg,
      padding: '16px 22px',
      textAlign: align,
    }}
  >
    <div style={{fontSize, fontWeight: 900, color: fg, lineHeight: 1.15, letterSpacing: 1}}>{text}</div>
    {sub ? (
      <div style={{marginTop: 8, fontSize: 26, fontWeight: 700, color: V3.amber, letterSpacing: 2, lineHeight: 1.2}}>{sub}</div>
    ) : null}
  </div>
);

/** Chip counter 1/2 / 2/2 (HTML overlay, kanan atas). */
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
/* Scenes                                                              */
/* ------------------------------------------------------------------ */

/** HOOK (0-7,9 dtk): title hook + text hook + kaleng kecil; Tunas angkat
 * kaleng (present) tepat di kata "mahal" (f26), geleng ke re-hook f150. */
const HookScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const tg = gFrame / FPS;
  const base = idle(tg);
  const pose = present(base, prog(frame, 26, 40, eInOut));
  const face =
    frame < 150
      ? tunasEmotionTransition(frame, FPS, 'surprised', 'surprised', 150)
      : tunasEmotionTransition(frame, FPS, 'surprised', 'curious', 150);
  const cam = keysObj(frame, [
    [0, {x: -40, y: 32, zoom: 1.05, rot: 0}],
    [SCENES[0].len, {x: 0, y: 32, zoom: 1.12, rot: 0}],
  ]);
  const enter = useEnter(frame);
  const titleK = prog(frame, 8, 22, EMPHASIZED);
  const hookK = prog(frame, 30, 44, EMPHASIZED);
  const canK = prog(frame, 20, 34, EMPHASIZED);
  const priceK = prog(frame, 40, 54, EMPHASIZED);
  return (
    <AbsoluteFill>
      <Camera2D cam={cam} t={t} handheld={0.4} background={BG}>
        <g transform={`translate(${enter.x} 0)`} opacity={enter.o}>
          <Layer depth={0.2}>
            <Background4Layer
              t={t}
              seed={11}
              carrier={{cx: -100, cy: -100, rx: 420, ry: 540, rot: -8, tone: 'cream'}}
              gapX={200}
              gapHalf={230}
            />
          </Layer>
          <Layer depth={1}>
            <g opacity={canK} transform={`translate(0 ${(1 - canK) * 60})`}>
              {/* x=390: tepi kanan kaleng ~1049px layar, di dalam SafeZone (≤1056);
                  di x=450 tepi kanan ~1116px — keluar SafeZone. */}
              <SmallCan x={390} y={-60} s={1.0} />
            </g>
          </Layer>
        </g>
      </Camera2D>
      <MascotInWorld
        wx={200}
        wy={STAGE}
        scale={SCALE}
        cam={effCam(cam, t)}
        enterX={enter.x}
        enterO={enter.o}
        pose={pose}
        face={face}
        words={WORDS_A}
        frame={gFrame}
      />
      {/* Title hook — R2 rise-from-mask */}
      <div
        style={{
          position: 'absolute',
          left: 96,
          top: 270,
          width: 720,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            transform: `translateY(${(1 - titleK) * 130}%)`,
            fontSize: 62,
            fontWeight: 900,
            color: 'white',
            lineHeight: 1.12,
            textShadow:
              '-3px 0 0 #000, 3px 0 0 #000, 0 -3px 0 #000, 0 3px 0 #000, -3px -3px 0 #000, 3px 3px 0 #000, -3px 3px 0 #000, 3px -3px 0 #000',
          }}
        >
          MAHAL TAPI
          <br />
          LAKU KERAS
        </div>
      </div>
      {/* Text hook (bertentangan dengan verbal hook) */}
      <div
        style={{
          position: 'absolute',
          left: 96,
          top: 470,
          transform: `translateY(${(1 - hookK) * 30}px)`,
          opacity: hookK,
          backgroundColor: V3.amber,
          padding: '14px 20px',
        }}
      >
        <div style={{fontSize: 34, fontWeight: 900, color: V3.navy, lineHeight: 1.1}}>LOGIKA BILANG</div>
        <div style={{fontSize: 34, fontWeight: 900, color: V3.navy, lineHeight: 1.1}}>JANGAN BELI</div>
      </div>
      {/* Chip harga yang ditunjuk Tunas */}
      <div
        style={{
          position: 'absolute',
          left: 830,
          top: 430,
          transform: `translateY(${(1 - priceK) * 30}px) rotate(-4deg)`,
          opacity: priceK,
          backgroundColor: '#C0392B',
          border: '3px solid white',
          padding: '10px 18px',
          fontSize: 40,
          fontWeight: 900,
          color: 'white',
        }}
      >
        MAHAL!
      </div>
    </AbsoluteFill>
  );
};

/** BEAT 1 — PRIMER (7,9-13,5 dtk): buku Alchemy terbuka + 4 baris layar.
 * D1: baris ke-4 TANPA "(PERIPLUS)". */
const PrimerScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const tg = gFrame / FPS;
  const pose = read(idle(tg), prog(frame, 14, 38, eOut));
  const face = tunasEmotionTransition(frame, FPS, 'thinking', 'curious', 120);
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
    [SCENES[1].len, {x: 20, y: 32, zoom: 1.1, rot: 0}],
  ]);
  const enter = useEnter(frame);
  const l1 = prog(frame, 10, 24, EMPHASIZED);
  const l2 = prog(frame, 22, 36, EMPHASIZED);
  const l3 = prog(frame, 34, 48, EMPHASIZED);
  const l4 = prog(frame, 46, 60, EMPHASIZED);
  return (
    <AbsoluteFill>
      <Camera2D cam={cam} t={t} handheld={0.4} background={BG}>
        <g transform={`translate(${enter.x} 0)`} opacity={enter.o}>
          <Layer depth={0.2}>
            <Background4Layer
              t={t}
              seed={23}
              carrier={{cx: 100, cy: -50, rx: 440, ry: 520, rot: 6, tone: 'cream'}}
              gapX={-300}
              gapHalf={230}
            />
          </Layer>
          <Layer depth={1}>
            <g transform={`translate(${bookX} ${bookArc})`} opacity={bookO}>
              <OpenBook x={210} y={90} w={460} h={280} title={['ALCHEMY']} year="2019" author="RORY SUTHERLAND" />
            </g>
          </Layer>
        </g>
      </Camera2D>
      <MascotInWorld
        wx={-300}
        wy={STAGE}
        scale={SCALE}
        cam={effCam(cam, t)}
        enterX={enter.x}
        enterO={enter.o}
        pose={pose}
        face={face}
        words={WORDS_A}
        frame={gFrame}
      />
      <ScreenLine top={230} show={l1} text="ALCHEMY • RORY SUTHERLAND • MEI 2019" fontSize={38} />
      <ScreenLine top={325} show={l2} text="OGILVY • BOS IKLAN" fontSize={36} bg="rgba(0,0,0,0.55)" fg={V3.amber} />
      <ScreenLine top={420} show={l3} text="GOODREADS 4,20 • SEKITAR 10 RIBU RATING • DIAKSES 29 NOV 2026" fontSize={30} />
      <ScreenLine top={530} show={l4} text="EDISI DI INDONESIA: BAHASA INGGRIS" fontSize={32} fg={V3.amber} />
    </AbsoluteFill>
  );
};

/** BEAT 2 — FRIKSI (13,5-26,53 dtk): botol besar kiri vs kaleng kecil
 * kanan; Tunas di tengah menunjuk kanan (present). Counter 1/2. */
const FriksiScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const tg = gFrame / FPS;
  const base = idle(tg);
  const pose = present(base, prog(frame, 30, 48, eOut));
  const face =
    frame < 264
      ? tunasEmotionTransition(frame, FPS, 'thinking', 'thinking', 264)
      : tunasEmotionTransition(frame, FPS, 'thinking', 'surprised', 264);
  const cam = keysObj(frame, [
    [0, {x: 0, y: 32, zoom: 1.08, rot: 0}],
    [SCENES[2].len, {x: 10, y: 32, zoom: 1.12, rot: 0}],
  ]);
  const enter = useEnter(frame);
  const panelK = prog(frame, 10, 26, EMPHASIZED);
  const panel2K = prog(frame, 60, 76, EMPHASIZED);
  const counterK = prog(frame, 10, 24, EMPHASIZED);
  const bottleK = prog(frame, 6, 20, EMPHASIZED);
  const canK = prog(frame, 60, 74, EMPHASIZED);
  return (
    <AbsoluteFill>
      <Camera2D cam={cam} t={t} handheld={0.4} background={BG}>
        <g transform={`translate(${enter.x} 0)`} opacity={enter.o}>
          <Layer depth={0.2}>
            <Background4Layer
              t={t}
              seed={37}
              carrier={{cx: -60, cy: -60, rx: 430, ry: 540, rot: -4, tone: 'sage'}}
              gapX={0}
              gapHalf={230}
            />
          </Layer>
          <Layer depth={1}>
            <g opacity={bottleK} transform={`translate(0 ${(1 - bottleK) * 60})`}>
              <BigBottle x={-330} y={STAGE} s={1.0} />
            </g>
            <g opacity={canK} transform={`translate(0 ${(1 - canK) * 60})`}>
              <SmallCan x={330} y={STAGE} s={1.15} />
            </g>
          </Layer>
        </g>
      </Camera2D>
      <MascotInWorld
        wx={0}
        wy={STAGE}
        scale={SCALE}
        cam={effCam(cam, t)}
        enterX={enter.x}
        enterO={enter.o}
        pose={pose}
        face={face}
        words={WORDS_A}
        frame={gFrame}
      />
      <ScreenLine
        top={250}
        left={96}
        width={420}
        show={panelK}
        text="LOGIKA:"
        sub="ENAK + MURAH + GEDE"
        fontSize={36}
        bg="#1F2A44"
        fg={V3.cream}
        align="left"
      />
      <ScreenLine
        top={250}
        left={636}
        width={420}
        show={panel2K}
        text="RED BULL:"
        sub="MAHAL + KECIL + NGGAK ENAK"
        fontSize={36}
        bg="#C0392B"
        fg="white"
        align="left"
      />
      <div
        style={{
          position: 'absolute',
          left: 536,
          top: 410,
          width: 80,
          height: 80,
          borderRadius: '50%',
          backgroundColor: V3.amber,
          border: '3px solid #111213',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 34,
          fontWeight: 900,
          color: V3.navy,
          opacity: panel2K,
          transform: `scale(${0.7 + 0.3 * panel2K})`,
        }}
      >
        VS
      </div>
      <CounterChip show={counterK} num="1/2" />
    </AbsoluteFill>
  );
};

/** BEAT 3 — SHIFT, WOW #1 (26,53-43,47 dtk): headline + PSYCHO-LOGIC +
 * 3 baris sinyal yang muncul seiring kata diucapkan. Counter 1/2.
 * Keyword slam di caption: manjur f970, poten f1024, berkhasiat f1080. */
const ShiftScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const tg = gFrame / FPS;
  const base = idle(tg);
  const pose = present(base, prog(frame, 20, 38, eOut));
  const face = tunasEmotionTransition(frame, FPS, 'thinking', 'curious', 358);
  const cam = keysObj(frame, [
    [0, {x: 0, y: 32, zoom: 1.08, rot: 0}],
    [300, {x: 0, y: 32, zoom: 1.08, rot: 0}],
    [330, {x: 20, y: 32, zoom: 1.16, rot: 0}],
    [SCENES[3].len, {x: 20, y: 32, zoom: 1.16, rot: 0}],
  ]);
  const enter = useEnter(frame);
  const headK = prog(frame, 8, 22, EMPHASIZED);
  const bannerK = prog(frame, 20, 34, EMPHASIZED);
  const counterK = prog(frame, 10, 24, EMPHASIZED);
  const row1K = prog(frame, 150, 164, EMPHASIZED);
  const row2K = prog(frame, 195, 209, EMPHASIZED);
  const row3K = prog(frame, 250, 264, EMPHASIZED);
  return (
    <AbsoluteFill>
      <Camera2D cam={cam} t={t} handheld={0.4} background={BG}>
        <g transform={`translate(${enter.x} 0)`} opacity={enter.o}>
          <Layer depth={0.2}>
            <Background4Layer
              t={t}
              seed={51}
              carrier={{cx: 60, cy: 0, rx: 460, ry: 560, rot: 3, tone: 'cream'}}
              gapX={230}
              gapHalf={230}
            />
          </Layer>
        </g>
      </Camera2D>
      <MascotInWorld
        wx={230}
        wy={STAGE}
        scale={SCALE}
        cam={effCam(cam, t)}
        enterX={enter.x}
        enterO={enter.o}
        pose={pose}
        face={face}
        words={WORDS_A}
        frame={gFrame}
      />
      <ScreenLine top={250} show={headK} text="HARGA = SINYAL KHASIAT" fontSize={52} fg={V3.amber} />
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 370,
          transform: `translateX(-50%) translateY(${(1 - bannerK) * 30}px)`,
          opacity: bannerK,
          backgroundColor: V3.amber,
          color: V3.navy,
          padding: '14px 28px',
          fontSize: 44,
          fontWeight: 900,
          letterSpacing: 2,
          whiteSpace: 'nowrap',
        }}
      >
        PSYCHO-LOGIC
      </div>
      <ScreenLine top={480} left={96} width={440} show={row1K} text="MAHAL → MANJUR" fontSize={30} align="left" />
      <ScreenLine top={600} left={96} width={440} show={row2K} text="KECIL → POTEN" fontSize={30} align="left" />
      <ScreenLine top={720} left={96} width={440} show={row3K} text="ANEH → BERKHASIAT" fontSize={30} align="left" />
      <CounterChip show={counterK} num="1/2" />
    </AbsoluteFill>
  );
};

/** BEAT 4 — COUNTDOWN, WOW #2 (43,47-60,75 dtk): papan countdown di
 * samping Tunas; reveal R7.12 di f1449 global (lokal f145, kata "tujuh"):
 * pop "7 MENIT JELAS" + ring amber papan. Counter 2/2. */
const CountdownScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const tg = gFrame / FPS;
  const base = idle(tg);
  const pose = present(base, prog(frame, 20, 38, eOut));
  const face =
    frame < 400
      ? tunasEmotionTransition(frame, FPS, 'curious', 'curious', 400)
      : tunasEmotionTransition(frame, FPS, 'curious', 'happy', 400);
  const cam = keysObj(frame, [
    [0, {x: -20, y: 32, zoom: 1.08, rot: 0}],
    [SCENES[4].len, {x: 0, y: 32, zoom: 1.12, rot: 0}],
  ]);
  const enter = useEnter(frame);
  const boardK = prog(frame, 6, 20, EMPHASIZED);
  const counterK = prog(frame, 10, 24, EMPHASIZED);
  const localReveal = REVEAL_18_FRAME - startFrame; // 145
  // Pop mulai 4f SEBELUM kata "tujuh" (f1445 global) supaya headline sudah
  // terbaca saat kata diucapkan; ding di f1449 (onset kata).
  const revealStart = localReveal - 4;
  const revealK = prog(frame, revealStart, revealStart + 7, EMPHASIZED);
  const revealScale = interpolate(frame, [revealStart, revealStart + 7, revealStart + 17], [1.5, 0.96, 1], {
    easing: EXPO_OUT,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // Papan diam di 07:00 sampai reveal, baru berdetak turun 1 dtk/30f —
  // supaya angka papan cocok dengan headline "7 MENIT JELAS" saat pop.
  const secondsLeft = frame < localReveal ? 420 : Math.max(0, 420 - Math.floor((frame - localReveal) / 30));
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
            <g opacity={boardK} transform={`translate(0 ${(1 - boardK) * 60})`}>
              <CountdownBoard x={200} y={-140} seconds={secondsLeft} highlight={revealK} />
            </g>
          </Layer>
        </g>
      </Camera2D>
      <MascotInWorld
        wx={-280}
        wy={STAGE}
        scale={SCALE}
        cam={effCam(cam, t)}
        enterX={enter.x}
        enterO={enter.o}
        pose={pose}
        face={face}
        words={WORDS_A}
        frame={gFrame}
      />
      {/* Reveal R7.12 — pop tepat di kata "tujuh" (f1449 global). */}
      <div
        style={{
          position: 'absolute',
          left: 96,
          top: 250,
          width: 960,
          opacity: revealK,
          transform: `scale(${revealScale})`,
          transformOrigin: '50% 0',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontSize: 54,
            fontWeight: 900,
            color: '#FFFF00',
            lineHeight: 1.15,
            textShadow:
              '-3px 0 0 #000, 3px 0 0 #000, 0 -3px 0 #000, 0 3px 0 #000, -3px -3px 0 #000, 3px 3px 0 #000, -3px 3px 0 #000, 3px -3px 0 #000',
          }}
        >
          7 MENIT JELAS &gt;
        </div>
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
          4 MENIT NGGAK JELAS
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 554,
          top: 1010,
          width: 484,
          textAlign: 'center',
          opacity: boardK,
          fontSize: 26,
          fontWeight: 700,
          color: '#8A8A8A',
          letterSpacing: 3,
          textShadow: '-2px 0 0 #000, 2px 0 0 #000, 0 -2px 0 #000, 0 2px 0 #000',
        }}
      >
        SUTHERLAND, TED — PARAFRASA
      </div>
      <CounterChip show={counterK} num="2/2" />
    </AbsoluteFill>
  );
};

/** PAYOFF (60,75-64,35 dtk): R11 — 15f awal nyaris diam, lalu panel
 * "YANG LO BAYAR: RASA YAKIN" naik + buku Alchemy MENUTUP (micro-shift). */
const PayoffScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const tg = gFrame / FPS;
  const pose = frame < 15 ? idle(tg) : read(idle(tg), prog(frame, 15, 33, eOut));
  const face = tunasEmotionTransition(frame, FPS, 'thinking', 'happy', 50);
  const cam = keysObj(frame, [
    [0, {x: 0, y: 32, zoom: 1.12, rot: 0}],
    [SCENES[5].len, {x: 0, y: 32, zoom: 1.05, rot: 0}],
  ]);
  const enter = useEnter(frame);
  const panelK = prog(frame, 15, 30, EMPHASIZED);
  const openO = interpolate(frame, [10, 24], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const closedK = prog(frame, 10, 28, eOut);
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
            <g opacity={openO}>
              <OpenBook x={210} y={90} w={460} h={280} title={['ALCHEMY']} year="2019" author="RORY SUTHERLAND" />
            </g>
            <g opacity={closedK} transform={`scale(${0.85 + 0.15 * closedK})`}>
              <ClosedBook x={210} y={90} w={400} h={280} title={['ALCHEMY']} year="2019" />
            </g>
          </Layer>
        </g>
      </Camera2D>
      <MascotInWorld
        wx={-200}
        wy={STAGE}
        scale={SCALE}
        cam={effCam(cam, t)}
        enterX={enter.x}
        enterO={enter.o}
        pose={pose}
        face={face}
        words={WORDS_A}
        frame={gFrame}
      />
      <div
        style={{
          position: 'absolute',
          left: 96,
          top: 300,
          width: 960,
          textAlign: 'center',
          opacity: panelK,
          transform: `translateY(${(1 - panelK) * 40}px)`,
        }}
      >
        <div style={{fontSize: 48, fontWeight: 900, color: 'white', lineHeight: 1.15}}>YANG LO BAYAR:</div>
        <div
          style={{
            display: 'inline-block',
            marginTop: 12,
            backgroundColor: V3.amber,
            padding: '12px 28px',
            fontSize: 64,
            fontWeight: 900,
            color: V3.navy,
            lineHeight: 1.1,
          }}
        >
          RASA YAKIN
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** PENUTUP (64,35-73,2 dtk): "?" pop f10, CTA biner f100, end card
 * kredit f170, hold 1,5 dtk (f2151-2196, tanpa animasi baru). */
const ClosingScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const tg = gFrame / FPS;
  const pose = frame >= 90 ? celebrate(tg) : present(idle(tg), prog(frame, 8, 32, eOut));
  const face = tunasEmotionTransition(frame, FPS, 'happy', 'proud', 90);
  const cam = keysObj(frame, [
    [0, {x: 0, y: 32, zoom: 1.05, rot: 0}],
    [SCENES[6].len, {x: 0, y: 32, zoom: 1.0, rot: 0}],
  ]);
  const enter = useEnter(frame);
  const qK = popK(frame, 10, 8);
  const ctaK = prog(frame, 100, 118, EMPHASIZED);
  const creditsK = prog(frame, 170, 190, EMPHASIZED);
  return (
    <AbsoluteFill>
      <Camera2D cam={cam} t={t} handheld={0.4} background={BG}>
        <g transform={`translate(${enter.x} 0)`} opacity={enter.o}>
          <Layer depth={0.2}>
            <Background4Layer
              t={t}
              seed={97}
              carrier={{cx: 150, cy: -100, rx: 440, ry: 540, rot: 8, tone: 'cream'}}
              gapX={0}
              gapHalf={230}
            />
          </Layer>
        </g>
      </Camera2D>
      <MascotInWorld
        wx={0}
        wy={STAGE}
        scale={SCALE}
        cam={effCam(cam, t)}
        enterX={enter.x}
        enterO={enter.o}
        pose={pose}
        face={face}
        words={WORDS_A}
        frame={gFrame}
      />
      <div
        style={{
          position: 'absolute',
          left: 296,
          top: 280,
          width: 560,
          transform: `translateY(${(1 - ctaK) * 30}px)`,
          opacity: ctaK,
          backgroundColor: V3.amber,
          padding: '22px 24px',
          textAlign: 'center',
        }}
      >
        <div style={{fontSize: 40, fontWeight: 900, color: V3.navy, lineHeight: 1.2}}>KOMEN 1 = KEMASAN</div>
        <div style={{fontSize: 40, fontWeight: 900, color: V3.navy, lineHeight: 1.2}}>KOMEN 2 = HARGA</div>
      </div>
      {/* End card kredit */}
      <div
        style={{
          position: 'absolute',
          left: 96,
          top: 1500,
          width: 960,
          textAlign: 'center',
          opacity: creditsK,
        }}
      >
        <div style={{fontSize: 36, fontWeight: 900, color: 'white', lineHeight: 1.2}}>
          ALCHEMY — RORY SUTHERLAND, MEI 2019
        </div>
        <div style={{marginTop: 10, fontSize: 26, fontWeight: 700, color: V3.amber, letterSpacing: 2, lineHeight: 1.2}}>
          ENDORSEMENT SAMPUL: NASSIM NICHOLAS TALEB
        </div>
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
  PrimerScene,
  FriksiScene,
  ShiftScene,
  CountdownScene,
  PayoffScene,
  ClosingScene,
];

const DISPLAY_LABEL: Record<string, string> = {
  HOOK: 'KENAPA BELI LAGI?',
  '1 • ALCHEMY': 'ALCHEMY • RORY SUTHERLAND',
  '2 • RED BULL': 'RED BULL',
  '3 • PSYCHO-LOGIC': 'PSYCHO-LOGIC',
  '4 • COUNTDOWN': 'COUNTDOWN',
  PAYOFF: 'YANG LO BAYAR',
  PENUTUP: 'GILIRAN LO',
};

const OUTLINE =
  '-3px 0 0 #000, 3px 0 0 #000, 0 -3px 0 #000, 0 3px 0 #000, -3px -3px 0 #000, 3px 3px 0 #000, -3px 3px 0 #000, 3px -3px 0 #000';
const FONT_STACK = '"DejaVu Sans", "Liberation Sans", Arial, sans-serif';

export const Alchemy: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const t = frame / fps;

  const current =
    CAPTIONS.find((c) => t >= c.start && t < c.end) ?? CAPTIONS[CAPTIONS.length - 1];
  const beat = BEATS.find((b) => t >= b.start && t < b.end) ?? BEATS[BEATS.length - 1];
  const beatStartFrame = F(beat.start);
  const labelK = prog(frame - beatStartFrame, 0, 13, EMPHASIZED);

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
  // End-card hold: caption disembunyikan setelah VO habis (f2151).
  const showCaption = frame < 2151;

  return (
    <AbsoluteFill style={{backgroundColor: BG, fontFamily: FONT_STACK, overflow: 'hidden'}}>
      <Audio src={staticFile('alchemy-voiceover-f33.mp3')} />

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

      {/* Beat label, never spoken enumeration. Q-01/D8: chip disembunyikan di beat dengan showLabel:false. */}
      {beat.showLabel !== false && (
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
      )}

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

export const ALCHEMY_TOTAL = TOTAL;
export const ALCHEMY_FRAMES = 2196;
