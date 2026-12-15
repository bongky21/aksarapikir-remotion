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
import {
  BabbageBoardV3,
  EniacDeskSetV3,
  TuringPapersV3,
  VacuumVsTransistorV3,
} from './stickman/environment/PropsV3';
import {eInOut, eOut, keysObj, lerp, noise, prog} from './stickman/motion/ease';
import {C, FONT, FPS} from './stickman/styles/palette';
import {V3} from './stickman/styles/paletteV3';
import {MascotTunas} from './mascot/MascotTunas';
import type {TunasExprName, TunasFaceVals, Word} from './mascot/expressions';
import {tunasEmotionTransition} from './mascot/expressions';
import type {TunasPose} from './mascot/poses';
import {celebrate, idle, mixPose, present, read, sit} from './mascot/poses';
import {BEATS, CAPTIONS, COUNTER_CHIP, DISPLAY_LABEL, TOTAL} from './data-maskot';
import {WORDS_M} from './data-maskot-words';

/*
 * MaskotSejarahKomputer — re-stage video sejarah komputer v3 dengan
 * Maskot Tunas sebagai karakter (BUKAN swap 1:1 stickman -> maskot).
 * 8 beat di atas data v3 yang sama (TOTAL 65.45s): HOOK, BABBAGE, TURING,
 * ENIAC, TRANSISTOR, ALTAIR, PAYOFF, PENUTUP. Naskah, VO, word timestamps,
 * background 4 lapis, caption, Counter, dan transisi dipakai ulang dari v3.
 *
 * Perbedaan kunci vs v3:
 *   - Maskot dirender sebagai overlay HTML (MascotTunas = <svg> absolut),
 *     BUKAN di dalam <svg> world Camera2D. Posisi layar dihitung dengan
 *     rumus kamera yang sama (world -> screen, depth 1) + handheld noise
 *     yang sama, jadi maskot bergerak persis mengikuti kamera & props.
 *   - Skala normal maskot 2.0 (tinggi 1040 world px ~58% frame @zoom 1.15);
 *     2.2 akan mendorong daun melewati beat label di zoom 1.15.
 *   - Buku amber = panggung tetap maskot (bagian dari rig, selalu ada).
 *   - Aksi yang tidak bisa dilakukan maskot diganti per staging-plan.md:
 *     walk-in -> lompatan, menunjuk jari -> pensil, mengetik -> duduk +
 *     tombol besar, hitung jari -> lampu panel / transistor jatuh ke
 *     kantong + lompatan, pegang buku -> buku kecil di pangkuan.
 *   - Pose `sit` hanya dipakai lewat CUT (masuk beat sudah duduk, atau
 *     lompatan mendarat tepat di frame cut) — transisi berdiri->duduk
 *     belum diuji geraknya.
 */

const BG = V3.navy;
const SCALE = 2.0; // skala normal maskot (lihat catatan di atas)
const EMPHASIZED = Easing.bezier(0.05, 0.7, 0.1, 1);
const EXPO_OUT = Easing.out(Easing.exp);

const F = (s: number) => Math.round(s * 30);
const SCENES = BEATS.map((b) => ({label: b.label, from: F(b.start), len: F(b.end) - F(b.start)}));

/** R8: satu gaya transisi untuk seluruh video — 18f slide-in dari kanan + fade. */
const useEnter = (frame: number) => {
  const k = prog(frame, 0, 18, EMPHASIZED);
  return {x: (1 - k) * 80, o: k};
};

/** Keyword slam anchor: kata keyword - 4 frame (R1). */
const normWord = (w: string) => w.toLowerCase().replace(/[^a-z0-9]/g, '');
const keywordImpactFrame = (unitText: string, unitStart: number): number => {
  const toks = unitText.trim().split(/\s+/);
  const anchor = toks.some((t) => normWord(t) === 'ton') ? 'ton' : toks[toks.length - 1] ?? '';
  const w = WORDS_M.find((wd) => normWord(wd.word) === normWord(anchor) && wd.start >= unitStart - 0.5);
  return w ? Math.round(w.start * FPS) - 4 : Math.round(unitStart * FPS);
};

/**
 * Kamera efektif (dengan handheld noise) — rumus SAMA seperti Camera2D
 * (handheld 0.4), dipakai untuk menaruh maskot (overlay HTML) di posisi
 * layar yang persis sama dengan dunia kamera.
 */
const effCam = (cam: Cam, t: number): Cam => ({
  x: cam.x + (noise(t * 0.7, 1) * 7 * 0.4) / cam.zoom,
  y: cam.y + (noise(t * 0.6, 2) * 6 * 0.4) / cam.zoom,
  zoom: cam.zoom,
  rot: cam.rot + noise(t * 0.5, 3) * 0.35 * 0.4,
});

/** World (wx, wy) -> layar, depth 1. */
const w2s = (wx: number, wy: number, cam: Cam): [number, number] => [
  576 + (wx - cam.x) * cam.zoom,
  1024 + (wy - cam.y) * cam.zoom,
];

/**
 * Maskot di dalam dunia kamera: (wx, wy) = titik tengah bawah buku
 * (koordinat world), diskala dengan zoom kamera, digeser enter transition.
 */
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
  // wy = permukaan tempat buku BERDIRI: dasar buku yang digambar ada di
  // viewBox y=506 (bukan 520), jadi anchor digeser +14*scale supaya buku
  // benar-benar menapak, bukan melayang 14*scale di atas permukaan.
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

/** "!" — emote seru (tidak ada di Emotes.tsx, dibuat inline mengikuti pola QuestionMark). */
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

/** Hook: Tunas melompat masuk dari kiri bawah (3 lompatan kecil), mendarat
 * di atas buku di tengah bawah frame; surprised -> happy di frame 50. */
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
  const face = tunasEmotionTransition(frame, FPS, 'surprised', 'happy', 50);
  const cam = keysObj(frame, [
    [0, {x: -300, y: 32, zoom: 1.05, rot: 0}],
    [SCENES[0].len, {x: -40, y: 32, zoom: 1.15, rot: 0}],
  ]);
  const enter = useEnter(frame);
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
        words={WORDS_M}
        frame={gFrame}
      />
    </AbsoluteFill>
  );
};

/** Beat 1: Babbage — papan monumental di lantai, Tunas kecil di depannya
 * menunjuk pakai pensil. Punch-in kecil di detik 10 (lokal 18-42). */
const BabbageScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const tg = gFrame / FPS;
  const pose = present(idle(tg), prog(frame, 14, 38, eOut));
  const face = tunasEmotionTransition(frame, FPS, 'thinking', 'happy', 251);
  const boardX = interpolate(frame, [6, 17], [100, 0], {
    easing: EMPHASIZED,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const boardArc = Math.sin(prog(frame, 6, 17, EMPHASIZED) * Math.PI) * 15;
  const boardO = interpolate(frame, [6, 17], [0, 1], {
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
            <g transform={`translate(${boardX} ${boardArc})`} opacity={boardO}>
              <BabbageBoardV3 x={200} y={FLOOR - 260} w={620} h={620} />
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
        words={WORDS_M}
        frame={gFrame}
      />
    </AbsoluteFill>
  );
};

/** Beat 2: Turing — kertas "1936" raksasa (1.3x v3), Tunas melompat masuk
 * dari kanan dan membaca dari bawah (kepala mendongak). */
const TuringScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const tg = gFrame / FPS;
  // Lompatan masuk DI TEMPAT (bukan lintas frame): hop horizontal 700->230
  // gagal — kamera mulai di x=-100 sehingga maskot tertahan di luar frame
  // kanan sampai ~lokal 100. Di sini Tunas sudah di posisi akhir dan melompat
  // 2x di tempat selama 0-70f; transisi R8 18f yang mengantarnya masuk.
  const hopP = prog(frame, 0, 70, (v) => v);
  const wx = 230;
  const wy = FLOOR - (frame < 70 ? Math.abs(Math.sin(hopP * Math.PI * 2)) * 30 : 0);
  const base = idle(tg);
  const pose =
    frame >= 115 ? {...read(base, prog(frame, 115, 140, eInOut)), headTilt: -6, lookY: -0.4} : base;
  const face =
    frame < 145
      ? tunasEmotionTransition(frame, FPS, 'thinking', 'curious', 110)
      : tunasEmotionTransition(frame, FPS, 'curious', 'happy', 145);
  const paperX = interpolate(frame, [6, 17], [-100, 0], {
    easing: EMPHASIZED,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const paperO = interpolate(frame, [6, 17], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // Kamera HAMPIR diam (30->40): kamera v3 (-100->40) mendorong maskot
  // yang lebar (buku 590px) keluar frame kanan selama ~lokal 140 pertama.
  // Gerak beat ini dibawa slide-in kertas + lompatan maskot, bukan pan kamera.
  const cam = keysObj(frame, [
    [0, {x: 30, y: 32, zoom: 1.15, rot: 0}],
    [SCENES[2].len, {x: 40, y: 32, zoom: 1.15, rot: 0}],
  ]);
  const enter = useEnter(frame);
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
            <g transform={`translate(${paperX} 0)`} opacity={paperO}>
              <TuringPapersV3 x={-240} y={60} w={430} h={546} />
            </g>
          </Layer>
        </g>
      </Camera2D>
      <MascotInWorld
        wx={wx}
        wy={wy}
        scale={1.8}
        cam={effCam(cam, t)}
        enterX={enter.x}
        enterO={enter.o}
        pose={pose}
        face={face}
        words={WORDS_M}
        frame={gFrame}
      />
    </AbsoluteFill>
  );
};

/** Beat 3: ENIAC — Tunas duduk (CUT, sudah duduk dari frame 0 beat) di atas
 * meja di depan monitor; Counter "27 TON" panel 871 / count 889-934 / slam 934. */
const GEAR_FRAME = 871;
const COUNT_START = 889;
const COUNT_END = 934;
const SLAM_FRAME = 934;

const EniacScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const tg = gFrame / FPS;
  // Lompatan kecil di tempat tepat saat slam 934 (lokal 144).
  const sitPose = sit(tg);
  const hop = frame >= 144 && frame < 162 ? 16 * Math.sin((Math.PI * prog(frame, 144, 162)) / 1) : 0;
  const pose = {...sitPose, bob: sitPose.bob - hop};
  const face =
    frame < 144
      ? tunasEmotionTransition(frame, FPS, 'neutral', 'surprised', 99)
      : tunasEmotionTransition(frame, FPS, 'surprised', 'happy', 144);
  const cam = keysObj(frame, [
    [0, {x: 100, y: 70, zoom: 1.1, rot: 0}],
    [89, {x: 100, y: 70, zoom: 1.2, rot: 0}],
    [SCENES[3].len, {x: 100, y: 70, zoom: 1.25, rot: 0}],
  ]);
  const enter = useEnter(frame);
  // R4 Counter: 0 -> 27 over 45f, ease 1-(1-p)^2.2, tabular-nums, id-ID.
  const countP = Math.max(0, Math.min(1, (gFrame - COUNT_START) / (COUNT_END - COUNT_START)));
  const countVal = Math.round(27 * (1 - Math.pow(1 - countP, 2.2)));
  const panelK = prog(gFrame, GEAR_FRAME, GEAR_FRAME + 18, EMPHASIZED);
  const landPunch =
    gFrame < COUNT_END
      ? 1
      : interpolate(gFrame, [COUNT_END, COUNT_END + 3, COUNT_END + 8], [1, 1.08, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
  const tonScale =
    gFrame < SLAM_FRAME - 7
      ? 0
      : interpolate(gFrame, [SLAM_FRAME - 7, SLAM_FRAME, SLAM_FRAME + 10], [1.6, 0.96, 1], {
          easing: EXPO_OUT,
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
  const tonO =
    gFrame < SLAM_FRAME - 7
      ? 0
      : interpolate(gFrame, [SLAM_FRAME - 7, SLAM_FRAME - 3], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
  // Tombol besar di meja (aksi ganti mengetik): ditekan saat "ENIAC nyala."
  const pressK = Math.sin(Math.PI * prog(frame, 12, 24, eInOut));
  const qK = popK(frame, 207, 8); // "!" di "Gila, ya?" (lokal 207)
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
            <EniacDeskSetV3 x={335} w={450} top={311} monitorX={365} screen="eniac" />
            {/* tombol besar di meja */}
            <g transform={`translate(200 96) scale(${1 - 0.12 * pressK})`}>
              <circle r={26} fill={V3.amber} stroke={C.ink} strokeWidth={3} />
              <circle r={26} fill={V3.amber} opacity={0.35 * pressK} />
              <circle r={10} fill={C.ink} opacity={0.6} />
            </g>
          </Layer>
        </g>
      </Camera2D>
      <MascotInWorld
        wx={365}
        wy={FLOOR - 311}
        scale={1.2}
        cam={effCam(cam, t)}
        enterX={enter.x}
        enterO={enter.o}
        pose={pose}
        face={face}
        words={WORDS_M}
        frame={gFrame}
      />
      {/* R4 Counter overlay (HTML): "27 TON", kiri atas, clear dari kepala Tunas */}
      <div
        style={{
          position: 'absolute',
          left: 76,
          top: 250,
          transform: `translateY(${(1 - panelK) * 40}px)`,
          opacity: panelK,
          textAlign: 'left',
        }}
      >
        <div
          style={{
            fontSize: 32,
            fontWeight: 700,
            color: C.bone,
            letterSpacing: 6,
            textShadow:
              '-3px 0 0 #000, 3px 0 0 #000, 0 -3px 0 #000, 0 3px 0 #000, -3px -3px 0 #000, 3px 3px 0 #000, -3px 3px 0 #000, 3px -3px 0 #000',
          }}
        >
          BERATNYA
        </div>
        <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 24}}>
          <span
            style={{
              fontSize: 130,
              fontWeight: 900,
              color: '#FFFF00',
              fontVariantNumeric: 'tabular-nums',
              lineHeight: 1,
              transform: `scale(${landPunch})`,
              display: 'inline-block',
              textShadow:
                '-3px 0 0 #000, 3px 0 0 #000, 0 -3px 0 #000, 0 3px 0 #000, -3px -3px 0 #000, 3px 3px 0 #000, -3px 3px 0 #000, 3px -3px 0 #000',
            }}
          >
            {countVal.toLocaleString('id-ID')}
          </span>
          <span
            style={{
              fontSize: 95,
              fontWeight: 900,
              color: 'white',
              transform: `scale(${tonScale})`,
              display: 'inline-block',
              opacity: tonO,
              textShadow:
                '-3px 0 0 #000, 3px 0 0 #000, 0 -3px 0 #000, 0 3px 0 #000, -3px -3px 0 #000, 3px 3px 0 #000, -3px 3px 0 #000, 3px -3px 0 #000',
            }}
          >
            TON
          </span>
        </div>
      </div>
      <svg width={1152} height={2048} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
        <g transform="translate(907 205)">
          <ExclaimEmote x={0} y={0} k={qK} size={84} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** Beat 4: transistor — gag skala: tabung vakum raksasa vs transistor kecil,
 * Tunas di tengah membandingkan (kepala menoleh kiri-kanan, pensil menunjuk). */
const TransistorScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const tg = gFrame / FPS;
  const base = idle(tg);
  const pose: TunasPose = {
    ...base,
    pencilAngle: 135 * prog(frame, 8, 32, eOut),
    lookX: 0.55 * Math.sin((frame / 30) * 1.1),
  };
  const face = tunasEmotionTransition(frame, FPS, 'curious', 'happy', 138);
  const cam = keysObj(frame, [
    [0, {x: -40, y: 32, zoom: 1.15, rot: 0}],
    [SCENES[4].len, {x: -40, y: 32, zoom: 1.15, rot: 0}],
  ]);
  const enter = useEnter(frame);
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
            {/* PropsV3 digambar relatif terhadap world y=0 (bukan FLOOR):
                tanpa geseran, tag "TABUNG VAKUM"/"TRANSISTOR" mendarat tepat
                di ketinggian kepala maskot dan tertutup. Turun 280 supaya
                tag bersih dari kepala; alas tabung/transistor bersembunyi
                di balik buku maskot (terbaca sebagai berdiri di belakang).
                D2 fix (2026-11-21): label lama di-OVERLAY chip lebih lebar
                di bawah (PropsV3 tidak diubah: teks 26px = 234px, lebih
                lebar dari chip 210px sehingga "T"/"M" keluar chip). Grup
                TIDAK digeser (x tetap 140 — geser kiri sempat dicoba dan
                malah menutup huruf "T" label TRANSISTOR oleh maskot). */}
            <g transform="translate(0 280)">
              <VacuumVsTransistorV3 x={140} y={FLOOR} />
              {/* chip pengganti: 250px + font 24px (teks 216px, margin
                  ~17px tiap sisi), posisi & warna SAMA persis dengan label
                  lama sehingga menutupnya penuh (teks lama 234px < 250px,
                  chip lama 210px < 250px). Pusat label: tube x-190 = -50,
                  tag y -260. */}
              <g transform="translate(-50 -260)">
                <rect x={-125} y={-22} width={250} height={44} rx={6} fill={V3.sage} stroke={C.ink} strokeWidth={2.5} />
                <text x={0} y={8} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill={C.ink}>
                  TABUNG VAKUM
                </text>
              </g>
            </g>
          </Layer>
        </g>
      </Camera2D>
      <MascotInWorld
        wx={140}
        wy={FLOOR}
        scale={SCALE}
        cam={effCam(cam, t)}
        enterX={enter.x}
        enterO={enter.o}
        pose={pose}
        face={face}
        words={WORDS_M}
        frame={gFrame}
      />
    </AbsoluteFill>
  );
};

/** Beat 5: Altair — Tunas melompat naik ke atas kit (mendarat lokal 30, CUT
 * ke sit), 5 lampu panel menyala stagger saat "Kit rakitan." (lokal 87-107),
 * buku kecil muncul di pangkuan di re-hook lokal 108; R11 stillness 15f akhir. */
const AltairScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const tg = gFrame / FPS;
  const hopP = prog(frame, 0, 30, (v) => v);
  const wx = frame < 30 ? lerp(-150, 290, hopP) : 290;
  const wy =
    frame < 30
      ? FLOOR - 311 * hopP - Math.abs(Math.sin(hopP * Math.PI * 2)) * 30
      : FLOOR - 311;
  let pose: TunasPose;
  if (frame < 30) {
    pose = idle(tg);
  } else if (frame < 90) {
    pose = sit(tg);
  } else {
    pose = {...sit(tg), headTilt: 6, lookY: 0.4};
  }
  const face = tunasEmotionTransition(frame, FPS, 'happy', 'proud', 169);
  const cam = keysObj(frame, [
    [0, {x: 0, y: 32, zoom: 1.0, rot: 0}],
    [150, {x: 20, y: 32, zoom: 1.1, rot: 0}],
    [SCENES[5].len, {x: 20, y: 32, zoom: 1.1, rot: 0}],
  ]);
  const enter = useEnter(frame);
  const eff = effCam(cam, t);
  // D3 fix (2026-11-21): buku kecil DIPEgang di pangkuan, bukan di dada.
  // Anchor lama (280,-50) mendarat di dada maskot. Titik tengah kedua
  // tangan pose `sit` (IK (170,414)/(216,414) + lean 6° + bob 56) =
  // viewBox (196,469) -> world (285,54); buku 130x80 digantung 24 unit
  // di atas titik itu (pusat svg di (285,30)) supaya tepi bawah buku
  // tepat menyentuh telapak tangan — pensil tetap di tangan kanan di
  // balik buku. Buku muncul di re-hook 108.
  const bookK = prog(frame, 90, 108, eOut);
  const [bookX, bookY] = w2s(285, 30, eff);
  return (
    <AbsoluteFill>
      <Camera2D cam={cam} t={t} handheld={0.4} background={BG}>
        <g transform={`translate(${enter.x} 0)`} opacity={enter.o}>
          <Layer depth={0.2}>
            <Background4Layer
              t={t}
              seed={83}
              carrier={{cx: 0, cy: -80, rx: 430, ry: 540, rot: 5, tone: 'cream'}}
              gapX={-200}
              gapHalf={230}
            />
          </Layer>
          <Layer depth={1}>
            <EniacDeskSetV3 x={280} w={520} top={311} monitorX={340} screen="house" />
            {/* rak kecil di kiri meja: 5 lampu VERTIKAL di menara, semuanya
                di atas tepi atas buku maskot (y=-26) supaya tidak tertutup
                buku — lampu horizontal lama (y=79) tersembunyi di balik buku.
                Menyala satu-per-satu saat "Kit rakitan." (lokal 87 + i*5) */}
            <g>
              <rect x={52} y={-140} width={116} height={249} rx={6} fill={V3.steel} stroke={C.ink} strokeWidth={3} />
              <line x1={52} y1={-110} x2={168} y2={-110} stroke={C.ink} strokeWidth={2} opacity={0.4} />
              {Array.from({length: 5}, (_, i) => {
                const on = frame >= 87 + i * 5;
                const ly = -122 + i * 22;
                return (
                  <g key={i} transform={`translate(110 ${ly})`}>
                    {on ? <circle r={13} fill={V3.amber} opacity={0.3} /> : null}
                    <circle r={8} fill={on ? V3.amber : '#3A4A6B'} stroke={C.ink} strokeWidth={2.5} />
                    {on ? <circle r={3} fill="#FFFF00" /> : null}
                  </g>
                );
              })}
            </g>
          </Layer>
        </g>
      </Camera2D>
      <MascotInWorld
        wx={wx}
        wy={wy}
        scale={1.5}
        cam={eff}
        enterX={enter.x}
        enterO={enter.o}
        pose={pose}
        face={face}
        words={WORDS_M}
        frame={gFrame}
      />
      <svg
        width={130}
        height={80}
        style={{
          position: 'absolute',
          left: bookX - 65 + enter.x * eff.zoom,
          top: bookY - 40,
          opacity: bookK * enter.o,
          transform: `scale(${0.6 + 0.4 * bookK})`,
          transformOrigin: 'center',
          overflow: 'visible',
        }}
      >
        <path
          d="M 8 18 Q 65 6 122 18 L 122 62 Q 65 50 8 62 Z"
          fill={V3.amber}
          stroke={C.ink}
          strokeWidth={3}
          strokeLinejoin="round"
        />
        <path d="M 12 22 Q 62 12 62 32 L 62 56 Q 62 34 12 56 Z" fill={V3.cream} stroke={C.ink} strokeWidth={2} />
        <path d="M 118 22 Q 68 12 68 32 L 68 56 Q 68 34 118 56 Z" fill={V3.cream} stroke={C.ink} strokeWidth={2} />
        <line x1={65} y1={18} x2={65} y2={58} stroke={C.ink} strokeWidth={2.5} />
      </svg>
    </AbsoluteFill>
  );
};

/** Quote panel — versi maskot: lebih kecil dari v3 (lebar 460) supaya daun
 * kiri maskot tidak masuk ke area panel; PAYOFF fade-in, PENUTUP hold. */
const QuotePanel: React.FC<{panelO: number; line0: number; line1: number; srcO: number}> = ({
  panelO,
  line0,
  line1,
  srcO,
}) => (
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
      27 TON MUAT
    </div>
    <div
      style={{
        opacity: line1,
        transform: `translateY(${(1 - line1) * 30}px)`,
        fontSize: 38,
        fontWeight: 900,
        color: '#FFFF00',
        lineHeight: 1.15,
      }}
    >
      DI KANTONG LO.
    </div>
    <div style={{opacity: srcO, marginTop: 14, fontSize: 22, color: '#8A8A8A', letterSpacing: 4}}>
      — SEJARAH KOMPUTER
    </div>
  </div>
);

/** Warna denim saku celana (D1 fix) — tidak ada di palet V3. */
const DENIM = '#4A6B9C';
const DENIM_DARK = '#3A5578';
const DENIM_LIGHT = '#5B7FB5';

/** PAYOFF: transistor-transistor kecil jatuh ke kantong (stagger, lokal
 * 152-217) sementara Tunas melompat sekali per transistor; cheer di lokal
 * 279; quote panel fade-in lokal 313; bulb pop lokal 47. */
const PayoffScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const tg = gFrame / FPS;
  let pose: TunasPose = idle(tg);
  if (frame >= 152 && frame < 279) {
    pose = {...pose, bob: -16 * Math.abs(Math.sin((Math.PI * (frame - 152)) / 13))};
  }
  if (frame >= 279) {
    pose = mixPose(pose, celebrate(tg), prog(frame, 279, 299, eInOut));
  }
  const face =
    frame < 279
      ? tunasEmotionTransition(frame, FPS, 'happy', 'curious', 152)
      : tunasEmotionTransition(frame, FPS, 'curious', 'proud', 279);
  const cam = keysObj(frame, [
    [0, {x: 60, y: 32, zoom: 1.15, rot: 0}],
    [SCENES[6].len, {x: 60, y: 32, zoom: 1.05, rot: 0}],
  ]);
  const enter = useEnter(frame);
  const panelO = interpolate(frame, [313, 321], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const line0 = prog(frame, 318, 330, eOut);
  const line1 = prog(frame, 322, 334, eOut);
  const srcO = interpolate(frame, [346, 355], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const bulbK = popK(frame, 47, 8);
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
            {/* D1 fix (2026-11-21): kantong digambar ulang sebagai SAKU
                CELANA jeans — panel denim + ban pinggang + kancing kuningan
                + bukaan oval gelap + jahitan + paku keling — bukan lagi
                karung abu-abu yang terbaca sebagai bin/ember. 12 transistor
                kecil berjatuhan masuk lewat bukaan (stagger 6f, lokal
                152-218): yang sudah mendarat TERTUTUP panel depan saku,
                hanya ujung kalengnya yang mengintip dari bukaan — visual
                "ribuan dijejelin", tanpa angka baru di layar. */}
            <g transform="translate(-280 0)">
              {/* panel denim */}
              <rect x={-180} y={100} width={360} height={320} rx={16} fill={DENIM} stroke={C.ink} strokeWidth={3} />
              {/* ban pinggang + kancing */}
              <path
                d="M -164 100 H 164 Q 180 100 180 116 V 144 H -180 V 116 Q -180 100 -164 100 Z"
                fill={DENIM_DARK}
                stroke={C.ink}
                strokeWidth={3}
              />
              <line x1={-168} y1={136} x2={168} y2={136} stroke={V3.cream} strokeWidth={2} strokeDasharray="8 6" opacity={0.7} />
              <circle cx={0} cy={122} r={11} fill={V3.amber} stroke={C.ink} strokeWidth={2.5} />
              <circle cx={0} cy={122} r={4} fill={C.ink} opacity={0.55} />
              {/* bukaan saku (interior gelap) */}
              <ellipse cx={0} cy={195} rx={140} ry={26} fill={V3.navy} stroke={C.ink} strokeWidth={3} />
              {/* transistor jatuh — digambar SEBELUM panel depan supaya yang
                  sudah masuk tertutup panel (tenggelam), bukan menempel di depan */}
              {Array.from({length: 12}, (_, i) => {
                const dropStart = 152 + i * 6;
                if (frame < dropStart) return null;
                const p = prog(frame, dropStart, dropStart + 13, (v) => v * v);
                const y = lerp(-140, 232 + (i % 4) * 14, p);
                const x = -126 + i * 23;
                return (
                  <g key={i} transform={`translate(${x} ${y}) rotate(${i % 2 === 0 ? 8 : -8}) scale(0.72)`}>
                    <rect x={-22} y={-75} width={44} height={55} fill={V3.steelLight} stroke={C.ink} strokeWidth={2.5} />
                    <ellipse cx={0} cy={-75} rx={22} ry={6} fill={V3.steel} stroke={C.ink} strokeWidth={2.5} />
                    <circle cx={0} cy={-75} r={5} fill={V3.amber} stroke={C.ink} strokeWidth={2} />
                    {[-14, 0, 14].map((px) => (
                      <line key={px} x1={px} y1={-20} x2={px} y2={-5} stroke={V3.steel} strokeWidth={4} strokeLinecap="round" />
                    ))}
                  </g>
                );
              })}
              {/* panel depan saku — menutup transistor yang sudah tenggelam */}
              <path
                d="M -150 210 L 150 210 L 150 375 Q 150 420 105 420 L -105 420 Q -150 420 -150 375 Z"
                fill={DENIM_LIGHT}
                stroke={C.ink}
                strokeWidth={3}
                strokeLinejoin="round"
              />
              {/* jahitan: sekeliling panel depan + busur bawah bukaan */}
              <path
                d="M -138 222 L 138 222 L 138 372 Q 138 408 108 408 L -108 408 Q -138 408 -138 372 Z"
                fill="none"
                stroke={V3.cream}
                strokeWidth={2.5}
                strokeDasharray="8 8"
                opacity={0.7}
              />
              <path d="M -132 218 Q 0 248 132 218" fill="none" stroke={V3.cream} strokeWidth={2.5} strokeDasharray="8 8" opacity={0.7} />
              {/* paku keling kuningan di sudut bukaan */}
              <circle cx={-140} cy={216} r={7} fill={V3.amber} stroke={C.ink} strokeWidth={2.5} />
              <circle cx={140} cy={216} r={7} fill={V3.amber} stroke={C.ink} strokeWidth={2.5} />
            </g>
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
        words={WORDS_M}
        frame={gFrame}
      />
      <QuotePanel panelO={panelO} line0={line0} line1={line1} srcO={srcO} />
      <svg width={1152} height={2048} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
        <g transform="translate(1080 320)">
          <BulbEmote x={0} y={0} k={bulbK} size={110} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** PENUTUP: cheer hold + quote panel HOLD dari payoff (tanpa restage);
 * "?" pop di lokal 10; end-card hold 1,5 dtk. */
const ClosingScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const tg = gFrame / FPS;
  const pose = celebrate(tg);
  const cam = keysObj(frame, [
    [0, {x: 60, y: 32, zoom: 1.05, rot: 0}],
    [SCENES[7].len, {x: 60, y: 32, zoom: 1.0, rot: 0}],
  ]);
  const enter = useEnter(frame);
  const qK = popK(frame, 10, 8);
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
        expression="proud"
        words={WORDS_M}
        frame={gFrame}
      />
      <QuotePanel panelO={1} line0={1} line1={1} srcO={1} />
      <svg width={1152} height={2048} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
        <g transform="translate(1080 320)">
          <BulbEmote x={0} y={0} k={1} size={110} />
        </g>
        <g transform="translate(330 195)">
          <QuestionEmote x={0} y={0} k={qK} size={96} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

const SCENE_COMPONENTS = [HookScene, BabbageScene, TuringScene, EniacScene, TransistorScene, AltairScene, PayoffScene, ClosingScene];

const OUTLINE =
  '-3px 0 0 #000, 3px 0 0 #000, 0 -3px 0 #000, 0 3px 0 #000, -3px -3px 0 #000, 3px 3px 0 #000, -3px 3px 0 #000, 3px -3px 0 #000';
const FONT_STACK = '"DejaVu Sans", "Liberation Sans", Arial, sans-serif';

export const MaskotSejarahKomputer: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const t = frame / fps;

  const current =
    CAPTIONS.find((c) => t >= c.start && t < c.end) ?? CAPTIONS[CAPTIONS.length - 1];
  const beat = BEATS.find((b) => t >= b.start && t < b.end) ?? BEATS[BEATS.length - 1];
  const beatStartFrame = F(beat.start);
  const labelK = prog(frame - beatStartFrame, 0, 13, EMPHASIZED);

  // Caption pop: normal units slide up + settle; keyword units slam 3-4f sebelum kata keyword.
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
    const impact = keywordImpactFrame(current.text, current.start);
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
      <Audio src={staticFile('sk-voiceover-f33-v3.mp3')} />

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

      {/* Beat label + on-screen counter, never spoken enumeration. */}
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
        {COUNTER_CHIP[beat.label] ? (
          <div
            style={{
              backgroundColor: '#E8A82C',
              color: '#1F2A44',
              padding: '16px 20px',
              fontSize: 42,
              fontWeight: 900,
              lineHeight: 1.2,
            }}
          >
            {COUNTER_CHIP[beat.label]}
          </div>
        ) : null}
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

export const MASKOT_TOTAL = TOTAL;
export const MASKOT_FRAMES = Math.round(TOTAL * 30);
