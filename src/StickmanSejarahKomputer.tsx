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
import {eInOut, eOut, keysObj, lerp, prog} from './stickman/motion/ease';
import {SAGE_BLAZER} from './stickman/rig/looks';
import {cheer, idle, mix, point, typing, walk, STRIDE} from './stickman/rig/poses';
import {Stickman, Pt} from './stickman/rig/Stickman';
import {seatedAnchor} from './stickman/rig/seat';
import {C, FPS} from './stickman/styles/palette';
import {BEATS, CAPTIONS, TOTAL} from './data-stickman-komputer';

const FONT = '"DejaVu Sans", "Liberation Sans", Arial, sans-serif';
const OUTLINE =
  '-3px 0 0 #000, 3px 0 0 #000, 0 -3px 0 #000, 0 3px 0 #000, -3px -3px 0 #000, 3px 3px 0 #000, -3px 3px 0 #000, 3px -3px 0 #000';
const BG = '#0F172A';
const SCALE = 1.5;
const EMPHASIZED = Easing.bezier(0.05, 0.7, 0.1, 1);
const BOUNCE = Easing.bezier(0.175, 0.885, 0.32, 1.275);

// Frame boundaries, derived from the voiceover-aligned beats (30fps).
const F = (s: number) => Math.round(s * 30);
const SCENES = BEATS.map((b) => ({label: b.label, from: F(b.start), len: F(b.end) - F(b.start)}));

/** Hook: the narrator walks in from the left, camera following. */
const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const walkX = lerp(-520, -40, prog(frame, 0, 110, (v) => v));
  const dist = walkX + 520;
  const pose =
    frame < 110
      ? walk(dist / (STRIDE * SCALE), t)
      : mix(walk(dist / (STRIDE * SCALE), t), idle(t), prog(frame, 110, 128, eInOut));
  const cam = keysObj(frame, [
    [0, {x: -260, y: 120, zoom: 1.15, rot: 0}],
    [SCENES[0].len, {x: -20, y: 120, zoom: 1.25, rot: 0}],
  ]);
  return (
    <AbsoluteFill>
      <Camera2D cam={cam} t={t} handheld={0.4} background={BG}>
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
            expr={frame < 50 ? 'surprised' : 'happy'}
          />
        </Layer>
      </Camera2D>
    </AbsoluteFill>
  );
};

/** Beat 1: Babbage — pointing at the board with the year. */
const BabbageScene: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const k = prog(frame, 14, 38, eOut);
  // Board entrance: slide in from the right with an arc, MD3 Emphasized, 8-11 frames.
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
    [0, {x: 60, y: 120, zoom: 1, rot: 0}],
    [SCENES[1].len, {x: 90, y: 120, zoom: 1.25, rot: 0}],
  ]);
  return (
    <AbsoluteFill>
      <Camera2D cam={cam} t={t} handheld={0.4} background={BG}>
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
            expr="focused"
          />
        </Layer>
      </Camera2D>
    </AbsoluteFill>
  );
};

/** Beat 2: Turing — walking across while the big year pops in. */
const TuringScene: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const walkX = lerp(-450, 250, prog(frame, 0, 160, (v) => v));
  const dist = walkX + 450;
  const pose =
    frame < 160
      ? walk(dist / (STRIDE * SCALE), t)
      : mix(walk(dist / (STRIDE * SCALE), t), idle(t), prog(frame, 160, 180, eInOut));
  // Year label pop: anticipation (scale 0.97) then bounce overshoot, 6-9 frames.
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
  return (
    <AbsoluteFill>
      <Camera2D cam={cam} t={t} handheld={0.4} background={BG}>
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
            expr={frame < 170 ? 'determined' : 'happy'}
          />
        </Layer>
      </Camera2D>
    </AbsoluteFill>
  );
};

/** Beat 3: ENIAC — seated at the desk, typing, monitor bars growing. */
const CHAIR = {x: -20, floorY: FLOOR, facing: 1 as const, seat: 87};
const SEAT = seatedAnchor(CHAIR, SCALE);
const DESK = {x: 180, w: 440, top: 150};
const MONITOR = {x: 240, y: FLOOR - DESK.top - 38};
const KEYBOARD_Y = FLOOR - DESK.top - 6;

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

const EniacScene: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const keyL: Pt = {x: 70, y: KEYBOARD_Y};
  const keyR: Pt = {x: 100, y: KEYBOARD_Y};
  const cam = keysObj(frame, [
    [0, {x: 0, y: 120, zoom: 1, rot: 0}],
    [SCENES[3].len, {x: 110, y: 200, zoom: 1.6, rot: 0}],
  ]);
  return (
    <AbsoluteFill>
      <Camera2D cam={cam} t={t} handheld={0.4} background={BG}>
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
            footL={SEAT.footL}
            footR={SEAT.footR}
            reachL={keyL}
            reachR={keyR}
          />
        </Layer>
      </Camera2D>
    </AbsoluteFill>
  );
};

/** Beat 4: transistor to PC — pointing at a monitor showing a house. */
const HouseScreen: React.FC = () => (
  <g>
    <rect x={0} y={0} width={230} height={140} fill="#0B1B24" />
    <path d="M 40 78 L 115 28 L 190 78 Z" fill={C.yellow} stroke={C.ink} strokeWidth={3} strokeLinejoin="round" />
    <rect x={58} y={78} width={114} height={52} fill={C.bone} stroke={C.ink} strokeWidth={3} />
    <rect x={102} y={98} width={26} height={32} fill={C.orange} stroke={C.ink} strokeWidth={2} />
  </g>
);

const TransistorScene: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const k = prog(frame, 8, 32, eOut);
  const cam = keysObj(frame, [
    [0, {x: 40, y: 120, zoom: 1.1, rot: 0}],
    [SCENES[4].len, {x: 60, y: 120, zoom: 1.3, rot: 0}],
  ]);
  return (
    <AbsoluteFill>
      <Camera2D cam={cam} t={t} handheld={0.4} background={BG}>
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
            pose={point(idle(t), k)}
            look={SAGE_BLAZER}
            expr="happy"
          />
        </Layer>
      </Camera2D>
    </AbsoluteFill>
  );
};

/** Closing: cheer + a "?" emote popping in (ClaudeAnimationBase emote idea). */
const ClosingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const pose = mix(idle(t), cheer(t), prog(frame, 0, 20, eInOut));
  const emoteScale = interpolate(frame, [12, 21], [0.7, 1], {
    easing: BOUNCE,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const emoteO = interpolate(frame, [12, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cam = keysObj(frame, [
    [0, {x: 0, y: 120, zoom: 1.25, rot: 0}],
    [SCENES[5].len, {x: 0, y: 120, zoom: 1.1, rot: 0}],
  ]);
  return (
    <AbsoluteFill>
      <Camera2D cam={cam} t={t} handheld={0.4} background={BG}>
        <Layer depth={0.5}>
          <Wall x0={-1400} x1={1400} y0={-700} y1={FLOOR} />
        </Layer>
        <Layer depth={1}>
          <Floor x0={-1400} x1={1400} />
          <Glow x={0} y={-100} r={420} color={C.yellow} opacity={0.14} />
          <g transform={`translate(150 -150) scale(${emoteScale})`} opacity={emoteO}>
            <circle r={36} fill="#FFFF00" stroke={C.ink} strokeWidth={3} />
            <text x={0} y={22} textAnchor="middle" fontSize={62} fontWeight={800} fill={C.ink} fontFamily={FONT}>
              ?
            </text>
          </g>
          <Stickman x={0} y={FLOOR} scale={SCALE} facing={1} pose={pose} look={SAGE_BLAZER} expr="happy" />
        </Layer>
      </Camera2D>
    </AbsoluteFill>
  );
};

const SCENE_COMPONENTS = [HookScene, BabbageScene, TuringScene, EniacScene, TransistorScene, ClosingScene];

const DISPLAY_LABEL: Record<string, string> = {
  HOOK: 'SEJARAH KOMPUTER',
  PENUTUP: 'GILIRAN LO',
};

export const StickmanSejarahKomputer: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const t = frame / fps;

  const current =
    CAPTIONS.find((c) => t >= c.start && t < c.end) ?? CAPTIONS[CAPTIONS.length - 1];
  const beat = BEATS.find((b) => t >= b.start && t < b.end) ?? BEATS[BEATS.length - 1];
  const startFrame = current.start * fps;
  const elapsed = frame - startFrame;
  const slideY = interpolate(elapsed, [0, 4.5], [60, 0], {
    easing: EMPHASIZED,
    extrapolateRight: 'clamp',
  });
  const pop = interpolate(elapsed, [0, 4.5], [1, 1.12], {
    easing: EMPHASIZED,
    extrapolateRight: 'clamp',
  });

  const progressWidth = (frame / durationInFrames) * 1152;
  const accentX = ((180 * t) % 1350) - 200;

  return (
    <AbsoluteFill style={{backgroundColor: BG, fontFamily: FONT, overflow: 'hidden'}}>
      <Audio src={staticFile('sk-voiceover-f33.mp3')} />

      {SCENES.map((s, i) => {
        const Comp = SCENE_COMPONENTS[i];
        return (
          <Sequence key={s.label} from={s.from} durationInFrames={s.len}>
            <Comp />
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

      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 220,
          transform: 'translateX(-50%)',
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

      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 1560,
          width: 1032,
          transform: `translate(-50%, -50%) translateY(${slideY}px) scale(${pop})`,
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

export const STICKMAN_TOTAL = TOTAL;
