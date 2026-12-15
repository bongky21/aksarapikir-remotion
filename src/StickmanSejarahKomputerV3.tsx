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
import {Camera2D, Layer} from './stickman/camera/Camera2D';
import {Background4Layer} from './stickman/background/Background4Layer';
import {FLOOR} from './stickman/environment/Furniture';
import {BulbEmote, QuestionEmote, popK} from './stickman/environment/Emotes';
import {
  BabbageBoardV3,
  ChairV3,
  EniacDeskSetV3,
  TuringPapersV3,
  VacuumVsTransistorV3,
} from './stickman/environment/PropsV3';
import {eInOut, eOut, keysObj, lerp, prog} from './stickman/motion/ease';
import {SAGE_BLAZER_V3} from './stickman/rig/looksV3';
import {emotionTransition, mouthAt} from './stickman/rig/expr';
import {BookPropV3, CountPropV3} from './stickman/rig/propsV3';
import {
  cheer3,
  cheerNarrow3,
  counting3,
  countingLeft3,
  holdBook3,
  idle3,
  mix,
  point3,
  present3,
  thinkingPose3,
  typing3,
  walk3,
  STRIDE3,
} from './stickman/rig/posesV3';
import {StickmanV3, Pt} from './stickman/rig/StickmanV3';
import {seatedAnchorV3} from './stickman/rig/seatV3';
import {C, FPS} from './stickman/styles/palette';
import {V3} from './stickman/styles/paletteV3';
import {BEATS, CAPTIONS, TOTAL} from './data-stickman-komputer-v3';
// v3 wiring (TUGAS 1): WORDS_V3 + audio f33 v3 — mulut & keyword slam pakai
// word timestamp VO v3 asli (135 kata). TOTAL 65.45s = VO 63.95s + hold 1.5s.
import {WORDS_V3} from './data-stickman-komputer-v3-words';

/*
 * StickmanSejarahKomputerV3 — visual remake of the v2 composition.
 * 8 beats on the real v3 data (TOTAL 65.45s): HOOK, BABBAGE, TURING, ENIAC,
 * TRANSISTOR, ALTAIR, PAYOFF (counting -> cheer + quote panel), PENUTUP (cheer hold).
 * Scene boundaries + keyframes are derived from BEATS, so they follow the v3 script:
 *   - Background4Layer in every scene (radial base, grain, drifting dots, vignette,
 *     cream carrier, floor line that stops at the silhouette, lower-half seam)
 *   - StickmanV3 rig (Duolingo proportions, pill eyes, no brows) at SCALE 2.6 —
 *     subject 50-70% of the frame (v2 was ~15%)
 *   - Built props (Babbage board, ENIAC desk set, tube-vs-transistor, Turing paper)
 *   - Varied staging per scene (walk-in wide / contraption close / change medium /
 *     throughput desk / macro comparison / crossing wide / payoff counting->cheer /
 *     penutup cheer hold + quote panel)
 *   - R6: settled elements are PIXEL-STILL — no float/breathing on panels, captions
 *     or props; ambient motion lives only in the background dots + camera drift,
 *     and in the stickman's own idle acting.
 * Chrome changes vs v2 (deliberate, verified against stills): beat label moved up
 * (top 140, font 42) so the bigger character's head clears it; the sliding yellow
 * accent bar at y=320 is REMOVED (it would cut through the character's head).
 * Audio is the v3 voiceover (f33, 63.95s).
 */

const FONT = '"DejaVu Sans", "Liberation Sans", Arial, sans-serif';
const OUTLINE =
  '-3px 0 0 #000, 3px 0 0 #000, 0 -3px 0 #000, 0 3px 0 #000, -3px -3px 0 #000, 3px 3px 0 #000, -3px 3px 0 #000, 3px -3px 0 #000';
const BG = V3.navy;
const SCALE = 2.6;
const EMPHASIZED = Easing.bezier(0.05, 0.7, 0.1, 1);
const BOUNCE = Easing.bezier(0.175, 0.885, 0.32, 1.275);
const EXPO_OUT = Easing.out(Easing.exp);

const F = (s: number) => Math.round(s * 30);
const SCENES = BEATS.map((b) => ({label: b.label, from: F(b.start), len: F(b.end) - F(b.start)}));

/** Ponytail follow-through from head-tilt history (rig Fase 2 recipe). */
const swayFromTilt = (now: number, then: number) =>
  Math.max(-18, Math.min(18, (now - then) * 1.2));

/** R8: one transition style for the whole video — 18f slide-in from the right + fade. */
const useEnter = (frame: number) => {
  const k = prog(frame, 0, 18, EMPHASIZED);
  return {x: (1 - k) * 80, o: k};
};

/** Keyword slam anchor: the keyword word's start minus 4 frames (R1: land 3-4f before the syllable). */
const normWord = (w: string) => w.toLowerCase().replace(/[^a-z0-9]/g, '');
const keywordImpactFrame = (unitText: string, unitStart: number): number => {
  // Keyword unit "27 ton, segede": anchor-nya kata "ton" (31.26s, frame 938),
  // BUKAN kata terakhir unit ("segede", frame 958) — slam harus mendarat 3-4f
  // SEBELUM suku kata "ton" (R1). Unit keyword lain: anchor kata terakhir.
  const toks = unitText.trim().split(/\s+/);
  const anchor = toks.some((t) => normWord(t) === 'ton') ? 'ton' : toks[toks.length - 1] ?? '';
  const w = WORDS_V3.find((wd) => normWord(wd.word) === normWord(anchor) && wd.start >= unitStart - 0.5);
  return w ? Math.round(w.start * FPS) - 4 : Math.round(unitStart * FPS);
};

/** Punch-in zoom multiplier (expocut hold-keyframe pattern): 1 -> 1.12, hold, back. */
const punchZoom = (frame: number, at: number) =>
  interpolate(frame, [at - 6, at, at + 18, at + 24], [1, 1.12, 1.12, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

/** Hook: walk-in wide — camera follows the walk, surprised -> happy at frame 50. */
const HookScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const walkX = lerp(-650, -80, prog(frame, 0, 110, (v) => v));
  const dist = walkX + 650;
  const pose =
    frame < 110
      ? walk3(dist / (STRIDE3 * SCALE), t)
      : mix(walk3(dist / (STRIDE3 * SCALE), t), idle3(t), prog(frame, 110, 128, eInOut));
  const poseThen =
    frame < 110
      ? walk3((walkX + 650 - 40) / (STRIDE3 * SCALE), t - 5 / FPS)
      : mix(walk3(dist / (STRIDE3 * SCALE), t - 5 / FPS), idle3(t - 5 / FPS), prog(frame - 5, 110, 128, eInOut));
  const sway =
    swayFromTilt(pose.headTilt ?? 0, poseThen.headTilt ?? 0) +
    (frame < 110 ? 4 * Math.sin(t * Math.PI * 2 * 1.0) : 0);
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
          <Layer depth={1}>
            <StickmanV3
              x={walkX}
              y={FLOOR}
              scale={SCALE}
              facing={1}
              pose={pose}
              look={SAGE_BLAZER_V3}
              face={emotionTransition(frame, FPS, 'surprised', 'happy', 50)}
              mouthOpen={mouthAt(gFrame, FPS, WORDS_V3)}
              ponytailSway={sway}
            />
          </Layer>
        </g>
      </Camera2D>
    </AbsoluteFill>
  );
};

/** Beat 1: Babbage — contraption close: monumental board on the floor, character pointing at "BABBAGE". */
const BabbageScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const k = prog(frame, 14, 38, eOut);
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
  // No punch-in here: at zoom 1.2 the big v3 head slid under the beat label
  // (round-2 still). Flat 1.05 -> 1.1 keeps the head clear of the label.
  const cam = keysObj(frame, [
    [0, {x: 0, y: 32, zoom: 1.05, rot: 0}],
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
              <BabbageBoardV3 x={190} y={FLOOR - 260} w={520} h={460} />
            </g>
            <StickmanV3
              x={-220}
              y={FLOOR}
              scale={SCALE}
              facing={1}
              pose={point3(idle3(t), k)}
              look={SAGE_BLAZER_V3}
              face={emotionTransition(frame, FPS, 'focused', 'thinking', 233)}
              gaze="right"
              mouthOpen={mouthAt(gFrame, FPS, WORDS_V3)}
            />
          </Layer>
        </g>
      </Camera2D>
    </AbsoluteFill>
  );
};

/** Beat 2: Turing — change, medium: the theory sheet on the left, character walks in and thinks. */
const TuringScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  // v3 beat is 180f (was 255f in v2): walk 0-110, thinking pose lands 115-140.
  const walkX = lerp(-450, 120, prog(frame, 0, 110, (v) => v));
  const dist = walkX + 450;
  const walkPose =
    frame < 110
      ? walk3(dist / (STRIDE3 * SCALE), t)
      : mix(walk3(dist / (STRIDE3 * SCALE), t), idle3(t), prog(frame, 110, 128, eInOut));
  const pose = mix(walkPose, thinkingPose3(walkPose, 1), prog(frame, 115, 140, eInOut));
  const paperX = interpolate(frame, [6, 17], [-100, 0], {
    easing: EMPHASIZED,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const paperO = interpolate(frame, [6, 17], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cam = keysObj(frame, [
    [0, {x: -100, y: 32, zoom: 1.15, rot: 0}],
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
              <TuringPapersV3 x={-280} y={60} w={330} h={420} />
            </g>
            <StickmanV3
              x={walkX}
              y={FLOOR}
              scale={SCALE}
              facing={1}
              pose={pose}
              look={SAGE_BLAZER_V3}
              face={emotionTransition(frame, FPS, 'thinking', 'happy', 110)}
              mouthOpen={mouthAt(gFrame, FPS, WORDS_V3)}
              ponytailSway={frame < 110 ? 4 * Math.sin(t * Math.PI * 2 * 1.0) : 0}
            />
          </Layer>
        </g>
      </Camera2D>
    </AbsoluteFill>
  );
};

/** Beat 3: ENIAC — throughput: seated typing at the big desk set; gear change at 50% = the 27 TON Counter. */
const CHAIR = {x: -200, floorY: FLOOR, facing: 1 as const, seat: 200};
const SEAT = seatedAnchorV3(CHAIR, SCALE);
const DESK = {x: 335, w: 450, top: 311};
const MONITOR_X = 365;
const KEYBOARD_Y = FLOOR - DESK.top - 6;

// Counter timing (global frames, dihitung ulang dari WORDS_V3 — BUKAN timing v2):
// kata "ton," mulai 31.26s = frame 938. SLAM 934 = 938-4 (R1: 3-4f SEBELUM
// suku kata "ton"). COUNT 889-934 = 45f ramp (R4); count mulai 29.63s di
// tengah "diprogram ulang." — antisipasi sebelum "Dua puluh tujuh" diucap.
// Panel masuk 871 (18f slide-in selesai tepat saat count mulai 889).
// Panel 871 = 29.03s; gear change 50% = frame 982; bed-lift v2 di 29.39s —
// panel + count + bed-lift semuanya mendarat di jendela 29-32d.
// CATATAN: angka lama v2 (905/925/971) SALAH untuk v3 — slam 971 mendarat
// 33 frame SETELAH "ton" mulai (938), alias telat; sudah diperbaiki.
const GEAR_FRAME = 871;
const COUNT_START = 889;
const COUNT_END = 934;
const SLAM_FRAME = 934;

const EniacScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const keyL: Pt = {x: 140, y: KEYBOARD_Y};
  const keyR: Pt = {x: 200, y: KEYBOARD_Y};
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
  // Land punch on the number at 971 (talkcraft card 9: 1 -> 1.08, back out).
  const landPunch =
    gFrame < COUNT_END
      ? 1
      : interpolate(gFrame, [COUNT_END, COUNT_END + 3, COUNT_END + 8], [1, 1.08, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
  // R1 slam for "TON": 7f impact, lands at 971.
  const tonScale =
    gFrame < SLAM_FRAME - 7
      ? 0
      : interpolate(gFrame, [SLAM_FRAME - 7, SLAM_FRAME, SLAM_FRAME + 10], [1.6, 0.96, 1], {
          easing: EXPO_OUT,
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
  const tonO = gFrame < SLAM_FRAME - 7 ? 0 : interpolate(gFrame, [SLAM_FRAME - 7, SLAM_FRAME - 3], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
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
            <ChairV3 x={CHAIR.x} y={CHAIR.floorY} facing={CHAIR.facing} seat={CHAIR.seat} />
            <EniacDeskSetV3 x={DESK.x} w={DESK.w} top={DESK.top} monitorX={MONITOR_X} screen="eniac" />
            <StickmanV3
              x={SEAT.hip.x}
              y={SEAT.hip.y}
              anchor="hip"
              scale={SCALE}
              facing={1}
              pose={typing3(t)}
              look={SAGE_BLAZER_V3}
              expr="focused"
              mouthOpen={mouthAt(gFrame, FPS, WORDS_V3)}
              footL={SEAT.footL}
              footR={SEAT.footR}
              reachL={keyL}
              reachR={keyR}
            />
          </Layer>
        </g>
      </Camera2D>
      {/* R4 Counter overlay (HTML, above the scene): "27 TON" — LEFT-aligned at top 250,
          clear of the seated head (centred v2 position covered the head + BERATNYA vanished on cream) */}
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
        <div style={{fontSize: 32, fontWeight: 700, color: C.bone, letterSpacing: 6, textShadow: OUTLINE}}>BERATNYA</div>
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
              textShadow: OUTLINE,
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
              textShadow: OUTLINE,
            }}
          >
            TON
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Beat 4: transistor — snag/build-up: macro comparison, giant vacuum tube vs tiny transistor. */
const TransistorScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const k = prog(frame, 8, 32, eOut);
  // No punch-in here: at zoom 1.15 x 1.12 the transistor tag ran off the right
  // edge and the left hand cropped (round-3 still at the punch peak). The
  // scale-in + point + face change carry this short 164f beat.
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
            <VacuumVsTransistorV3 x={140} y={FLOOR} />
            <StickmanV3
              x={-280}
              y={FLOOR}
              scale={2.2}
              facing={1}
              pose={point3(idle3(t), k)}
              look={SAGE_BLAZER_V3}
              face={emotionTransition(frame, FPS, 'curious', 'happy', 138)}
              gaze="right"
              mouthOpen={mouthAt(gFrame, FPS, WORDS_V3)}
            />
          </Layer>
        </g>
      </Camera2D>
    </AbsoluteFill>
  );
};

/** Beat 5: PC — crossing, wide: counting 5 fingers, then hold the book; stillness in the last 15f (R11). */
const PcScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const countK = prog(frame, 10, 30, eOut);
  const bookK = prog(frame, 90, 120, eInOut);
  const poseCount = counting3(idle3(t), countK);
  const pose = mix(poseCount, holdBook3(idle3(t), bookK), bookK);
  const look = bookK > 0.5 ? {...SAGE_BLAZER_V3, handR: BookPropV3()} : {...SAGE_BLAZER_V3, handR: CountPropV3(5)};
  // R11: beat of stillness before the payoff — camera holds flat for the last 15f.
  const cam = keysObj(frame, [
    [0, {x: 0, y: 32, zoom: 1.0, rot: 0}],
    [150, {x: 20, y: 32, zoom: 1.1, rot: 0}],
    [SCENES[5].len, {x: 20, y: 32, zoom: 1.1, rot: 0}],
  ]);
  const enter = useEnter(frame);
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
            <EniacDeskSetV3 x={280} w={520} top={DESK.top} monitorX={340} screen="house" />
            <StickmanV3
              x={-200}
              y={FLOOR}
              scale={SCALE}
              facing={1}
              pose={pose}
              look={look}
              expr="happy"
              mouthOpen={mouthAt(gFrame, FPS, WORDS_V3)}
            />
          </Layer>
        </g>
      </Camera2D>
    </AbsoluteFill>
  );
};

/** Quote panel (talkcraft card 10, clean-room) — shared by PAYOFF and PENUTUP.
 * Opacities are passed in so PAYOFF can fade it in at "di kantong lo." while
 * PENUTUP starts with it already visible (no blink at the cut). */
const QuotePanel: React.FC<{panelO: number; line0: number; line1: number; srcO: number}> = ({
  panelO,
  line0,
  line1,
  srcO,
}) => (
  <div
    style={{
      position: 'absolute',
      left: 76,
      width: 560,
      top: 250,
      backgroundColor: '#1F2A44',
      borderLeft: '14px solid #E8A82C',
      padding: '44px 40px',
      opacity: panelO,
    }}
  >
    <div
      style={{
        opacity: line0,
        transform: `translateY(${(1 - line0) * 30}px)`,
        fontSize: 50,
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
        fontSize: 50,
        fontWeight: 900,
        color: '#FFFF00',
        lineHeight: 1.15,
      }}
    >
      DI KANTONG LO.
    </div>
    <div style={{opacity: srcO, marginTop: 18, fontSize: 26, color: '#8A8A8A', letterSpacing: 4}}>
      — SEJARAH KOMPUTER
    </div>
  </div>
);

/** PAYOFF (46.17-58.34s, 365f): counting 1-5 fingers while "ribuan bisa dijejelin",
 * then cheer at "Makanya muat di kantong lo." and the quote panel fades in at
 * "di kantong lo." (local 313). Same right-side staging as PENUTUP, so the cut
 * between the two is a held pose, not a restage. */
const PayoffScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  // Counting window (local 152-217) = caption "ribuan bisa dijejelin" (51.22-53.4s).
  const countK = prog(frame, 152, 165, eOut);
  const countDown = 1 - prog(frame, 217, 230, eInOut);
  const countRaise = countK * countDown;
  const count = Math.max(1, Math.min(5, Math.round(interpolate(frame, [152, 217], [1, 5], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}))));
  // Left-hand count: the character stands on the right, so a right-hand count
  // (shR 118) would run off the frame edge; the left hand counts toward the panel.
  const poseCount = countingLeft3(idle3(t), countRaise);
  // Cheer lands at "Makanya muat" (55.47s = local 279).
  const cheerK = prog(frame, 279, 299, eInOut);
  const pose = mix(poseCount, cheerNarrow3(t), cheerK);
  const face =
    frame < 279
      ? emotionTransition(frame, FPS, 'happy', 'curious', 152)
      : emotionTransition(frame, FPS, 'curious', 'proud', 279);
  const look =
    frame >= 152 && frame < 279
      ? {...SAGE_BLAZER_V3, handL: CountPropV3(count)}
      : SAGE_BLAZER_V3;
  const cam = keysObj(frame, [
    [0, {x: 60, y: 32, zoom: 1.15, rot: 0}],
    [SCENES[6].len, {x: 60, y: 32, zoom: 1.05, rot: 0}],
  ]);
  const enter = useEnter(frame);
  // Quote panel in at "di kantong lo." (56.6s = local 313); lines stagger 5f.
  const panelO = interpolate(frame, [313, 321], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const line0 = prog(frame, 318, 330, eOut);
  const line1 = prog(frame, 322, 334, eOut);
  const srcO = interpolate(frame, [346, 355], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  // Bulb pops when "transistor" is spoken (47.74s = local 47).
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
            <StickmanV3
              x={350}
              y={FLOOR}
              scale={SCALE}
              facing={1}
              pose={pose}
              look={look}
              face={face}
              mouthOpen={mouthAt(gFrame, FPS, WORDS_V3)}
            />
          </Layer>
        </g>
      </Camera2D>
      <QuotePanel panelO={panelO} line0={line0} line1={line1} srcO={srcO} />
      <svg width={1152} height={2048} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
        <g transform="translate(1080 320)">
          <BulbEmote x={0} y={0} k={bulbK} size={110} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** PENUTUP (58.34-64.75s, 193f): the cheer + quote panel HOLD from PAYOFF — no
 * restage, no re-fade (the panel was already visible, the arms already up).
 * Only new beat: the "?" pops at the closing question "Paling kaget yang mana?". */
const ClosingScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const pose = cheerNarrow3(t);
  const cam = keysObj(frame, [
    [0, {x: 60, y: 32, zoom: 1.05, rot: 0}],
    [SCENES[7].len, {x: 60, y: 32, zoom: 1.0, rot: 0}],
  ]);
  const enter = useEnter(frame);
  // "?" pops at the closing question (local 10), floating in the empty top-left —
  // the top-right is taken by the bulb + the right cheer arm.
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
          <Layer depth={1}>
            <StickmanV3
              x={350}
              y={FLOOR}
              scale={SCALE}
              facing={1}
              pose={pose}
              look={SAGE_BLAZER_V3}
              face={emotionTransition(frame, FPS, 'proud', 'proud', 0)}
              mouthOpen={mouthAt(gFrame, FPS, WORDS_V3)}
            />
          </Layer>
        </g>
      </Camera2D>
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

const SCENE_COMPONENTS = [HookScene, BabbageScene, TuringScene, EniacScene, TransistorScene, PcScene, PayoffScene, ClosingScene];

const DISPLAY_LABEL: Record<string, string> = {
  HOOK: 'SEJARAH KOMPUTER',
  PAYOFF: 'JAWABANNYA',
  PENUTUP: 'GILIRAN LO',
};

const COUNTER_CHIP: Record<string, string> = {
  '1 • 1830 BABBAGE': '1/5',
  '2 • 1936 TURING': '2/5',
  '3 • 1945 ENIAC': '3/5',
  '4 • 1947 TRANSISTOR': '4/5',
  '5 • 1975 ALTAIR': '5/5',
};

export const StickmanSejarahKomputerV3: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const t = frame / fps;

  const current =
    CAPTIONS.find((c) => t >= c.start && t < c.end) ?? CAPTIONS[CAPTIONS.length - 1];
  const beat = BEATS.find((b) => t >= b.start && t < b.end) ?? BEATS[BEATS.length - 1];
  const beatIdx = BEATS.indexOf(beat);
  const beatStartFrame = F(beat.start);
  const labelK = prog(frame - beatStartFrame, 0, 13, EMPHASIZED);

  // Caption pop: normal units slide up + settle; keyword units slam 3-4f before the keyword word.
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
    <AbsoluteFill style={{backgroundColor: BG, fontFamily: FONT, overflow: 'hidden'}}>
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
        AKSARAPIKIR • STICKMAN
      </div>

      {/* Beat label (R2 rise-from-mask) + on-screen counter, never spoken enumeration.
          Moved up to top 140 (v2: 220) so the bigger v3 character's head clears it. */}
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

export const STICKMAN_V3_TOTAL = TOTAL;
export const STICKMAN_V3_FRAMES = Math.round(TOTAL * 30);
