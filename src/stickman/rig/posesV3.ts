import {NEUTRAL3, Pose, RIG3} from './StickmanV3';
import {blinkAt, mix} from './poses';
import {clamp, lerp, noise} from '../motion/ease';

/*
 * posesV3 — the v2 pose generators re-based on NEUTRAL3 (Duolingo proportions).
 * Angles are scale-free, so the v2 pose logic transfers verbatim; only the base
 * pose (hanging arms 9-15 deg) and the stride length (longer legs) change.
 * v2 poses.ts is untouched. mix / blinkAt are re-used from v2 (pure functions).
 */

export {mix, blinkAt};

/** Ground distance covered by one full walk cycle (longer legs than v2). */
export const STRIDE3 = 4 * (RIG3.thigh + RIG3.shin) * Math.sin((24 * Math.PI) / 180) * 0.9;

/** Standing idle: breathing bob, slight arm sway, occasional blink. */
export const idle3 = (t: number, seed = 0): Pose => ({
  ...NEUTRAL3,
  bob: Math.sin(t * 2.2 + seed) * 1.4,
  shL: -12 + noise(t * 0.6, seed) * 3,
  shR: 12 + noise(t * 0.6, seed + 3) * 3,
  elL: 8,
  elR: 8,
  headTilt: noise(t * 0.4, seed + 5) * 2.5,
  blink: blinkAt(t, seed),
});

/** Walk cycle driven by phase (one unit = one stride). */
export const walk3 = (phase: number, t = 0, seed = 0): Pose => {
  const a = phase * Math.PI * 2;
  const s = Math.sin(a);
  const liftL = Math.max(0, Math.sin(a + Math.PI / 2));
  const liftR = Math.max(0, Math.sin(a - Math.PI / 2));
  return {
    ...NEUTRAL3,
    hipL: 24 * s,
    hipR: -24 * s,
    kneeL: 8 + 34 * liftL * (s > 0 ? 1 : 0.4),
    kneeR: 8 + 34 * liftR * (s < 0 ? 1 : 0.4),
    shL: -20 * s,
    shR: 20 * s,
    elL: 14 + 8 * Math.max(0, -s),
    elR: 14 + 8 * Math.max(0, s),
    lean: 4,
    bob: -Math.abs(Math.cos(a)) * 5 + 2,
    blink: blinkAt(t, seed),
  };
};

/** Sitting on a seat at shin height (thighs forward, shins down). Pair with seatedAnchorV3 and anchor="hip". */
export const sit3 = (t = 0, seed = 0): Pose => ({
  ...idle3(t, seed),
  hipL: 88,
  kneeL: 88,
  hipR: 90,
  kneeR: 90,
  lean: 6,
});

/** Typing while seated: forearms forward, alternating finger taps. */
export const typing3 = (t: number, seed = 0): Pose => ({
  ...sit3(t, seed),
  shL: 58 + Math.sin(t * 17) * 3,
  elL: 34,
  shR: 60 + Math.sin(t * 17 + 2) * 3,
  elR: 32,
  lean: 12,
  headTilt: 6,
  look: 0.6,
  lookY: 0.2,
});

/** Pointing forward with the right arm (k 0..1). */
export const point3 = (base: Pose, k: number, height = 95): Pose => ({
  ...base,
  shR: lerp(base.shR, height, k),
  elR: lerp(base.elR, 4, k),
  look: lerp(base.look, 0.8, k),
});

/** Both arms up (cheer). */
export const cheer3 = (t: number, seed = 0): Pose => ({
  ...idle3(t, seed),
  shL: -160 + Math.sin(t * 8) * 6,
  elL: -10,
  shR: 160 + Math.sin(t * 8 + 1) * 6,
  elR: 10,
  bob: -Math.abs(Math.sin(t * 6)) * 8,
});

/** Open-palm present: both arms forward, presenting the board/book (k 0..1). */
export const present3 = (base: Pose, k: number): Pose => ({
  ...base,
  shL: lerp(base.shL, 72, k),
  elL: lerp(base.elL, 6, k),
  shR: lerp(base.shR, 98, k),
  elR: lerp(base.elR, 6, k),
  lean: lerp(base.lean, 4, k),
  look: lerp(base.look, 0.8, k),
});

/** Hold a book in the right hand at chest height. Pair with look.handR = BookPropV3(). */
export const holdBook3 = (base: Pose, k: number): Pose => ({
  ...base,
  shR: lerp(base.shR, 52, k),
  elR: lerp(base.elR, 72, k),
  shL: lerp(base.shL, -10, k),
  elL: lerp(base.elL, 14, k),
  lean: lerp(base.lean, 3, k),
  look: lerp(base.look, 0.4, k),
});

/** Counting: right hand raised; the finger count is drawn by look.handR = CountPropV3(n). */
export const counting3 = (base: Pose, k: number): Pose => ({
  ...base,
  shR: lerp(base.shR, 118, k),
  elR: lerp(base.elR, 18, k),
  shL: lerp(base.shL, -8, k),
  elL: lerp(base.elL, 10, k),
  lean: lerp(base.lean, 2, k),
  look: lerp(base.look, 0.5, k),
});

/** Counting with the LEFT hand (mirror of counting3). Used when the character
 * stands on the RIGHT of the frame (PayoffScene): the right-hand count would
 * run off the frame edge, while the left hand counts toward the panel side. */
export const countingLeft3 = (base: Pose, k: number): Pose => ({
  ...base,
  shL: lerp(base.shL, -118, k),
  elL: lerp(base.elL, 18, k),
  shR: lerp(base.shR, -8, k),
  elR: lerp(base.elR, 10, k),
  lean: lerp(base.lean, -2, k),
  look: lerp(base.look, -0.5, k),
});

/** Cheer with the arms 8 deg tighter (sh +/-168 instead of +/-160). The wide
 * cheer put the left hand half behind the quote panel at x=350; the narrow
 * version keeps both hands visible and inside the frame. */
export const cheerNarrow3 = (t: number, seed = 0): Pose => ({
  ...cheer3(t, seed),
  shL: -168 + Math.sin(t * 8) * 6,
  elL: -10,
  shR: 168 + Math.sin(t * 8 + 1) * 6,
  elR: 10,
});

/** Thinking: right hand to chin. Pairs with the thinking expression. */
export const thinkingPose3 = (base: Pose, k: number): Pose => ({
  ...base,
  shR: lerp(base.shR, 58, k),
  elR: lerp(base.elR, 118, k),
  lean: lerp(base.lean, 5, k),
  headTilt: lerp(base.headTilt, 9, k),
  look: lerp(base.look, 0.5, k),
  lookY: lerp(base.lookY, -0.4, k),
});

export const clampK = clamp;
