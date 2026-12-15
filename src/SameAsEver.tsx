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
import {QuestionEmote, popK} from './stickman/environment/Emotes';
import {eInOut, eOut, keysObj, lerp, noise, prog} from './stickman/motion/ease';
import {C, FONT, FPS} from './stickman/styles/palette';
import {V3} from './stickman/styles/paletteV3';
import {MascotTunas} from './mascot/MascotTunas';
import type {TunasExprName, TunasFaceVals, Word} from './mascot/expressions';
import {tunasEmotionTransition} from './mascot/expressions';
import type {TunasPose} from './mascot/poses';
import {celebrate, idle, present, read} from './mascot/poses';
import {BEATS, CAPTIONS, KEYWORD_IMPACTS, REVEAL_19_FRAME, REVEAL_23_FRAME, TOTAL} from './data-same-as-ever';
import {WORDS_SE} from './data-same-as-ever-words';

/*
 * Same as Ever — Morgan Housel, Bab 3 "Risk Is What You Don't See"
 * (Victor Prather 1961), FB Pro.
 * Naskah final 178 kata / 24 kalimat (Tahap 1+2, D1–D10 koordinator).
 * VO f33 76,148 dtk (2284f) + hold end-card 45f = 2329f / 77,63 dtk.
 * 9 beat: HOOK, 1. PRIMER, 2. FRIKSI, 3. CERMIN, 4. TALEB, 5. BUFFER,
 * 6. TES, PAYOFF, PENUTUP. Karakter gerak = Maskot Tunas (rig src/mascot/).
 * Visual murni kode (rig SVG + bentuk flat) — tanpa gambar AI.
 *
 * Keputusan yang dijaga di staging:
 *   - D1: TIDAK ada klaim edisi Indonesia di mana pun (judul Indonesia
 *     tidak dipakai di video); TIDAK ada harga.
 *   - D3: layar "113.720 KAKI (~34,7 KM)" (angka naik, lead Wikipedia).
 *   - D8: F0 VO 242,4 Hz LOLOS — tidak ada perubahan VO.
 *   - D9: durasi 77,63 dtk diterima; durationInFrames dihitung dari durasi
 *     VO aktual (ffprobe 76,148 dtk) + 45f hold = 2329f.
 *   - Tahun HANYA di layar: 2023 (Beat 1 + end card), 1961 tidak di layar
 *     (hanya konteks draf) — yang di layar: 2012 (rekor bertahan).
 *   - Penomoran di layar: counter 1/5 (Beat 2) s.d. 5/5 (Beat 6).
 *   - R1 keyword slam (3 kata/video): "tertinggi" f189, "ketakutan." f913,
 *     "cadangan." f1517 — masing-masing 4f SEBELUM kata diucapkan.
 *   - R7.12 reveal kal. 19: pop "CADANGAN = WAKTU BUAT MIKIR" mulai f1710
 *     (4f sebelum kata "waktu") + ding + koin mendarat di celengan f1714.
 *   - R7.12 reveal kal. 23: pop "RISIKO = SISA YANG NGGAK LO PIKIRIN"
 *     mulai f2000 (4f sebelum kata "Risiko") + ding + cut ke PAYOFF f2004.
 *     Scene PAYOFF dimulai f2000 supaya pop masuk di dalam scene.
 *   - R11 beat of stillness: 15f awal PAYOFF nyaris diam sebelum panel.
 *   - Micro-shift: buku Same as Ever MENUTUP di Beat 4 (terbuka -> tertutup)
 *     dan tetap tertutup di PAYOFF.
 *   - Caption di pita 65% layar (top 1330); stage maskot di world y=190
 *     supaya buku maskot tidak menabrak pita caption.
 *   - Batas beat mengikuti timestamp VO AKTUAL (bukan estimasi draf
 *     0-8/8-22/...): Beat 1 jalan sampai 28,06 dtk (kal. 9), Beat 2
 *     28,06-34,06, Beat 3 34,06-42,74, Beat 4 42,74-49,42,
 *     Beat 5 49,42-59,3, Beat 6 59,3-66,8, PAYOFF 66,8-71,34.
 *   - Motion blur R7.22: SKIP — opsional, bukan gate (pola Alchemy).
 *   - useShot R7.19: tidak dipakai — pola karhutla/Alchemy dipakai apa adanya.
 */

const BG = V3.navy;
const SCALE = 1.5;
/** Stage line (world y) — alas buku maskot + semua prop di video ini. */
const STAGE = 190;
const EMPHASIZED = Easing.bezier(0.05, 0.7, 0.1, 1);
const EXPO_OUT = Easing.out(Easing.exp);

const F = (s: number) => Math.round(s * 30);
const SCENES = BEATS.map((b) => ({label: b.label, from: F(b.start), len: F(b.end) - F(b.start)}));
// PAYOFF scene dimulai 4f lebih awal (f2000) supaya pop reveal kal. 23
// (f2000) masuk di dalam scene, bukan di ujung Beat 6.
SCENES[7].from = REVEAL_23_FRAME - 4;
SCENES[7].len = F(71.34) - SCENES[7].from;
SCENES[6].len = SCENES[7].from - SCENES[6].from;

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
/* Props Same as Ever (SVG inline, digambar dengan kode — bukan gambar) */
/* ------------------------------------------------------------------ */

/** Balon udara panas generik: amplop bergaris + keranjang. x,y = alas keranjang (world). */
const Balloon: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-8} rx={34} ry={7} fill={C.ink} opacity={0.25} />
    <ellipse cx={0} cy={-250} rx={88} ry={108} fill={V3.cream} stroke={C.ink} strokeWidth={3} />
    <path d="M -52 -330 Q -88 -250 -52 -170 Q -30 -250 -52 -330 Z" fill={V3.amber} stroke={C.ink} strokeWidth={2.5} />
    <path d="M 52 -330 Q 88 -250 52 -170 Q 30 -250 52 -330 Z" fill={V3.amber} stroke={C.ink} strokeWidth={2.5} />
    <path d="M 0 -358 Q -24 -250 0 -142 Q 24 -250 0 -358 Z" fill={V3.sage} stroke={C.ink} strokeWidth={2.5} />
    <line x1={-52} y1={-158} x2={-24} y2={-48} stroke={C.ink} strokeWidth={3} />
    <line x1={52} y1={-158} x2={24} y2={-48} stroke={C.ink} strokeWidth={3} />
    <line x1={0} y1={-142} x2={0} y2={-48} stroke={C.ink} strokeWidth={3} />
    <rect x={-32} y={-48} width={64} height={48} rx={6} fill={V3.amber} stroke={C.ink} strokeWidth={3} />
    <line x1={-32} y1={-32} x2={32} y2={-32} stroke={C.ink} strokeWidth={2} />
  </g>
);

/** Celengan babi generik: badan sage, telinga, moncong, slot koin. x,y = alas celengan (world). */
const PiggyBank: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={120} ry={12} fill={C.ink} opacity={0.25} />
    <ellipse cx={0} cy={-78} rx={112} ry={76} fill={V3.sage} stroke={C.ink} strokeWidth={3} />
    <path d="M -70 -140 L -88 -178 L -46 -158 Z" fill={V3.sage} stroke={C.ink} strokeWidth={3} strokeLinejoin="round" />
    <ellipse cx={104} cy={-78} rx={22} ry={18} fill={V3.cream} stroke={C.ink} strokeWidth={3} />
    <circle cx={110} cy={-82} r={3} fill={C.ink} />
    <circle cx={110} cy={-72} r={3} fill={C.ink} />
    <circle cx={62} cy={-102} r={8} fill={C.ink} />
    <circle cx={62} cy={-102} r={3.5} fill="white" />
    <rect x={-34} y={-156} width={52} height={9} rx={4} fill={C.ink} />
    <rect x={-84} y={-14} width={26} height={16} rx={4} fill={V3.sage} stroke={C.ink} strokeWidth={2.5} />
    <rect x={58} y={-14} width={26} height={16} rx={4} fill={V3.sage} stroke={C.ink} strokeWidth={2.5} />
    <path d="M -112 -78 q -22 4 -14 22" fill="none" stroke={C.ink} strokeWidth={3} strokeLinecap="round" />
  </g>
);

/** Koin amber generik (tanpa nominal). x,y = tengah koin (world). */
const Coin: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={20} fill={V3.amber} stroke={C.ink} strokeWidth={3} />
    <circle r={13} fill="none" stroke={C.ink} strokeWidth={2} />
    <text x={0} y={7} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={20} fill={C.ink}>
      ★
    </text>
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

/** Buku tertutup (micro-shift Beat 4 + PAYOFF): sampul amber + judul 2 baris. */
const ClosedBook: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  title: string[];
  year: string;
  author: string;
}> = ({x, y, w = 400, h = 280, title, year, author}) => (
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
      {author}
    </text>
  </g>
);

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

/** Chip counter 1/5 … 5/5 (HTML overlay, kanan atas). */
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

/** HOOK (0-7,98 dtk): title hook + text hook + balon; Tunas angkat kedua
 * tangan lega (celebrate) lalu menunduk (read) tepat di kata "laut" (f109). */
const HookScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const tg = gFrame / FPS;
  // Kata "laut?" mulai f109 (3,64 dtk): lega sampai sana, lalu menunduk.
  const downK = prog(frame, 100, 124, eInOut);
  const pose = frame < 100 ? celebrate(tg) : read(idle(tg), downK);
  const face =
    frame < 100
      ? tunasEmotionTransition(frame, FPS, 'surprised', 'surprised', 100)
      : tunasEmotionTransition(frame, FPS, 'surprised', 'worried', 100);
  const cam = keysObj(frame, [
    [0, {x: -40, y: 32, zoom: 1.05, rot: 0}],
    [SCENES[0].len, {x: 0, y: 32, zoom: 1.12, rot: 0}],
  ]);
  const enter = useEnter(frame);
  const titleK = prog(frame, 8, 22, EMPHASIZED);
  const hookK = prog(frame, 30, 44, EMPHASIZED);
  const balloonK = prog(frame, 20, 34, EMPHASIZED);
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
            <g opacity={balloonK} transform={`translate(0 ${(1 - balloonK) * 60})`}>
              {/* x=330 s=0.75: tepi kanan balon ~1034px layar, di dalam SafeZone (≤1056). */}
              <Balloon x={330} y={-60} s={0.75} />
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
        words={WORDS_SE}
        frame={gFrame}
      />
      {/* Title hook — R2 rise-from-mask */}
      <div
        style={{
          position: 'absolute',
          left: 96,
          top: 270,
          width: 760,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            transform: `translateY(${(1 - titleK) * 130}%)`,
            fontSize: 56,
            fontWeight: 900,
            color: 'white',
            lineHeight: 1.12,
            textShadow:
              '-3px 0 0 #000, 3px 0 0 #000, 0 -3px 0 #000, 0 3px 0 #000, -3px -3px 0 #000, 3px 3px 0 #000, -3px 3px 0 #000, 3px -3px 0 #000',
          }}
        >
          SELAMAT DARI LANGIT,
          <br />
          TENGGELAM DI LAUT
        </div>
      </div>
      {/* Text hook (bertentangan dengan ekspektasi verbal hook) */}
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
        <div style={{fontSize: 34, fontWeight: 900, color: V3.navy, lineHeight: 1.1}}>YANG BUNUH DIA</div>
        <div style={{fontSize: 34, fontWeight: 900, color: V3.navy, lineHeight: 1.1}}>BUKAN LANGITNYA</div>
      </div>
    </AbsoluteFill>
  );
};

/** BEAT 1 — PRIMER (7,98-28,06 dtk): buku Same as Ever terbuka + 5 baris
 * layar. D3: "113.720 KAKI (~34,7 KM)". */
const PrimerScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const tg = gFrame / FPS;
  const pose = present(read(idle(tg), prog(frame, 14, 38, eOut)), prog(frame, 300, 330, eOut));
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
  const l5 = prog(frame, 58, 72, EMPHASIZED);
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
              <OpenBook x={210} y={90} w={460} h={280} title={['SAME AS', 'EVER']} year="2023" author="MORGAN HOUSEL" />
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
        words={WORDS_SE}
        frame={gFrame}
      />
      <ScreenLine top={210} show={l1} text="SAME AS EVER • MORGAN HOUSEL • 2023" fontSize={34} />
      <ScreenLine top={300} show={l2} text="BAB 3 — RISK IS WHAT YOU DON'T SEE" fontSize={30} bg="rgba(0,0,0,0.55)" fg={V3.amber} />
      <ScreenLine top={390} show={l3} text="113.720 KAKI (~34,7 KM) • STRATOSFER" fontSize={30} />
      <ScreenLine top={480} show={l4} text="REKOR BALON • BERTAHAN SAMPAI 2012" fontSize={32} fg={V3.amber} />
      <ScreenLine top={570} show={l5} text="MALCOLM ROSS • REKAN PENERBANGAN" fontSize={32} />
    </AbsoluteFill>
  );
};

/** BEAT 2 — FRIKSI, WOW #1 (28,06-34,06 dtk): daftar ketakutan di papan,
 * dicoret satu-satu kecuali satu baris kecil di bawah. Counter 1/5. */
const FEARS = ['BALON MELEDAK', 'DINGIN EKSTREM', 'TEKANAN RENDAH', 'JATUH DARI LANGIT'];
const FriksiScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const tg = gFrame / FPS;
  const base = idle(tg);
  const pose = present(base, prog(frame, 20, 38, eOut));
  const face =
    frame < 120
      ? tunasEmotionTransition(frame, FPS, 'thinking', 'thinking', 120)
      : tunasEmotionTransition(frame, FPS, 'thinking', 'surprised', 120);
  const cam = keysObj(frame, [
    [0, {x: 0, y: 32, zoom: 1.08, rot: 0}],
    [SCENES[2].len, {x: 10, y: 32, zoom: 1.12, rot: 0}],
  ]);
  const enter = useEnter(frame);
  const headK = prog(frame, 8, 22, EMPHASIZED);
  const counterK = prog(frame, 10, 24, EMPHASIZED);
  const rowKs = FEARS.map((_, i) => prog(frame, 10 + i * 20, 24 + i * 20, EMPHASIZED));
  const crossKs = FEARS.map((_, i) => prog(frame, 90 + i * 15, 102 + i * 15, EMPHASIZED));
  const smallK = prog(frame, 150, 164, EMPHASIZED);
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
        words={WORDS_SE}
        frame={gFrame}
      />
      <ScreenLine top={250} show={headK} text="YANG DITAKUTI ≠ YANG MEMBUNUH" fontSize={40} fg={V3.amber} />
      <div
        style={{
          position: 'absolute',
          left: 96,
          top: 380,
          width: 560,
          backgroundColor: '#1F2A44',
          border: '3px solid #111213',
          padding: '24px 28px',
        }}
      >
        <div style={{fontSize: 26, fontWeight: 700, color: '#8A8A8A', letterSpacing: 3, marginBottom: 16}}>
          DAFTAR KETAKUTAN
        </div>
        {FEARS.map((fear, i) => (
          <div key={fear} style={{position: 'relative', marginBottom: i === FEARS.length - 1 ? 0 : 14, opacity: rowKs[i]}}>
            <div style={{fontSize: 36, fontWeight: 900, color: 'white', lineHeight: 1.1}}>{fear}</div>
            <div
              style={{
                position: 'absolute',
                left: -6,
                top: '50%',
                width: `${crossKs[i] * 104}%`,
                height: 6,
                backgroundColor: '#C0392B',
                transform: 'translateY(-50%) rotate(-2deg)',
              }}
            />
          </div>
        ))}
        <div
          style={{
            marginTop: 22,
            opacity: smallK,
            transform: `translateY(${(1 - smallK) * 20}px)`,
            backgroundColor: V3.amber,
            padding: '12px 16px',
          }}
        >
          <div style={{fontSize: 32, fontWeight: 900, color: V3.navy, lineHeight: 1.1}}>TERGELINCIR DI LAUT</div>
        </div>
      </div>
      <CounterChip show={counterK} num="1/5" />
    </AbsoluteFill>
  );
};

/** BEAT 3 — CERMIN (34,06-42,74 dtk): 4 contoh apes muncul seiring kata
 * diucapkan (PHK f109, sakit f137, selingkuh f159, HP f184 lokal).
 * Tunas angguk pelan + tunjuk kamera. Counter 2/5. */
const MIRROR_ROWS = ['PHK', 'SAKIT', 'SELINGKUH', 'HP HILANG'];
const MIRROR_FRAMES = [109, 137, 159, 184];
const CerminScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const tg = gFrame / FPS;
  const base = idle(tg);
  const pose = present(base, prog(frame, 20, 38, eOut));
  const face = tunasEmotionTransition(frame, FPS, 'thinking', 'curious', 130);
  const cam = keysObj(frame, [
    [0, {x: 0, y: 32, zoom: 1.08, rot: 0}],
    [SCENES[3].len, {x: 10, y: 32, zoom: 1.12, rot: 0}],
  ]);
  const enter = useEnter(frame);
  const headK = prog(frame, 8, 22, EMPHASIZED);
  const counterK = prog(frame, 10, 24, EMPHASIZED);
  const rowKs = MIRROR_ROWS.map((_, i) => prog(frame, MIRROR_FRAMES[i], MIRROR_FRAMES[i] + 10, EMPHASIZED));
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
        words={WORDS_SE}
        frame={gFrame}
      />
      <ScreenLine top={250} show={headK} text="PHK • SAKIT • SELINGKUH • HP HILANG" fontSize={40} fg={V3.amber} />
      {MIRROR_ROWS.map((row, i) => (
        <div
          key={row}
          style={{
            position: 'absolute',
            left: 96,
            top: 400 + i * 120,
            width: 560,
            transform: `translateY(${(1 - rowKs[i]) * 30}px)`,
            opacity: rowKs[i],
            backgroundColor: 'rgba(0,0,0,0.55)',
            padding: '16px 22px',
          }}
        >
          <div style={{fontSize: 44, fontWeight: 900, color: 'white', lineHeight: 1.1}}>{row}</div>
        </div>
      ))}
      <CounterChip show={counterK} num="2/5" />
    </AbsoluteFill>
  );
};

/** BEAT 4 — TALEB (42,74-49,42 dtk): buku MENUTUP (micro-shift) + kutipan
 * verbatim Taleb + atribusi. Tunas ketuk pelipis (present + thinking).
 * Counter 3/5. */
const TalebScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const tg = gFrame / FPS;
  const pose = frame < 15 ? idle(tg) : read(idle(tg), prog(frame, 15, 33, eOut));
  const face = tunasEmotionTransition(frame, FPS, 'thinking', 'curious', 100);
  const cam = keysObj(frame, [
    [0, {x: 0, y: 32, zoom: 1.08, rot: 0}],
    [SCENES[4].len, {x: 0, y: 32, zoom: 1.12, rot: 0}],
  ]);
  const enter = useEnter(frame);
  const panelK = prog(frame, 10, 26, EMPHASIZED);
  const attrK = prog(frame, 40, 54, EMPHASIZED);
  const counterK = prog(frame, 10, 24, EMPHASIZED);
  const openO = interpolate(frame, [10, 24], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const closedK = prog(frame, 10, 28, eOut);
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
            <g opacity={openO}>
              <OpenBook x={210} y={90} w={460} h={280} title={['SAME AS', 'EVER']} year="2023" author="MORGAN HOUSEL" />
            </g>
            <g opacity={closedK} transform={`scale(${0.85 + 0.15 * closedK})`}>
              <ClosedBook x={210} y={90} w={400} h={280} title={['SAME AS', 'EVER']} year="2023" author="MORGAN HOUSEL" />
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
        words={WORDS_SE}
        frame={gFrame}
      />
      <div
        style={{
          position: 'absolute',
          left: 96,
          top: 250,
          width: 960,
          textAlign: 'center',
          opacity: panelK,
          transform: `translateY(${(1 - panelK) * 40}px)`,
        }}
      >
        <div style={{fontSize: 46, fontWeight: 900, color: 'white', lineHeight: 1.2}}>INVEST IN PREPAREDNESS,</div>
        <div
          style={{
            display: 'inline-block',
            marginTop: 12,
            backgroundColor: V3.amber,
            padding: '12px 28px',
            fontSize: 46,
            fontWeight: 900,
            color: V3.navy,
            lineHeight: 1.1,
          }}
        >
          NOT IN PREDICTION
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 96,
          top: 600,
          width: 960,
          textAlign: 'center',
          opacity: attrK,
          backgroundColor: 'rgba(0,0,0,0.55)',
          padding: '12px 22px',
          fontSize: 28,
          fontWeight: 700,
          color: V3.amber,
          letterSpacing: 2,
          lineHeight: 1.2,
        }}
      >
        NASSIM TALEB • DIKUTIP HOUSEL, BAB 3
      </div>
      <CounterChip show={counterK} num="3/5" />
    </AbsoluteFill>
  );
};

/** BEAT 5 — BUFFER, WOW #2 (49,42-59,3 dtk): celengan + koin jatuh;
 * reveal R7.12 di f1714 global (lokal f231, kata "waktu"): pop
 * "CADANGAN = WAKTU BUAT MIKIR" mulai lokal f227 + koin mendarat di slot
 * f231. Counter 4/5. */
const BufferScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const tg = gFrame / FPS;
  const base = idle(tg);
  const pose = present(base, prog(frame, 20, 38, eOut));
  const face =
    frame < 231
      ? tunasEmotionTransition(frame, FPS, 'curious', 'curious', 231)
      : tunasEmotionTransition(frame, FPS, 'curious', 'happy', 231);
  const cam = keysObj(frame, [
    [0, {x: -20, y: 32, zoom: 1.08, rot: 0}],
    [SCENES[5].len, {x: 0, y: 32, zoom: 1.12, rot: 0}],
  ]);
  const enter = useEnter(frame);
  const bankK = prog(frame, 6, 20, EMPHASIZED);
  const chipsK = prog(frame, 10, 26, EMPHASIZED);
  const counterK = prog(frame, 10, 24, EMPHASIZED);
  const localReveal = REVEAL_19_FRAME - startFrame; // 231
  const revealStart = localReveal - 4; // 227
  const revealK = prog(frame, revealStart, revealStart + 7, EMPHASIZED);
  const revealScale = interpolate(frame, [revealStart, revealStart + 7, revealStart + 17], [1.5, 0.96, 1], {
    easing: EXPO_OUT,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // Koin jatuh dari atas celengan dan mendarat di slot tepat di f231.
  // Slot ada di world y = STAGE - 156 = 34 (celengan di y=STAGE=190).
  const coinY = interpolate(frame, [190, localReveal], [-340, 34], {
    easing: Easing.in(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const coinO = frame < localReveal + 8 ? 1 : 0;
  return (
    <AbsoluteFill>
      <Camera2D cam={cam} t={t} handheld={0.4} background={BG}>
        <g transform={`translate(${enter.x} 0)`} opacity={enter.o}>
          <Layer depth={0.2}>
            <Background4Layer
              t={t}
              seed={71}
              carrier={{cx: 100, cy: -50, rx: 440, ry: 520, rot: -5, tone: 'cream'}}
              gapX={-280}
              gapHalf={230}
            />
          </Layer>
          <Layer depth={1}>
            <g opacity={bankK} transform={`translate(0 ${(1 - bankK) * 60})`}>
              <PiggyBank x={200} y={STAGE} s={1.0} />
            </g>
            <g opacity={coinO}>
              <Coin x={200} y={coinY} s={1.0} />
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
        words={WORDS_SE}
        frame={gFrame}
      />
      {/* Reveal R7.12 — pop tepat di kata "waktu" (f1714 global). */}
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
          CADANGAN = WAKTU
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
          BUAT MIKIR
        </div>
      </div>
      <ScreenLine top={520} show={chipsK} text="UANG • WAKTU • TENAGA" fontSize={44} fg={V3.amber} />
      <CounterChip show={counterK} num="4/5" />
    </AbsoluteFill>
  );
};

/** BEAT 6 — TES (59,3-66,8 dtk): satu pertanyaan; Tunas angkat satu jari
 * (present + pensil) menatap kamera + emote "?". Counter 5/5. */
const TesScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const tg = gFrame / FPS;
  const base = idle(tg);
  const pose = present(base, prog(frame, 14, 32, eOut));
  const face = tunasEmotionTransition(frame, FPS, 'curious', 'thinking', 120);
  const cam = keysObj(frame, [
    [0, {x: 0, y: 32, zoom: 1.08, rot: 0}],
    [SCENES[6].len, {x: 0, y: 32, zoom: 1.05, rot: 0}],
  ]);
  const enter = useEnter(frame);
  const headK = prog(frame, 10, 26, EMPHASIZED);
  const counterK = prog(frame, 10, 24, EMPHASIZED);
  const qK = popK(frame, 14, 8);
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
        words={WORDS_SE}
        frame={gFrame}
      />
      <ScreenLine top={250} show={headK} text="SEBELUM KEPUTUSAN BESAR, TANYA INI" fontSize={40} fg={V3.amber} />
      <svg width={1152} height={2048} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
        <g transform="translate(880 420)">
          <QuestionEmote x={0} y={0} k={qK} size={110} />
        </g>
      </svg>
      <CounterChip show={counterK} num="5/5" />
    </AbsoluteFill>
  );
};

/** PAYOFF (66,8-71,34 dtk, scene mulai f2000): R11 — 15f awal nyaris diam,
 * lalu panel "RISIKO = SISA YANG NGGAK LO PIKIRIN" + buku MENUTUP pelan.
 * Reveal R7.12: pop mulai lokal f0 (global f2000) + ding lokal f4. */
const PayoffScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const tg = gFrame / FPS;
  const pose = frame < 15 ? idle(tg) : read(idle(tg), prog(frame, 15, 33, eOut));
  const face = tunasEmotionTransition(frame, FPS, 'thinking', 'happy', 50);
  const cam = keysObj(frame, [
    [0, {x: 0, y: 32, zoom: 1.12, rot: 0}],
    [SCENES[7].len, {x: 0, y: 32, zoom: 1.05, rot: 0}],
  ]);
  const enter = useEnter(frame);
  const revealStart = 0;
  const revealK = prog(frame, revealStart, revealStart + 7, EMPHASIZED);
  const revealScale = interpolate(frame, [revealStart, revealStart + 7, revealStart + 17], [1.5, 0.96, 1], {
    easing: EXPO_OUT,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const attrK = prog(frame, 20, 34, EMPHASIZED);
  const openO = interpolate(frame, [15, 40], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const closedK = prog(frame, 15, 40, eOut);
  return (
    <AbsoluteFill>
      <Camera2D cam={cam} t={t} handheld={0.4} background={BG}>
        <g transform={`translate(${enter.x} 0)`} opacity={enter.o}>
          <Layer depth={0.2}>
            <Background4Layer
              t={t}
              seed={89}
              carrier={{cx: 0, cy: -80, rx: 430, ry: 540, rot: 5, tone: 'sage'}}
              gapX={-200}
              gapHalf={230}
            />
          </Layer>
          <Layer depth={1}>
            <g opacity={openO}>
              <OpenBook x={210} y={90} w={460} h={280} title={['SAME AS', 'EVER']} year="2023" author="MORGAN HOUSEL" />
            </g>
            <g opacity={closedK} transform={`scale(${0.85 + 0.15 * closedK})`}>
              <ClosedBook x={210} y={90} w={400} h={280} title={['SAME AS', 'EVER']} year="2023" author="MORGAN HOUSEL" />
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
        words={WORDS_SE}
        frame={gFrame}
      />
      {/* Reveal R7.12 — pop di kata "Risiko" (f2004 global). */}
      <div
        style={{
          position: 'absolute',
          left: 96,
          top: 300,
          width: 960,
          opacity: revealK,
          transform: `scale(${revealScale})`,
          transformOrigin: '50% 0',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontSize: 52,
            fontWeight: 900,
            color: '#FFFF00',
            lineHeight: 1.15,
            textShadow:
              '-3px 0 0 #000, 3px 0 0 #000, 0 -3px 0 #000, 0 3px 0 #000, -3px -3px 0 #000, 3px 3px 0 #000, -3px 3px 0 #000, 3px -3px 0 #000',
          }}
        >
          RISIKO = SISA YANG
        </div>
        <div
          style={{
            fontSize: 52,
            fontWeight: 900,
            color: 'white',
            lineHeight: 1.15,
            textShadow:
              '-3px 0 0 #000, 3px 0 0 #000, 0 -3px 0 #000, 0 3px 0 #000, -3px -3px 0 #000, 3px 3px 0 #000, -3px 3px 0 #000, 3px -3px 0 #000',
          }}
        >
          NGGAK LO PIKIRIN
        </div>
        {/* Q-01 fix (D11-SE): verbatim Inggris Carl Richards (f-0009, tanpa
          "else"), perlakuan sama seperti panel Taleb di Beat 4 — teks
          Inggris di bawah headline, atribusi tetap di tempatnya (top 560). */}
        <div
          style={{
            marginTop: 18,
            fontSize: 28,
            fontWeight: 700,
            color: 'white',
            lineHeight: 1.3,
            letterSpacing: 1,
            textShadow:
              '-2px 0 0 #000, 2px 0 0 #000, 0 -2px 0 #000, 0 2px 0 #000, -2px -2px 0 #000, 2px 2px 0 #000, -2px 2px 0 #000, 2px -2px 0 #000',
          }}
        >
          RISK IS WHAT'S LEFT OVER AFTER YOU
          <br />
          THINK YOU'VE THOUGHT OF EVERYTHING
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 96,
          top: 560,
          width: 960,
          textAlign: 'center',
          opacity: attrK,
          backgroundColor: 'rgba(0,0,0,0.55)',
          padding: '12px 22px',
          fontSize: 28,
          fontWeight: 700,
          color: V3.amber,
          letterSpacing: 2,
          lineHeight: 1.2,
        }}
      >
        CARL RICHARDS • DIKUTIP HOUSEL, BAB 3
      </div>
    </AbsoluteFill>
  );
};

/** PENUTUP (71,34-77,63 dtk): CTA biner + "?" pop + end card kredit,
 * hold 1,5 dtk (f2284-2329, tanpa animasi baru). */
const ClosingScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const tg = gFrame / FPS;
  const pose = frame >= 90 ? celebrate(tg) : present(idle(tg), prog(frame, 8, 32, eOut));
  const face = tunasEmotionTransition(frame, FPS, 'happy', 'proud', 90);
  const cam = keysObj(frame, [
    [0, {x: 0, y: 32, zoom: 1.05, rot: 0}],
    [SCENES[8].len, {x: 0, y: 32, zoom: 1.0, rot: 0}],
  ]);
  const enter = useEnter(frame);
  const qK = popK(frame, 10, 8);
  const ctaK = prog(frame, 10, 28, EMPHASIZED);
  const creditsK = prog(frame, 140, 160, EMPHASIZED);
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
        words={WORDS_SE}
        frame={gFrame}
      />
      <div
        style={{
          position: 'absolute',
          left: 96,
          top: 280,
          width: 960,
          transform: `translateY(${(1 - ctaK) * 30}px)`,
          opacity: ctaK,
          backgroundColor: V3.amber,
          padding: '22px 24px',
          textAlign: 'center',
        }}
      >
        <div style={{fontSize: 40, fontWeight: 900, color: V3.navy, lineHeight: 1.2}}>KOMEN 1 = PERNAH KENA APES</div>
        <div style={{fontSize: 40, fontWeight: 900, color: V3.navy, lineHeight: 1.2}}>KOMEN 2 = BELUM PERNAH</div>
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
          SAME AS EVER — MORGAN HOUSEL, 2023 • BAB 3
        </div>
      </div>
      <svg width={1152} height={2048} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
        <g transform="translate(880 480)">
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
  CerminScene,
  TalebScene,
  BufferScene,
  TesScene,
  PayoffScene,
  ClosingScene,
];

const DISPLAY_LABEL: Record<string, string> = {
  HOOK: 'KENAPA MATI DI LAUT?',
  PENUTUP: 'GILIRAN LO',
};

const OUTLINE =
  '-3px 0 0 #000, 3px 0 0 #000, 0 -3px 0 #000, 0 3px 0 #000, -3px -3px 0 #000, 3px 3px 0 #000, -3px 3px 0 #000, 3px -3px 0 #000';
const FONT_STACK = '"DejaVu Sans", "Liberation Sans", Arial, sans-serif';

export const SameAsEver: React.FC = () => {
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
  // End-card hold: caption disembunyikan setelah VO habis (f2284).
  const showCaption = frame < 2284;

  return (
    <AbsoluteFill style={{backgroundColor: BG, fontFamily: FONT_STACK, overflow: 'hidden'}}>
      <Audio src={staticFile('same-as-ever-voiceover-f33.mp3')} />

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

      {/* Beat label, never spoken enumeration. Chip disembunyikan di beat dengan showLabel:false. */}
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

export const SAME_AS_EVER_TOTAL = TOTAL;
export const SAME_AS_EVER_FRAMES = 2329;
