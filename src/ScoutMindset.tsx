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
import {BEATS, CAPTIONS, KEYWORD_IMPACTS, TOTAL, VO_FRAMES} from './data-scout-mindset';
import {WORDS_S} from './data-scout-mindset-words';

/*
 * The Scout Mindset (Julia Galef) — FB Pro, 6 Des 2026.
 * VO f33 124,33 dtk (3730f) + hold end-card 45f = 3775f / 125,83 dtk.
 * (v2 re-render 6 Des 2026: seg06 +1 kalimat jembatan Picquart→Callahan, 304 kata.)
 * 8 beat: HOOK, BEAT 1-5, PAYOFF, CTA (+ end card di dalam scene CTA).
 * Video ke-2 terpanjang di seri ini (125,83 dtk; terpanjang Black Box 138,5 dtk)
 * — risiko retensi di Beat 4 dicatat di evaluasi R8.
 * Visual murni kode (rig SVG + bentuk flat), pola Bullying Malang.
 *
 * Keputusan yang dijaga (Kira LULUS V2 + Sinta, perbaikan masuk naskah):
 *   - Kal. 29 Sinta: "Dua alat dari Galef: jurnal kejutan, dan tulis
 *     persen keyakinan lo." (tanpa penomoran di VO; varian Kira
 *     "Alat dari Galef" TIDAK dipakai).
 *   - "Picquart" diucapkan "pi-KAR" (cek di listening test).
 *   - Buku = buku yang dibahas: judul THE SCOUT MINDSET, tahun 2021,
 *     penulis JULIA GALEF; nomor halaman 1-5 di beat bernomor.
 *   - Aksi draf yang TIDAK ada di rig (R8.4, di-staging ulang):
 *     "mengangkat dua tangan seperti neraca" -> pose present;
 *     "memegang surat, tangan gemetar" -> pose read + panel BUKTI > BENCI
 *     (tidak ada prop surat di rig); "tangan melindungi mata dari
 *     matahari" -> pose present; "menunjuk benteng/peta" -> pose present
 *     (tidak ada prop benteng/peta — metafora dibawa panel).
 *   - Camera punch SATU kali (R8.7): awal BEAT 4 (f1865 global, ~53%),
 *     12-18f (zoom 1.08->1.22) — penanda transisi Picquart -> Callahan,
 *     titik "cliff" yang disorot Sinta.
 *   - Keyword slam 4f SEBELUM kata: PEMBENARAN f90, PETANYA f1828,
 *     PERSEN? f2877.
 *   - Panel panjang dipecah (R8.5): payoff 2 baris, closing 2 baris,
 *     beat 4 panel + sub (bukan satu baris 36 karakter).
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
  bookCfg?: {title: string[]; year: string; author: string};
};

const VISUALS: BeatVisual[] = [
  {
    // HOOK — dua kartu ("Padahal" f52 global -> lokal 52); slam PEMBENARAN f90
    pose: 'present', face: 'curious', book: 'open', seed: 13, tone: 'cream', slamLocal: 90,
    bookCfg: {title: ['THE SCOUT', 'MINDSET'], year: '2021', author: 'JULIA GALEF'},
    panels: [
      {text: 'CARI KEBENARAN', sub: 'OTAK LO: TENTARA ATAU PRAMUKA?', at: 10, top: 250, fontSize: 44},
      {text: 'ATAU PEMBENARAN?', at: 52, top: 390, fontSize: 44},
    ],
  },
  {
    // BEAT 1
    pose: 'present', face: 'thinking', faceTo: 'curious', faceAt: 200, book: 'open', page: '1', counter: '1/5',
    seed: 29, tone: 'sage',
    bookCfg: {title: ['THE SCOUT', 'MINDSET'], year: '2021', author: 'JULIA GALEF'},
    panels: [{text: 'TENTARA = BELA KEYAKINAN', sub: 'PRAMUKA = GAMBAR PETA', at: 10, top: 250, fontSize: 40}],
  },
  {
    // BEAT 2
    pose: 'present', face: 'thinking', faceTo: 'worried', faceAt: 200, book: 'open', page: '2', counter: '2/5',
    seed: 41, tone: 'cream',
    bookCfg: {title: ['THE SCOUT', 'MINDSET'], year: '2021', author: 'JULIA GALEF'},
    panels: [{text: 'PINTAR ≠ OBJEKTIF', sub: 'PINTAR MALAH MAKIN PANDAI BELA DIRI', at: 10, top: 250, fontSize: 40}],
  },
  {
    // BEAT 3 — slam PETANYA f1828 global -> lokal 568
    pose: 'read', face: 'worried', faceTo: 'proud', faceAt: 568, book: 'open', page: '3', counter: '3/5',
    seed: 53, tone: 'sage', slamLocal: 568,
    bookCfg: {title: ['THE SCOUT', 'MINDSET'], year: '2021', author: 'JULIA GALEF'},
    panels: [{text: 'PICQUART • PERWIRA PRANCIS', sub: 'BUKTI > BENCI', at: 10, top: 250, fontSize: 40}],
  },
  {
    // BEAT 4 — CAMERA PUNCH di awal beat (transisi Picquart -> Callahan)
    pose: 'present', face: 'curious', book: 'open', page: '4', counter: '4/5', punch: true, seed: 71, tone: 'cream',
    bookCfg: {title: ['THE SCOUT', 'MINDSET'], year: '2021', author: 'JULIA GALEF'},
    panels: [{text: 'CALLAHAN • RAKIT KARET', sub: 'BERTAHAN BERMINGGU-MINGGU', at: 10, top: 250, fontSize: 40}],
  },
  {
    // BEAT 5 — slam PERSEN? f2877 global -> lokal 459
    pose: 'present', face: 'curious', faceTo: 'happy', faceAt: 459, book: 'open', page: '5', counter: '5/5',
    seed: 89, tone: 'sage', slamLocal: 459,
    bookCfg: {title: ['THE SCOUT', 'MINDSET'], year: '2021', author: 'JULIA GALEF'},
    panels: [{text: 'JURNAL KEJUTAN', sub: 'YAKIN BERAPA PERSEN?', at: 10, top: 250, fontSize: 40}],
  },
  {
    // PAYOFF
    pose: 'present', face: 'proud', book: 'open', seed: 103, tone: 'cream',
    bookCfg: {title: ['THE SCOUT', 'MINDSET'], year: '2021', author: 'JULIA GALEF'},
    panels: [{text: 'PRAMUKA NGGAK SELALU BENER', sub: 'SELALU MAU NGUBAH PETANYA', at: 10, top: 250, fontSize: 40}],
  },
  {
    // CTA + end card (VO habis lokal 205, hold sampai 250)
    pose: 'present', face: 'curious', faceTo: 'happy', faceAt: 100, book: 'open', seed: 127, tone: 'sage',
    endcard: true,
    bookCfg: {title: ['THE SCOUT', 'MINDSET'], year: '2021', author: 'JULIA GALEF'},
    panels: [{text: 'BUKTI APA YANG BIKIN', sub: 'LO BERUBAH PIKIRAN?', at: 10, top: 250, fontSize: 40}],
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
                  title={(v.bookCfg ?? {title: ['AKSARA', 'PIKIR']}).title}
                  year={(v.bookCfg ?? {year: ''}).year}
                  author={(v.bookCfg ?? {author: 'BUKU • PIKIR • CERITA'}).author}
                  authorSize={13}
                  page={v.page}
                  flip={flipK}
                />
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
          words={WORDS_S}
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
            THE SCOUT MINDSET
          </div>
          <div style={{marginTop: 14, fontSize: 36, fontWeight: 900, color: 'white', letterSpacing: 4}}>
            JULIA GALEF • 2021
          </div>
          <div style={{marginTop: 8, fontSize: 24, fontWeight: 700, color: V3.amber, letterSpacing: 3}}>
            AKSARAPIKIR • BUKU • PIKIR • CERITA
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const OUTLINE =
  '-3px 0 0 #000, 3px 0 0 #000, 0 -3px 0 #000, 0 3px 0 #000, -3px -3px 0 #000, 3px 3px 0 #000, -3px 3px 0 #000, 3px -3px 0 #000';
const FONT_STACK = '"DejaVu Sans", "Liberation Sans", Arial, sans-serif';

export const ScoutMindset: React.FC = () => {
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
      <Audio src={staticFile('scout-voiceover-f33.mp3')} />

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

export const SCOUT_TOTAL = TOTAL;
export const SCOUT_FRAMES = 3775;
