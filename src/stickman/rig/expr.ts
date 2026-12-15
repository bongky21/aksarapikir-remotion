import {backOut, clamp, eOut, lerp} from "../motion/ease";

/*
 * Numeric expressions for the stickman rig (rig Fase 2).
 *
 * Every expression is a set of NUMBERS (brow offsets, eye scale, mouth shape, gaze),
 * so two expressions can be interpolated with mixExpr() over 4-8 frames instead of
 * swapping discretely — that interpolation is what makes a face "react" instead of
 * just "change". The Face component in Stickman.tsx renders from FaceVals only;
 * the string Expr name is just a lookup key into EXPR_VALUES.
 *
 * FaceVals fields (all in head-local px unless noted, y down):
 *   browInL/R  inner-end brow y offset (- = raised, + = lowered/angry)
 *   browOutL/R outer-end brow y offset
 *   eyeL/R     eye scale, 1 = normal, >1 wide, 0 = closed
 *   eyeYL/R    extra eye y offset
 *   gazeX/Y    pupil shift, -1..1 (gazeX + = toward facing direction)
 *   mouthOpen  0 = line mouth .. 1 = fully open
 *   mouthW     mouth half-width px
 *   mouthCurve + = smile (middle dips down), - = frown
 *   mouthSkew  right-corner y offset relative to the left (+ = right corner lower)
 */

/** All expression names, old + new. Kept in sync with `Expr` in Stickman.tsx. */
export type ExprName =
  | "neutral"
  | "happy"
  | "surprised"
  | "worried"
  | "focused"
  | "determined"
  | "calm"
  | "shout"
  | "smug"
  | "sad"
  | "thinking"
  | "curious"
  | "embarrassed"
  | "proud"
  | "confused"
  | "listening";

export type FaceVals = {
  browInL: number;
  browInR: number;
  browOutL: number;
  browOutR: number;
  eyeL: number;
  eyeR: number;
  eyeYL: number;
  eyeYR: number;
  gazeX: number;
  gazeY: number;
  mouthOpen: number;
  mouthW: number;
  mouthCurve: number;
  mouthSkew: number;
};

const BASE: FaceVals = {
  browInL: 0,
  browInR: 0,
  browOutL: 0,
  browOutR: 0,
  eyeL: 1,
  eyeR: 1,
  eyeYL: 0,
  eyeYR: 0,
  gazeX: 0,
  gazeY: 0,
  mouthOpen: 0,
  mouthW: 5,
  mouthCurve: 0,
  mouthSkew: 0,
};

/** Numeric value of every expression. Values for the v1 expressions reproduce the old string-swapped faces. */
export const EXPR_VALUES: Record<ExprName, FaceVals> = {
  neutral: {...BASE},
  happy: {...BASE, mouthW: 8, mouthCurve: 7},
  surprised: {...BASE, eyeL: 1.28, eyeR: 1.28, browInL: -2.5, browInR: -2.5, browOutL: -2, browOutR: -2, mouthOpen: 0.7, mouthW: 5},
  worried: {...BASE, browInL: -2.5, browInR: -2.5, browOutL: 2, browOutR: 2, mouthW: 7, mouthCurve: -6},
  focused: {...BASE, browInL: 3, browInR: 3, browOutL: 1, browOutR: 1, eyeL: 0.95, eyeR: 0.95, mouthW: 7},
  determined: {...BASE, browInL: 3.5, browInR: 3.5, browOutL: 1, browOutR: 1, eyeL: 0.95, eyeR: 0.95, mouthW: 7},
  calm: {...BASE, eyeL: 0, eyeR: 0, mouthW: 6, mouthCurve: 3},
  shout: {...BASE, eyeL: 1.28, eyeR: 1.28, browInL: -2.5, browInR: -2.5, browOutL: -2, browOutR: -2, mouthOpen: 1, mouthW: 8},
  smug: {...BASE, browInL: 2, browInR: 1, mouthW: 8, mouthCurve: 4, mouthSkew: -4},
  sad: {...BASE, browInL: -2.5, browInR: -2.5, browOutL: 2, browOutR: 2, eyeL: 0.95, eyeR: 0.95, mouthW: 7, mouthCurve: -6},
  /** The account theme ("bikin lo mikir"): one brow up, one flat, eyes up-sideways, small slanted mouth. */
  thinking: {...BASE, browInL: -3, browInR: 0, browOutL: -2, browOutR: -0.5, gazeX: 0.55, gazeY: -0.7, mouthW: 4, mouthCurve: -1, mouthSkew: 2},
  /** Both brows raised, eyes slightly wide and up, mouth a little open. */
  curious: {...BASE, browInL: -2.5, browInR: -2.5, browOutL: -2, browOutR: -2, eyeL: 1.15, eyeR: 1.15, gazeX: 0.3, gazeY: -0.2, mouthOpen: 0.25, mouthW: 4.5, mouthCurve: 1},
  embarrassed: {...BASE, browInL: -2.5, browInR: -2.5, browOutL: 1, browOutR: 1, eyeL: 0.9, eyeR: 0.9, gazeX: -0.4, gazeY: 0.5, mouthW: 5, mouthCurve: -2, mouthSkew: 2},
  proud: {...BASE, browInL: -2, browInR: -2, browOutL: -1, browOutR: -1, eyeL: 0.9, eyeR: 0.9, gazeY: -0.2, mouthW: 8, mouthCurve: 8},
  /** Different from worried: asymmetric brows + slanted mouth, eyes level. */
  confused: {...BASE, browInL: -3, browInR: 3, browOutL: -2, browOutR: 1, mouthW: 5, mouthCurve: 0, mouthSkew: 3, mouthOpen: 0.1},
  /** Attentive: brows a touch raised, eyes toward the viewer/board, mouth almost closed. */
  listening: {...BASE, browInL: -1.5, browInR: -1.5, browOutL: -1, browOutR: -1, eyeL: 1.05, eyeR: 1.05, mouthW: 5, mouthCurve: 1, mouthOpen: 0.05},
};

/** Interpolate two expressions field by field (k 0..1, clamped; k > 1 extrapolates = overshoot). */
export const mixExpr = (a: FaceVals, b: FaceVals, k: number): FaceVals => {
  const o = {} as FaceVals;
  (Object.keys(a) as (keyof FaceVals)[]).forEach((key) => (o[key] = lerp(a[key], b[key], k)));
  return o;
};

/** Gaze direction: pupil offset multiplier. 'right' = toward +x (facing direction, e.g. the board). */
export type Gaze = "center" | "left" | "right";
export const GAZE_X: Record<Gaze, number> = {left: -0.85, center: 0, right: 0.85};

/* ------------------------------------------------------------------ */
/* Mouth driven by word timestamps (VO lip-sync, minimum viable)       */
/* ------------------------------------------------------------------ */

export type Word = {word: string; start: number; end: number};

/**
 * Mouth openness 0..1 at a frame, from word timestamps ({word, start, end} in seconds,
 * same shape as words-f33.json). Mouth is OPEN while a word sounds, CLOSED in the gaps.
 * Rule: word longer than 0.25 s = open (1), shorter = mid (0.55). Attack ~0.04 s,
 * release ~0.05 s so the mouth does not snap.
 */
export const mouthAt = (frame: number, fps: number, words: Word[]): number => {
  const t = frame / fps;
  const w = words.find((wd) => t >= wd.start && t < wd.end);
  if (!w) return 0;
  const dur = w.end - w.start;
  const target = dur > 0.25 ? 1 : 0.55;
  const attack = clamp((t - w.start) / 0.04);
  const release = clamp((w.end - t) / 0.05);
  return target * attack * release;
};

/** Discrete mouth state for callers that prefer a label over a number. */
export const mouthState = (frame: number, fps: number, words: Word[]): "closed" | "mid" | "open" => {
  const v = mouthAt(frame, fps, words);
  return v >= 0.8 ? "open" : v >= 0.3 ? "mid" : "closed";
};

/* ------------------------------------------------------------------ */
/* emotions() recipe (ClaudeAnimationBase): acted expression change     */
/* ------------------------------------------------------------------ */

/**
 * Acted change from one expression to another at `atFrame` (30 fps assumed via fps).
 * Timeline (seconds relative to the change):
 *   [-0.10, 0)    anticipation: squash + eyes narrow toward a squint of `from`
 *   [0, 0.14)     swap under the squint: face interpolates from -> to while eyes stay narrow
 *   [0.14, 0.49)  overshoot "take": backOut ease past `to`, then settles
 *   [0.49, ...)   `to`, held
 * Returns FaceVals — pass it as the Stickman `face` prop.
 */
export const emotionTransition = (frame: number, fps: number, from: ExprName, to: ExprName, atFrame: number): FaceVals => {
  const a = EXPR_VALUES[from];
  const b = EXPR_VALUES[to];
  const squint = (v: FaceVals): FaceVals => ({...v, eyeL: v.eyeL * 0.55, eyeR: v.eyeR * 0.55, browInL: v.browInL + 1, browInR: v.browInR + 1});
  const dt = (frame - atFrame) / fps;
  if (dt < -0.1) return a;
  if (dt < 0) {
    // anticipation: ease into the squint
    return mixExpr(a, squint(a), eOut((dt + 0.1) / 0.1));
  }
  if (dt < 0.14) {
    // swap under the squint
    return mixExpr(squint(a), squint(b), dt / 0.14);
  }
  if (dt < 0.49) {
    // overshoot take: backOut easing extrapolates slightly past `to`, then settles
    return mixExpr(squint(b), b, backOut(clamp((dt - 0.14) / 0.35)));
  }
  return b;
};
