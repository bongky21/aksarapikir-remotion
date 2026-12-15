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
import {celebrate, idle, present, read, sit} from './mascot/poses';
import {BEATS, CAPTIONS, KEYWORD_IMPACTS, TOTAL, VO_FRAMES} from './data-black-box';
import {WORDS_X} from './data-black-box-words';

/*
 * Black Box Thinking — Matthew Syed, FB Pro, 3 Des 2026.
 * VO f33 137,035 dtk (4111f) + hold end-card 45f = 4156f / 138,53 dtk.
 * 9 beat (seg01..seg09 assembly): HOOK, UA173, CRM, BROMILEY, MARTIN,
 * PELAJARAN, APLIKASI, SPEAK-UP, PENUTUP (+ end card di dalam scene penutup).
 * Nada memberdayakan, tetap tenang. Visual murni kode, pola Alchemy.
 *
 * Keputusan yang dijaga:
 *   - Celebrate HANYA di penutup (seg09 "Gagal itu data") — TIDAK di beat
 *     Bromiley (seg04, duka): Tunas sit + overlay redup di beat itu.
 *   - Prop KOTAK HITAM (R8.11): muncul di seg03 (CRM) menggantikan slot buku,
 *     TERTUTUP lalu TERBUKA saat VO "dibedah lewat kotak hitam"
 *     (kata "kotak" f1223 global -> lokal 343); buku kembali di seg04.
 *   - Buku TERBUKA sejak hook (muncul di kata "Black", f238 global -> lokal
 *     234), balik halaman di tiap poin bernomor (hal. 1/3/4).
 *   - Camera punch SATU kali: awal seg05 (Martin), zoom 1.08->1.22.
 *   - Keyword slam 4f SEBELUM kata: BERHENTI f3415, DATA f3713.
 *   - Ding di angka "179" (seg02, onset kata f795 global -> lokal 470).
 *   - Beat label chip dimatikan (showLabel:false) — panel + counter cukup.
 *   - Caption di pita 65% (top 1330); stage maskot world y=190.
 *   - Motion blur SKIP; useShot tidak dipakai.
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

/** Buku terbuka (prop). flip 0..1 = wipe balik halaman di awal beat. */
const OpenBook: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  title: string[];
  year: string;
  author: string;
  page?: string;
  flip?: number;
}> = ({x, y, w = 460, h = 280, title, year, author, page, flip = 1}) => (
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
    <text x={w / 4} y={-h / 2 + 142} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={16} fill={C.ink}>
      {author}
    </text>
  </g>
);

/** Kotak hitam (prop seg03): badan navy gelap + label amber; tutup
 * berputar membuka (openK 0..1) saat kata "kotak" diucapkan. */
const BlackBox: React.FC<{x: number; y: number; openK: number; show: number}> = ({x, y, openK, show}) => {
  const lidAngle = -openK * 68;
  return (
    <g transform={`translate(${x} ${y})`} opacity={show}>
      <ellipse cx={0} cy={96} rx={170} ry={14} fill={C.ink} opacity={0.25} />
      {/* isi menyala saat terbuka */}
      <rect x={-120} y={-40} width={240} height={44} rx={6} fill={V3.amber} opacity={openK * 0.9} />
      <rect x={-130} y={-40} width={260} height={130} rx={10} fill="#101B2E" stroke={V3.amber} strokeWidth={4} />
      <rect x={-130} y={-40} width={260} height={34} rx={8} fill={V3.navy} stroke={V3.amber} strokeWidth={3} />
      <text x={0} y={62} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill={V3.amber} letterSpacing={2}>
        BLACK BOX
      </text>
      {/* tutup: engsel kiri, berputar ke atas saat terbuka */}
      <g transform={`rotate(${lidAngle} -130 -40)`}>
        <rect x={-140} y={-78} width={280} height={40} rx={8} fill={V3.navy} stroke={V3.amber} strokeWidth={4} />
        <rect x={-140} y={-78} width={280} height={12} rx={6} fill={V3.amber} opacity={0.85} />
      </g>
      <circle cx={-130} cy={-40} r={8} fill={V3.amber} stroke={C.ink} strokeWidth={2} />
    </g>
  );
};

/** Pesawat kertas kecil (prop opsional seg02): meluncur di area kanan atas,
 * di luar jangkauan daun Tunas (x layar 686..994, y ~790). */
const PaperPlane: React.FC<{x: number; y: number; o: number}> = ({x, y, o}) => (
  <g transform={`translate(${x} ${y}) rotate(-8)`} opacity={o}>
    <path d="M 0 0 L 90 -18 L 34 8 L 52 34 L 40 10 L 0 26 Z" fill={V3.cream} stroke={C.ink} strokeWidth={3} strokeLinejoin="round" />
    <path d="M 0 0 L 90 -18 L 34 8 Z" fill={V3.amber} stroke={C.ink} strokeWidth={2} strokeLinejoin="round" />
  </g>
);

/** Chip baris layar (HTML overlay). */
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
  subSwapAt?: number;
  at: number;
  top: number;
  fontSize?: number;
};

type BeatVisual = {
  pose: 'idle' | 'read' | 'present' | 'sit' | 'celebrate';
  face: TunasExprName;
  faceTo?: TunasExprName;
  faceAt?: number;
  book: 'open' | 'box' | null;
  bookAt?: number;
  page?: string;
  panels: PanelCfg[];
  counter?: string;
  punch?: boolean;
  seed: number;
  tone: 'cream' | 'sage';
  slamLocal?: number;
  dim?: boolean;
  plane?: boolean;
  endcard?: boolean;
  /** F-1 (QA FIX, 3 Des 2026): geser anchor maskot ke bawah (world units)
   *  HANYA untuk beat ini — panel hook 2 baris bikin daun kanan nempel
   *  tepi bawah panel baris ke-2 (R8.3). 42 unit ≈ +45px layar (zoom ~1,07),
   *  ujung daun lama y≈433 (tepi bawah panel y≈433, celah 0px) → y≈478,
   *  celah ≈45px. Beat lain tidak pakai (mascotDy undefined = 0). */
  mascotDy?: number;
};

const VISUALS: BeatVisual[] = [
  {
    // seg01 hook — panel 2 di kata "Rumah" (f104 -> lokal 100);
    // kartu buku di kata "Black" (f238 -> lokal 234)
    // F-1: mascotDy 42 (daun kanan nempel panel baris ke-2, R8.3)
    pose: 'present', face: 'curious', faceTo: 'surprised', faceAt: 100, book: 'open', bookAt: 234, seed: 11,
    tone: 'cream', mascotDy: 42,
    panels: [
      {text: 'PESAWAT JATUH, DIPELAJARI?', at: 10, top: 250, fontSize: 40},
      {text: 'RUMAH SAKIT SALAH, DITUTUPIN', at: 100, top: 360, fontSize: 36},
    ],
  },
  {
    // seg02 UA173 — ding di "179" (f795 global -> lokal 470)
    pose: 'present', face: 'thinking', faceTo: 'worried', faceAt: 200, book: 'open', bookAt: 10, page: '1',
    counter: '1', seed: 23, tone: 'sage', plane: true,
    panels: [{text: 'JATUH → DIBEDAH HABIS', sub: '10 MENINGGAL, 179 SELAMAT', at: 10, top: 250, fontSize: 44}],
  },
  {
    // seg03 CRM — kotak hitam TERBUKA di kata "kotak" (f1223 -> lokal 343)
    pose: 'read', face: 'curious', book: 'box', counter: '2', seed: 37, tone: 'cream',
    panels: [{text: 'NGAKU SALAH = DIHUKUM?', sub: 'KESALAHAN DISEMBUNYIKAN', at: 10, top: 250, fontSize: 44}],
  },
  {
    // seg04 Bromiley — nada redup: Tunas sit + overlay gelap, tanpa celebrate
    pose: 'sit', face: 'worried', book: 'open', bookAt: 10, page: '3', counter: '3', seed: 51, tone: 'sage',
    dim: true,
    panels: [{text: 'GAGAL → DIANGGAP MUSIBAH', sub: '13 HARI TANPA SADAR', at: 10, top: 250, fontSize: 40}],
  },
  {
    // seg05 Martin — CAMERA PUNCH di awal beat
    pose: 'present', face: 'worried', faceTo: 'curious', faceAt: 200, book: 'open', bookAt: 10, page: '3',
    punch: true, seed: 67, tone: 'cream',
    panels: [
      {text: 'SUAMINYA MENUNTUT JAWABAN', sub: 'CLINICAL HUMAN FACTORS GROUP', at: 10, top: 250, fontSize: 40},
    ],
  },
  {
    // seg06 pelajaran
    pose: 'read', face: 'thinking', book: 'open', bookAt: 10, page: '3', seed: 83, tone: 'sage',
    panels: [{text: 'MASALAHNYA BUDAYA', sub: 'BUKAN ORANG BODOH', at: 10, top: 250, fontSize: 48}],
  },
  {
    // seg07 aplikasi
    pose: 'present', face: 'curious', faceTo: 'happy', faceAt: 150, book: 'open', bookAt: 10, page: '3', seed: 97,
    tone: 'cream',
    panels: [{text: 'CATAT KESALAHANMU SENDIRI', sub: 'YANG DICATAT BISA DIPERBAIKI', at: 10, top: 250, fontSize: 40}],
  },
  {
    // seg08 speak-up — slam BERHENTI f3415 global -> lokal 89
    pose: 'present', face: 'curious', book: 'open', bookAt: 10, page: '4', counter: '4', seed: 113, tone: 'sage',
    slamLocal: 89,
    panels: [{text: "BERANI BILANG 'BERHENTI'", sub: 'NGOMONG ITU MENYELAMATKAN', at: 10, top: 250, fontSize: 40}],
  },
  {
    // seg09 penutup — celebrate HANYA di sini; slam DATA f3713 -> lokal 13;
    // sub2 "TULIS DI KOMENTAR" di kata "Tulis" (f4078 -> lokal 374);
    // end card: VO habis lokal 411, hold sampai 456
    pose: 'celebrate', face: 'happy', faceTo: 'proud', faceAt: 200, book: 'open', bookAt: 10, page: '4', seed: 127,
    tone: 'cream', slamLocal: 13, endcard: true,
    panels: [
      {
        text: 'GAGAL ITU DATA, BUKAN AIB',
        sub: 'SATU GAGALMU MINGGU INI, APA?',
        sub2: 'TULIS DI KOMENTAR',
        subSwapAt: 374,
        at: 10,
        top: 250,
        fontSize: 40,
      },
    ],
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
  else if (v.pose === 'celebrate') pose = celebrate(tg);
  else pose = base;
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
  const bookAt = v.bookAt ?? 10;
  const bookK = prog(frame, bookAt, bookAt + 14, EMPHASIZED);
  const boxK = prog(frame, 6, 20, EMPHASIZED);
  const boxOpenK = v.book === 'box' ? prog(frame, 339, 359, EMPHASIZED) : 0;
  const counterK = v.counter ? prog(frame, 10, 24, EMPHASIZED) : 0;
  let panelScale = 1;
  if (v.slamLocal !== undefined) {
    panelScale = interpolate(
      frame,
      [v.slamLocal - 7, v.slamLocal, v.slamLocal + 10],
      [1.5, 0.96, 1],
      {easing: EXPO_OUT, extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
    );
  }
  const endK = v.endcard ? prog(frame, 411, 429, EMPHASIZED) : 0;
  // Pesawat kertas: meluncur kanan atas, lokal f30..150.
  const planeX = interpolate(frame, [30, 150], [80, 380], {
    easing: Easing.linear,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const planeY = -180 + Math.sin(prog(frame, 30, 150, Easing.linear) * Math.PI) * -20;
  const planeO = frame < 30 || frame > 150 ? 0 : 1;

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
                  title={['BLACK BOX', 'THINKING']}
                  year=""
                  author="MATTHEW SYED"
                  page={v.page}
                  flip={flipK}
                />
              </g>
            </Layer>
          ) : null}
          {v.book === 'box' ? (
            <Layer depth={1}>
              <BlackBox x={200} y={90} openK={boxOpenK} show={boxK} />
            </Layer>
          ) : null}
          {v.plane ? (
            <Layer depth={1}>
              <PaperPlane x={planeX} y={planeY} o={planeO} />
            </Layer>
          ) : null}
        </g>
      </Camera2D>
      {v.dim ? <div style={{position: 'absolute', left: 0, top: 0, width: 1152, height: 2048, backgroundColor: 'rgba(8,12,26,0.35)'}} /> : null}
      <MascotInWorld
        wx={-260}
        wy={STAGE + (v.mascotDy ?? 0)}
        scale={SCALE}
        cam={effCam(cam, t)}
        enterX={enter.x}
        enterO={enter.o}
        pose={pose}
        face={face}
        words={WORDS_X}
        frame={gFrame}
      />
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
          <div style={{fontSize: 64, fontWeight: 900, color: V3.amber, letterSpacing: 4, lineHeight: 1.1}}>
            AKSARAPIKIR
          </div>
          <div style={{marginTop: 12, fontSize: 30, fontWeight: 700, color: 'white', letterSpacing: 4}}>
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

export const BlackBoxThinking: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const t = frame / fps;

  const current =
    CAPTIONS.find((c) => t >= c.start && t < c.end) ?? CAPTIONS[CAPTIONS.length - 1];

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
  // End-card hold: caption disembunyikan setelah VO habis (f4111).
  const showCaption = frame < VO_FRAMES;

  return (
    <AbsoluteFill style={{backgroundColor: BG, fontFamily: FONT_STACK, overflow: 'hidden'}}>
      <Audio src={staticFile('black-box-voiceover-f33.mp3')} />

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

export const BLACKBOX_TOTAL = TOTAL;
export const BLACKBOX_FRAMES = 4156;
