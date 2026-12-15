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
import {
  Board,
  Desk,
  Floor,
  FLOOR,
  Glow,
  Label,
  Monitor,
  OfficeChair,
  Wall,
} from './stickman/environment/Furniture';
import {BulbEmote, QuestionEmote, popK} from './stickman/environment/Emotes';
import {eInOut, eOut, keysObj, lerp, prog} from './stickman/motion/ease';
import {SAGE_BLAZER} from './stickman/rig/looks';
import {emotionTransition, mouthAt} from './stickman/rig/expr';
import {BookProp, CountProp} from './stickman/rig/props';
import {
  cheer,
  counting,
  holdBook,
  idle,
  mix,
  point,
  present,
  thinkingPose,
  typing,
  walk,
  STRIDE,
} from './stickman/rig/poses';
import {Stickman, Pt} from './stickman/rig/Stickman';
import {seatedAnchor} from './stickman/rig/seat';
import {C, FPS} from './stickman/styles/palette';
import {BEATS, CAPTIONS, TOTAL} from './data-stickman-komputer-v2';
import {WORDS_V2} from './data-stickman-komputer-v2-words';

const FONT = '"DejaVu Sans", "Liberation Sans", Arial, sans-serif';
const OUTLINE =
  '-3px 0 0 #000, 3px 0 0 #000, 0 -3px 0 #000, 0 3px 0 #000, -3px -3px 0 #000, 3px 3px 0 #000, -3px 3px 0 #000, 3px -3px 0 #000';
const BG = '#0F172A';
const SCALE = 1.5;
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
  const last = unitText.trim().split(/\s+/).pop() ?? '';
  const w = WORDS_V2.find((wd) => normWord(wd.word) === normWord(last) && wd.start >= unitStart - 0.5);
  return w ? Math.round(w.start * FPS) - 4 : Math.round(unitStart * FPS);
};

/** Punch-in zoom multiplier (expocut hold-keyframe pattern): 1 -> 1.12, hold, back. */
const punchZoom = (frame: number, at: number) =>
  interpolate(frame, [at - 6, at, at + 18, at + 24], [1, 1.12, 1.12, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

/** Hook: walk in from the left, camera following. surprised -> happy at frame 50. */
const HookScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const walkX = lerp(-520, -40, prog(frame, 0, 110, (v) => v));
  const dist = walkX + 520;
  const pose =
    frame < 110
      ? walk(dist / (STRIDE * SCALE), t)
      : mix(walk(dist / (STRIDE * SCALE), t), idle(t), prog(frame, 110, 128, eInOut));
  const poseThen =
    frame < 110
      ? walk((walkX + 520 - 40) / (STRIDE * SCALE), t - 5 / FPS)
      : mix(walk(dist / (STRIDE * SCALE), t - 5 / FPS), idle(t - 5 / FPS), prog(frame - 5, 110, 128, eInOut));
  const sway =
    swayFromTilt(pose.headTilt ?? 0, poseThen.headTilt ?? 0) +
    (frame < 110 ? 4 * Math.sin(t * Math.PI * 2 * 1.0) : 0);
  const cam = keysObj(frame, [
    [0, {x: -260, y: 120, zoom: 1.15, rot: 0}],
    [SCENES[0].len, {x: -20, y: 120, zoom: 1.25, rot: 0}],
  ]);
  const enter = useEnter(frame);
  return (
    <AbsoluteFill>
      <Camera2D cam={cam} t={t} handheld={0.4} background={BG}>
        <g transform={`translate(${enter.x} 0)`} opacity={enter.o}>
          <Layer depth={0.5}>
            <Wall x0={-1400} x1={1400} y0={-700} y1={FLOOR} />
          </Layer>
          <Layer depth={1}>
            <Floor x0={-1400} x1={1400} />
            <Glow x={-40} y={-100} r={420} color={C.cyan} opacity={0.12} />
            <Stickman
              x={walkX}
              y={FLOOR}
              scale={SCALE}
              facing={1}
              pose={pose}
              look={SAGE_BLAZER}
              face={emotionTransition(frame, FPS, 'surprised', 'happy', 50)}
              mouthOpen={mouthAt(gFrame, FPS, WORDS_V2)}
              ponytailSway={sway}
            />
          </Layer>
        </g>
      </Camera2D>
    </AbsoluteFill>
  );
};

/** Beat 1: Babbage — pointing at the board; punch-in ~frame 300 (global) for the 8-15s survival window. */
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
  const camBase = keysObj(frame, [
    [0, {x: 60, y: 120, zoom: 1, rot: 0}],
    [SCENES[1].len, {x: 90, y: 120, zoom: 1.25, rot: 0}],
  ]);
  // Global frame 300 = local 61: punch-in to the "1830 BABBAGE" board.
  const cam = {...camBase, zoom: camBase.zoom * punchZoom(frame, 61)};
  const enter = useEnter(frame);
  return (
    <AbsoluteFill>
      <Camera2D cam={cam} t={t} handheld={0.4} background={BG}>
        <g transform={`translate(${enter.x} 0)`} opacity={enter.o}>
          <Layer depth={0.5}>
            <Wall x0={-1400} x1={1400} y0={-700} y1={FLOOR} />
          </Layer>
          <Layer depth={1}>
            <Floor x0={-1400} x1={1400} />
            <g transform={`translate(${boardX} ${boardArc})`} opacity={boardO}>
              <Board x={280} y={FLOOR - 140} w={460} h={300}>
                <Label x={230} y={110} text="1830" size={72} color={C.ink} />
                <Label x={230} y={185} text="BABBAGE" size={46} color={C.ink} />
              </Board>
            </g>
            <Stickman
              x={-200}
              y={FLOOR}
              scale={SCALE}
              facing={1}
              pose={point(idle(t), k)}
              look={SAGE_BLAZER}
              face={emotionTransition(frame, FPS, 'focused', 'thinking', 233)}
              gaze="right"
              mouthOpen={mouthAt(gFrame, FPS, WORDS_V2)}
            />
          </Layer>
        </g>
      </Camera2D>
    </AbsoluteFill>
  );
};

/** Beat 2: Turing — walking across, big year pops in; thinking -> happy at "cetak biru". */
const TuringScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const walkX = lerp(-450, 250, prog(frame, 0, 160, (v) => v));
  const dist = walkX + 450;
  const walkPose =
    frame < 160
      ? walk(dist / (STRIDE * SCALE), t)
      : mix(walk(dist / (STRIDE * SCALE), t), idle(t), prog(frame, 160, 180, eInOut));
  const pose = mix(walkPose, present(walkPose, 1), prog(frame, 185, 215, eInOut));
  const pop = interpolate(frame, [12, 21], [0, 1], {
    easing: BOUNCE,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const yearScale = 0.8 + pop * 0.2;
  const subO = interpolate(frame, [24, 34], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cam = keysObj(frame, [
    [0, {x: -200, y: 120, zoom: 1.15, rot: 0}],
    [SCENES[2].len, {x: 100, y: 120, zoom: 1.15, rot: 0}],
  ]);
  const enter = useEnter(frame);
  return (
    <AbsoluteFill>
      <Camera2D cam={cam} t={t} handheld={0.4} background={BG}>
        <g transform={`translate(${enter.x} 0)`} opacity={enter.o}>
          <Layer depth={0.5}>
            <Wall x0={-1400} x1={1400} y0={-700} y1={FLOOR} />
          </Layer>
          <Layer depth={1}>
            <Floor x0={-1400} x1={1400} />
            <g transform={`translate(0 -320) scale(${yearScale})`} opacity={pop}>
              <Label x={0} y={0} text="1936" size={130} color={C.yellow} />
            </g>
            <g opacity={subO}>
              <Label x={0} y={-250} text="ALAN TURING" size={44} color={C.bone} />
            </g>
            <Stickman
              x={walkX}
              y={FLOOR}
              scale={SCALE}
              facing={1}
              pose={pose}
              look={SAGE_BLAZER}
              face={emotionTransition(frame, FPS, 'thinking', 'happy', 160)}
              mouthOpen={mouthAt(gFrame, FPS, WORDS_V2)}
              ponytailSway={frame < 160 ? 4 * Math.sin(t * Math.PI * 2 * 1.0) : 0}
            />
          </Layer>
        </g>
      </Camera2D>
    </AbsoluteFill>
  );
};

/** Beat 3: ENIAC — seated typing; gear change at 50% (global frame 882) = the 27 TON Counter. */
const CHAIR = {x: -20, floorY: FLOOR, facing: 1 as const, seat: 87};
const SEAT = seatedAnchor(CHAIR, SCALE);
const DESK = {x: 180, w: 440, top: 150};
const MONITOR = {x: 240, y: FLOOR - DESK.top - 38};
const KEYBOARD_Y = FLOOR - DESK.top - 6;

// Counter timing (global frames): panel enters 882 (50% gear change), count 905-950,
// "27" lands exactly when the word "27" starts (950), "TON" slams at 961 — 4f before
// the spoken "ton" (965). Ding SFX cue at 950.
const GEAR_FRAME = 882;
const COUNT_START = 905;
const COUNT_END = 950;
const SLAM_FRAME = 961;

const EniacBars: React.FC<{k: number}> = ({k}) => (
  <g>
    <rect x={0} y={0} width={230} height={140} fill="#0B1B24" />
    <text x={12} y={26} fontSize={18} fill={C.cyan} fontWeight={700}>
      ENIAC
    </text>
    {[0.82, 0.55, 0.68].map((h, i) => {
      const bh = 72 * h * k;
      return (
        <rect key={i} x={26 + i * 62} y={122 - bh} width={38} height={bh} fill={i === 1 ? C.yellow : C.cyan} opacity={0.85} />
      );
    })}
  </g>
);

const EniacScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const keyL: Pt = {x: 70, y: KEYBOARD_Y};
  const keyR: Pt = {x: 100, y: KEYBOARD_Y};
  const cam = keysObj(frame, [
    [0, {x: 0, y: 120, zoom: 1, rot: 0}],
    [89, {x: 40, y: 150, zoom: 1.15, rot: 0}],
    [SCENES[3].len, {x: 110, y: 200, zoom: 1.6, rot: 0}],
  ]);
  const enter = useEnter(frame);
  // R4 Counter: 0 -> 27 over 45f, ease 1-(1-p)^2.2, tabular-nums, id-ID.
  const countP = Math.max(0, Math.min(1, (gFrame - COUNT_START) / (COUNT_END - COUNT_START)));
  const countVal = Math.round(27 * (1 - Math.pow(1 - countP, 2.2)));
  const panelK = prog(gFrame, GEAR_FRAME, GEAR_FRAME + 18, EMPHASIZED);
  // Land punch on the number at 950 (talkcraft card 9: 1 -> 1.08, back out).
  const landPunch =
    gFrame < COUNT_END
      ? 1
      : interpolate(gFrame, [COUNT_END, COUNT_END + 3, COUNT_END + 8], [1, 1.08, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
  // R1 slam for "TON": 7f impact, lands at 961.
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
          <Layer depth={0.5}>
            <Wall x0={-1400} x1={1400} y0={-700} y1={FLOOR} />
          </Layer>
          <Layer depth={1}>
            <Floor x0={-1400} x1={1400} />
            <OfficeChair x={CHAIR.x} y={CHAIR.floorY} facing={CHAIR.facing} seat={CHAIR.seat} />
            <Desk x={DESK.x} w={DESK.w} top={DESK.top} />
            <rect x={40} y={KEYBOARD_Y - 8} width={110} height={8} rx={2} fill={C.steel} stroke={C.ink} strokeWidth={2} />
            <Monitor x={MONITOR.x} y={MONITOR.y} w={230} h={140} screen={<EniacBars k={prog(frame, 20, 120)} />} />
            <Stickman
              x={SEAT.hip.x}
              y={SEAT.hip.y}
              anchor="hip"
              scale={SCALE}
              facing={1}
              pose={typing(t)}
              look={SAGE_BLAZER}
              expr="focused"
              mouthOpen={mouthAt(gFrame, FPS, WORDS_V2)}
              footL={SEAT.footL}
              footR={SEAT.footR}
              reachL={keyL}
              reachR={keyR}
            />
          </Layer>
        </g>
      </Camera2D>
      {/* R4 Counter overlay (HTML, above the scene): "27 TON" */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 520,
          transform: `translate(-50%, ${(1 - panelK) * 40}px)`,
          opacity: panelK,
          textAlign: 'center',
        }}
      >
        <div style={{fontSize: 34, fontWeight: 700, color: C.bone, letterSpacing: 6}}>BERATNYA</div>
        <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 24}}>
          <span
            style={{
              fontSize: 150,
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
              fontSize: 110,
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

/** Beat 4: transistor — re-hook punch at global frame 1176 (2/3). */
const TransistorScreen: React.FC = () => (
  <g>
    <rect x={0} y={0} width={230} height={140} fill="#0B1B24" />
    <g stroke={C.yellow} strokeWidth={5} fill="none" strokeLinecap="round">
      <circle cx={115} cy={62} r={34} />
      <line x1={115} y1={28} x2={115} y2={6} />
      <line x1={88} y1={78} x2={60} y2={104} />
      <line x1={142} y1={78} x2={170} y2={104} />
    </g>
    <text x={115} y={132} textAnchor="middle" fontSize={20} fill={C.cyan} fontWeight={700}>
      TRANSISTOR
    </text>
  </g>
);

const TransistorScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const k = prog(frame, 8, 32, eOut);
  const camBase = keysObj(frame, [
    [0, {x: 40, y: 120, zoom: 1.1, rot: 0}],
    [SCENES[4].len, {x: 60, y: 120, zoom: 1.3, rot: 0}],
  ]);
  // Re-hook at 2/3 (global 1176 = local 178): punch-in.
  const cam = {...camBase, zoom: camBase.zoom * punchZoom(frame, 178)};
  const enter = useEnter(frame);
  return (
    <AbsoluteFill>
      <Camera2D cam={cam} t={t} handheld={0.4} background={BG}>
        <g transform={`translate(${enter.x} 0)`} opacity={enter.o}>
          <Layer depth={0.5}>
            <Wall x0={-1400} x1={1400} y0={-700} y1={FLOOR} />
          </Layer>
          <Layer depth={1}>
            <Floor x0={-1400} x1={1400} />
            <Desk x={DESK.x} w={DESK.w} top={DESK.top} />
            <Monitor x={MONITOR.x} y={MONITOR.y} w={230} h={140} screen={<TransistorScreen />} />
            <Stickman
              x={-160}
              y={FLOOR}
              scale={SCALE}
              facing={1}
              pose={point(idle(t), k)}
              look={SAGE_BLAZER}
              face={emotionTransition(frame, FPS, 'curious', 'happy', 138)}
              gaze="right"
              mouthOpen={mouthAt(gFrame, FPS, WORDS_V2)}
            />
          </Layer>
        </g>
      </Camera2D>
    </AbsoluteFill>
  );
};

/** Beat 5: PC — counting 5 fingers (the 5/5 beat), then hold book; stillness in the last 15f (R11). */
const HouseScreen: React.FC = () => (
  <g>
    <rect x={0} y={0} width={230} height={140} fill="#0B1B24" />
    <path d="M 40 78 L 115 28 L 190 78 Z" fill={C.yellow} stroke={C.ink} strokeWidth={3} strokeLinejoin="round" />
    <rect x={58} y={78} width={114} height={52} fill={C.bone} stroke={C.ink} strokeWidth={3} />
    <rect x={102} y={98} width={26} height={32} fill={C.orange} stroke={C.ink} strokeWidth={2} />
  </g>
);

const PcScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const countK = prog(frame, 10, 30, eOut);
  const bookK = prog(frame, 90, 120, eInOut);
  const poseCount = counting(idle(t), countK);
  const pose = mix(poseCount, holdBook(idle(t), bookK), bookK);
  const look = bookK > 0.5 ? {...SAGE_BLAZER, handR: BookProp()} : {...SAGE_BLAZER, handR: CountProp(5)};
  // R11: beat of stillness before the payoff — camera holds flat for the last 15f.
  const cam = keysObj(frame, [
    [0, {x: 40, y: 120, zoom: 1.1, rot: 0}],
    [214, {x: 60, y: 120, zoom: 1.3, rot: 0}],
    [SCENES[5].len, {x: 60, y: 120, zoom: 1.3, rot: 0}],
  ]);
  const enter = useEnter(frame);
  return (
    <AbsoluteFill>
      <Camera2D cam={cam} t={t} handheld={0.4} background={BG}>
        <g transform={`translate(${enter.x} 0)`} opacity={enter.o}>
          <Layer depth={0.5}>
            <Wall x0={-1400} x1={1400} y0={-700} y1={FLOOR} />
          </Layer>
          <Layer depth={1}>
            <Floor x0={-1400} x1={1400} />
            <Desk x={DESK.x} w={DESK.w} top={DESK.top} />
            <Monitor x={MONITOR.x} y={MONITOR.y} w={230} h={140} screen={<HouseScreen />} />
            <Stickman
              x={-160}
              y={FLOOR}
              scale={SCALE}
              facing={1}
              pose={pose}
              look={look}
              expr="happy"
              mouthOpen={mouthAt(gFrame, FPS, WORDS_V2)}
            />
          </Layer>
        </g>
      </Camera2D>
    </AbsoluteFill>
  );
};

/** Closing: quote-card payoff (talkcraft card 10, clean-room) + bulb + cheer + "?" emote. */
const ClosingScene: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gFrame = startFrame + frame;
  const pose = mix(idle(t), cheer(t), prog(frame, 0, 20, eInOut));
  const cam = keysObj(frame, [
    [0, {x: 0, y: 120, zoom: 1.25, rot: 0}],
    [SCENES[6].len, {x: 0, y: 120, zoom: 1.1, rot: 0}],
  ]);
  const enter = useEnter(frame);
  // Quote panel (card 10): fade in 8f, lines stagger 4.5f, attribution after lines land.
  const panelO = interpolate(frame, [0, 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const lineStyle = (i: number) => {
    const p = prog(frame, 5 + i * 4.5, 17 + i * 4.5, eOut);
    return {opacity: p, transform: `translateY(${(1 - p) * 30}px)`};
  };
  const srcO = interpolate(frame, [33, 42], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  // Bulb pops when the idea lands: "transistor" spoken at global 1517 -> local 27.
  const bulbK = popK(frame, 27, 8);
  // "?" pops at the closing question (global 1664 -> local 174).
  const qK = popK(frame, 174, 8);
  return (
    <AbsoluteFill>
      <Camera2D cam={cam} t={t} handheld={0.4} background={BG}>
        <g transform={`translate(${enter.x} 0)`} opacity={enter.o}>
          <Layer depth={0.5}>
            <Wall x0={-1400} x1={1400} y0={-700} y1={FLOOR} />
          </Layer>
          <Layer depth={1}>
            <Floor x0={-1400} x1={1400} />
            <Glow x={0} y={-100} r={420} color={C.yellow} opacity={0.14} />
            <Stickman
              x={0}
              y={FLOOR}
              scale={SCALE}
              facing={1}
              pose={pose}
              look={SAGE_BLAZER}
              face={emotionTransition(frame, FPS, 'happy', 'proud', 60)}
              mouthOpen={mouthAt(gFrame, FPS, WORDS_V2)}
            />
          </Layer>
        </g>
      </Camera2D>
      {/* Quote panel */}
      <div
        style={{
          position: 'absolute',
          left: 76,
          right: 76,
          top: 500,
          backgroundColor: '#1F2A44',
          borderLeft: '14px solid #E8A82C',
          padding: '44px 40px',
          opacity: panelO,
        }}
      >
        <div style={{...lineStyle(0), fontSize: 64, fontWeight: 900, color: 'white', lineHeight: 1.15}}>
          27 TON MUAT
        </div>
        <div style={{...lineStyle(1), fontSize: 64, fontWeight: 900, color: '#FFFF00', lineHeight: 1.15}}>
          DI KANTONG LO.
        </div>
        <div style={{opacity: srcO, marginTop: 18, fontSize: 26, color: '#8A8A8A', letterSpacing: 4}}>
          — SEJARAH KOMPUTER
        </div>
      </div>
      {/* Bulb + "?" emotes are SVG world-space; place via a positioned svg overlay */}
      <svg width={1152} height={2048} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
        <g transform="translate(1000 440)">
          <BulbEmote x={0} y={0} k={bulbK} size={110} />
        </g>
        <g transform="translate(930 1180)">
          <QuestionEmote x={0} y={0} k={qK} size={96} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

const SCENE_COMPONENTS = [HookScene, BabbageScene, TuringScene, EniacScene, TransistorScene, PcScene, ClosingScene];

const DISPLAY_LABEL: Record<string, string> = {
  HOOK: 'SEJARAH KOMPUTER',
  PENUTUP: 'GILIRAN LO',
};

const COUNTER_CHIP: Record<string, string> = {
  '1 • 1830 BABBAGE': '1/5',
  '2 • 1936 TURING': '2/5',
  '3 • 1945 ENIAC': '3/5',
  '4 • 1947 TRANSISTOR': '4/5',
  '5 • 1975 PC': '5/5',
};

export const StickmanSejarahKomputerV2: React.FC = () => {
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
  const accentX = ((180 * t) % 1350) - 200;

  return (
    <AbsoluteFill style={{backgroundColor: BG, fontFamily: FONT, overflow: 'hidden'}}>
      <Audio src={staticFile('sk-voiceover-f33-v2.mp3')} />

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

      {/* Beat label (R2 rise-from-mask) + on-screen counter, never spoken enumeration */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 220,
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
            padding: 20,
            color: '#FFFF00',
            fontSize: 46,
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
              padding: '20px 22px',
              fontSize: 46,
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
          left: accentX,
          top: 320,
          width: 180,
          height: 6,
          backgroundColor: '#FFFF00',
        }}
      />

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

export const STICKMAN_V2_TOTAL = TOTAL;
export const STICKMAN_V2_FRAMES = Math.round(TOTAL * 30);
