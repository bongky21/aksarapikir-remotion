import React from "react";
import {C, FONT} from "../styles/palette";
import {backOut, clamp} from "../motion/ease";

/*
 * Emote overlays (rig Fase 2, from the ClaudeAnimationBase emote vocabulary):
 * plain-SVG reaction marks popped in with a backOut overshoot at the right story beat
 * ("?" at the closing question, bulb when an idea lands). The v1 ClosingScene has its
 * own inline "?" — untouched; these are the reusable components for v2.
 */

/** Progress 0..1 of a pop-in that starts at startFrame and lasts durFrames (6-9 frames typical). */
export const popK = (frame: number, startFrame: number, durFrames = 8): number => clamp((frame - startFrame) / durFrames);

/** Scale + opacity for a backOut pop-in at progress k (0..1): 0.7 -> ~1.1 overshoot -> 1. */
export const emotePop = (k: number): {scale: number; opacity: number} => ({
  scale: backOut(clamp(k)),
  opacity: clamp(k * 3, 0, 1),
});

/** Wrapper: pops any SVG child in at (x, y) in world units. */
export const Emote: React.FC<{x: number; y: number; k: number; children: React.ReactNode}> = ({x, y, k, children}) => {
  const {scale, opacity} = emotePop(k);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      {children}
    </g>
  );
};

/** "?" in a circle — the closing-question mark. size = circle diameter. */
export const QuestionMark: React.FC<{size?: number; bg?: string}> = ({size = 72, bg = "#F5F5F0"}) => (
  <g>
    <circle r={size / 2} fill={bg} stroke={C.ink} strokeWidth={3} />
    <text y={size * 0.28} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={size * 0.72} fill={C.ink}>
      ?
    </text>
  </g>
);

/** Idea bulb — pops in when an idea lands. size = overall height. */
export const IdeaBulb: React.FC<{size?: number}> = ({size = 72}) => {
  const r = size * 0.32;
  const rays = [-60, -20, 20, 60];
  return (
    <g>
      {rays.map((a) => {
        const rad = (a * Math.PI) / 180;
        const x1 = Math.sin(rad) * (r + 6);
        const y1 = -Math.cos(rad) * (r + 6) - r * 0.1;
        const x2 = Math.sin(rad) * (r + 14);
        const y2 = -Math.cos(rad) * (r + 14) - r * 0.1;
        return <line key={a} x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.yellow} strokeWidth={4} strokeLinecap="round" />;
      })}
      <circle cx={0} cy={-r * 0.1} r={r} fill={C.yellow} stroke={C.ink} strokeWidth={3} />
      <path
        d={`M ${-r * 0.45} ${r * 0.72} L ${r * 0.45} ${r * 0.72} L ${r * 0.3} ${r * 1.02} L ${-r * 0.3} ${r * 1.02} Z`}
        fill={C.steel}
        stroke={C.ink}
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
    </g>
  );
};

/** "?" with pop-in built in: k = popK(frame, startFrame, durFrames). */
export const QuestionEmote: React.FC<{x: number; y: number; k: number; size?: number}> = ({x, y, k, size}) => (
  <Emote x={x} y={y} k={k}>
    <QuestionMark size={size} />
  </Emote>
);

/** Bulb with pop-in built in: k = popK(frame, startFrame, durFrames). */
export const BulbEmote: React.FC<{x: number; y: number; k: number; size?: number}> = ({x, y, k, size}) => (
  <Emote x={x} y={y} k={k}>
    <IdeaBulb size={size} />
  </Emote>
);
