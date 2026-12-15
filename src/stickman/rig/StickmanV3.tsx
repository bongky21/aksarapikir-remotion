import React from 'react';
import {C} from '../styles/palette';
import {EXPR_VALUES, FaceVals, GAZE_X, Gaze, ExprName} from './expr';

/*
 * StickmanV3 — Duolingo-proportion revision of the v2 rig (Stickman.tsx untouched).
 * Head width = 100 units; everything else derives from it:
 *   head capsule/tombstone 100 x 120 (was a 72-diameter circle)
 *   torso 145 wide = 1.45x head width, 130 tall
 *   arms uniform capsules 38 thick (~ neck width 28, ~1/4 torso)
 *   shoulder: the arm's round end sits FULLY inside the torso outline
 *     (shoulder x = +/-52, arm half-width 19 -> outer edge 71 < torso half 72.5)
 *   hands circles diameter 50 = 1/2 head width (1.3x arm thickness)
 *   bent arm = two capsules sharing one round elbow (round linecaps; never a
 *     "banana arm" curve); hanging arms 9-15 deg from vertical (NEUTRAL3 sh +/-12)
 *   fingers only when the gesture needs them (CountPropV3), capsules 1/3 hand
 *     diameter, max 4-5 digits, never a "fork"
 *   eyes: upright white pills 30x40, centres ~39 apart, dark pupil pill 13x20 at
 *     the TOP of the eye + white shine dot on the same side in both eyes;
 *     emotion from lid/cheek cuts, NO eyebrows
 *   max one shade step per colour; never grey; floor shadow = pill, not oval
 *   layer order back->front: back hair -> back arm -> neck -> torso -> head/face
 *     -> held object -> gripping hand on top
 *
 * The v2 machinery is kept intact: numeric expressions (expr.ts), mouth from word
 * timestamps, gaze, 2-segment ponytail + sway, poses + 2-bone IK + HandProp.
 * Only the DRAWING (proportions + face rendering) changed, not the animation.
 *
 * Local space: origin = ground point between the feet, +x = facing direction, y down.
 * Angles are degrees; limb angles measured from straight down, + swings forward (+x).
 */

export const RIG3 = {
  headW: 100,
  headH: 120,
  headR: 50,
  torsoW: 145,
  torsoH: 130,
  neckW: 28,
  thigh: 78,
  shin: 76,
  legW: 26,
  upper: 64,
  fore: 58,
  armW: 38,
  handR: 25,
  outline: 3,
};

export type Expr = ExprName;

export type Pose = {
  hipL: number; kneeL: number; hipR: number; kneeR: number;
  shL: number; elL: number; shR: number; elR: number;
  lean: number;
  headTilt: number;
  look: number;
  lookY: number;
  bob: number;
  blink: number;
};

/** Hanging arms 9-15 deg from vertical (Duolingo) — v2 neutral was +/-6. */
export const NEUTRAL3: Pose = {
  hipL: 0, kneeL: 0, hipR: 0, kneeR: 0,
  shL: -12, elL: 8, shR: 12, elR: 8,
  lean: 0, headTilt: 0, look: 0, lookY: 0, bob: 0, blink: 0,
};

export type HandProp = (abs: number) => React.ReactNode;

export type Look = {
  top: string;
  sleeve?: string;
  trousers?: string;
  shoe?: string;
  skin?: string;
  build?: number;
  coat?: string;
  tie?: string;
  belt?: string;
  hat?: 'none' | 'cap' | 'beanie' | 'helmet';
  hatColor?: string;
  headBack?: React.ReactNode;
  headExtra?: React.ReactNode;
  back?: React.ReactNode;
  chest?: React.ReactNode;
  handR?: HandProp;
  handL?: HandProp;
  lower?: React.ReactNode;
  hideLegs?: boolean;
  noShadow?: boolean;
};

type Props = {
  x: number;
  y: number;
  scale?: number;
  facing?: number;
  pose?: Partial<Pose>;
  look: Look;
  expr?: Expr;
  face?: FaceVals;
  gaze?: Gaze;
  mouthOpen?: number;
  ponytailSway?: number;
  opacity?: number;
  anchor?: 'feet' | 'hip';
  footL?: Pt;
  footR?: Pt;
  reachL?: Pt;
  reachR?: Pt;
};

export type Pt = {x: number; y: number};

const rad = (d: number) => (d * Math.PI) / 180;
const degOf = (r: number) => (r * 180) / Math.PI;

export const ik2 = (dx: number, dy: number, l1: number, l2: number, bend: 1 | -1): [number, number] => {
  const d = Math.min(Math.max(Math.hypot(dx, dy), Math.abs(l1 - l2) + 0.01), l1 + l2 - 0.01);
  const phi = degOf(Math.atan2(dx, dy));
  const a = degOf(Math.acos((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)));
  const b = degOf(Math.acos((l2 * l2 + d * d - l1 * l1) / (2 * l2 * d)));
  return bend > 0 ? [phi + a, a + b] : [phi - a, a + b];
};

/** Capsule limb with an ink outline: thick ink line under a coloured line (round caps = shared round elbow). */
const Limb: React.FC<{len: number; w: number; color: string}> = ({len, w, color}) => (
  <>
    <line x1={0} y1={0} x2={0} y2={len} stroke={C.ink} strokeWidth={w + RIG3.outline * 2} strokeLinecap="round" />
    <line x1={0} y1={0} x2={0} y2={len} stroke={color} strokeWidth={w} strokeLinecap="round" />
  </>
);

/**
 * FaceV3 — Duolingo face, rendered from the same numeric FaceVals as v2
 * (so EXPR_VALUES / emotionTransition / mouthAt keep working unchanged):
 *   white pill eyes 30x40 (rx 15), centres 39 apart (x = +/-19.5, y = -10)
 *   dark pupil pill 13x20 at the TOP of the eye + white shine dot, same side in both eyes
 *   emotion from lid cuts (a lid line whose height/slope follows eye scale + brow values)
 *   and cheek arcs (happy/proud) — NO eyebrows are drawn in v3
 *   mouth scaled up for the 100-wide head (x1.7 on the v2 numbers)
 */
const FaceV3: React.FC<{face: FaceVals; look: number; lookY: number; blink: number}> = ({face, look, lookY, blink}) => {
  const fx = look * 14;
  const fy = lookY * 8;
  const eyeY = -10 + fy;

  const eye = (ex: number, scale: number) => {
    const s = Math.max(0, scale * (1 - blink));
    if (blink > 0.5 || s <= 0.08) {
      // Closed: a lid curve, no pill.
      return (
        <path
          d={`M ${ex - 13} ${eyeY} Q ${ex} ${eyeY + 5} ${ex + 13} ${eyeY}`}
          stroke={C.ink}
          strokeWidth={3}
          fill="none"
          strokeLinecap="round"
        />
      );
    }
    // Lid cut: its height follows the eye scale, its slope follows the brow value
    // (raised inner brow -> lid rises toward the nose). This is the emotion carrier.
    // The lid line rides just under the top rim of the pill, above the pupil top —
    // it never strikes through the pupil.
    const pillH = 40 * s;
    const pillY = eyeY - pillH / 2;
    const lidY = pillY + 2.5;
    // Lid slope is kept small and clamped: a steep lid reads as an angry eyebrow.
    const lidSlope = Math.max(-1.5, Math.min(1.5, (face.browInL + face.browInR) * 0.25));
    const pupilH = Math.max(4, 20 * s);
    const px = ex + face.gazeX * 5 + fx * 0.4;
    const py = pillY + 2 + pupilH / 2 + face.gazeY * 3; // pupil pill sits at the TOP of the eye
    return (
      <g>
        <rect
          x={ex - 15}
          y={pillY}
          width={30}
          height={pillH}
          rx={Math.max(2, 15 * s)}
          fill="#FFFFFF"
          stroke={C.ink}
          strokeWidth={3}
        />
        <rect x={px - 6.5} y={py - pupilH / 2} width={13} height={pupilH} rx={6.5} fill={C.ink} />
        <circle cx={px - 3} cy={py - 5} r={3} fill="#FFFFFF" />
        <line
          x1={ex - 11}
          y1={lidY}
          x2={ex + 11}
          y2={lidY + lidSlope}
          stroke={C.ink}
          strokeWidth={3}
          strokeLinecap="round"
        />
      </g>
    );
  };

  // Cheek arcs carry the smile for happy/proud (mouthCurve >= 5) — no brows, no blush blobs.
  const cheek =
    face.mouthCurve >= 5 ? (
      <g stroke={C.ink} strokeWidth={2.5} fill="none" strokeLinecap="round">
        <path d={`M ${fx - 30} ${eyeY + 26} Q ${fx - 19} ${eyeY + 31} ${fx - 8} ${eyeY + 26}`} />
        <path d={`M ${fx + 8} ${eyeY + 26} Q ${fx + 19} ${eyeY + 31} ${fx + 30} ${eyeY + 26}`} />
      </g>
    ) : null;

  const my = 30 + fy;
  const w = face.mouthW * 1.7;
  const open = face.mouthOpen;
  const wOpen = w * (1 + 0.35 * open);
  const curve = face.mouthCurve * 1.7;
  const skew = face.mouthSkew * 1.7;
  const mouth =
    open <= 0.12 ? (
      <path
        d={`M ${fx - w} ${my} Q ${fx} ${my + curve} ${fx + w} ${my + skew}`}
        stroke={C.ink}
        strokeWidth={3}
        fill="none"
        strokeLinecap="round"
      />
    ) : (
      <path
        d={`M ${fx - wOpen} ${my + skew * 0.5} Q ${fx} ${my + curve - open * 16} ${fx + wOpen} ${my + skew} Q ${fx} ${my + curve + open * 16} ${fx - wOpen} ${my + skew * 0.5} Z`}
        fill={C.ink}
      />
    );
  return (
    <g>
      {eye(fx - 19.5, face.eyeL)}
      {eye(fx + 19.5, face.eyeR)}
      {cheek}
      {mouth}
    </g>
  );
};

export const StickmanV3: React.FC<Props> = ({x, y, scale = 1, facing = 1, pose: pp, look, expr = 'neutral', face: faceProp, gaze = 'center', mouthOpen, ponytailSway = 0, opacity = 1, anchor = 'feet', footL, footR, reachL, reachR}) => {
  const p: Pose = {...NEUTRAL3, ...pp};
  const baseFace = faceProp ?? EXPR_VALUES[expr];
  const faceVals: FaceVals = {
    ...baseFace,
    gazeX: baseFace.gazeX + GAZE_X[gaze],
    ...(mouthOpen !== undefined ? {mouthOpen} : {}),
  };
  const headBack =
    look.headBack && React.isValidElement(look.headBack)
      ? React.cloneElement(look.headBack as React.ReactElement<{sway?: number}>, {sway: ponytailSway})
      : look.headBack;
  const build = look.build ?? 1;
  const tw = RIG3.torsoW * build;
  const skin = look.skin ?? C.bone;
  const sleeve = look.sleeve ?? look.top;
  const trousers = look.trousers ?? C.trousers;
  const shoe = look.shoe ?? C.shoe;

  const toRig = (q: Pt): Pt => ({x: (q.x - x) / (scale * (facing || 1)), y: (q.y - y) / scale});

  let hipY: number;
  if (anchor === 'hip') {
    hipY = p.bob;
  } else {
    const legExt = (h: number, k: number) => RIG3.thigh * Math.cos(rad(h)) + RIG3.shin * Math.cos(rad(h - k));
    hipY = -Math.max(legExt(p.hipL, p.kneeL), legExt(p.hipR, p.kneeR)) + p.bob;
  }

  const legHipX = (side: -1 | 1) => side * 16 * build;
  const solveLeg = (side: -1 | 1, target?: Pt) => {
    if (!target) return;
    const r = toRig(target);
    const [h, k] = ik2(r.x - legHipX(side) - 9, r.y - 9 - hipY, RIG3.thigh, RIG3.shin, 1);
    if (side < 0) {
      p.hipL = h;
      p.kneeL = k;
    } else {
      p.hipR = h;
      p.kneeR = k;
    }
  };
  solveLeg(-1, footL);
  solveLeg(1, footR);

  // Arm IK: hands reach world targets; solved in the (leaning) torso frame.
  const shY0 = -RIG3.torsoH + 22;
  const solveArm = (side: -1 | 1, target?: Pt) => {
    if (!target) return;
    const r = toRig(target);
    const lr = rad(p.lean);
    const sx = side * 52;
    const shX = sx * Math.cos(lr) - shY0 * Math.sin(lr);
    const shYw = hipY + sx * Math.sin(lr) + shY0 * Math.cos(lr);
    const vx = r.x - shX;
    const vy = r.y - shYw;
    const tx = vx * Math.cos(-lr) - vy * Math.sin(-lr);
    const ty = vx * Math.sin(-lr) + vy * Math.cos(-lr);
    const [s, e] = ik2(tx, ty, RIG3.upper, RIG3.fore + RIG3.handR * 0.2, -1);
    if (side < 0) {
      p.shL = s;
      p.elL = e;
    } else {
      p.shR = s;
      p.elR = e;
    }
  };
  solveArm(-1, reachL);
  solveArm(1, reachR);

  const shadowY = footL || footR ? toRig(footR ?? footL!).y : anchor === 'hip' ? hipY + RIG3.thigh + RIG3.shin : 0;

  const leg = (h: number, k: number, dx: number, key: string) => (
    <g key={key} transform={`translate(${dx} ${hipY}) rotate(${-h})`}>
      <Limb len={RIG3.thigh} w={RIG3.legW} color={trousers} />
      <g transform={`translate(0 ${RIG3.thigh}) rotate(${k})`}>
        <Limb len={RIG3.shin} w={RIG3.legW} color={trousers} />
        <g transform={`translate(0 ${RIG3.shin}) rotate(${h - k})`}>
          <ellipse cx={9} cy={3} rx={19} ry={9} fill={shoe} stroke={C.ink} strokeWidth={2.5} />
        </g>
      </g>
    </g>
  );

  const shY = -RIG3.torsoH + 22;
  const arm = (sh: number, el: number, side: -1 | 1, prop: HandProp | undefined, key: string) => (
    <g key={key} transform={`translate(${side * 52} ${shY}) rotate(${-sh})`}>
      <Limb len={RIG3.upper} w={RIG3.armW} color={sleeve} />
      <g transform={`translate(0 ${RIG3.upper}) rotate(${-el})`}>
        <Limb len={RIG3.fore} w={RIG3.armW} color={sleeve} />
        <g transform={`translate(0 ${RIG3.fore})`}>
          {prop ? <g transform={`rotate(${sh + el - p.lean})`}>{prop(sh + el - p.lean)}</g> : null}
          <circle r={RIG3.handR} fill={skin} stroke={C.ink} strokeWidth={RIG3.outline} />
        </g>
      </g>
    </g>
  );

  // Head centre sits at -torsoH - 68: capsule bottom (-138) leaves an 8px neck glimpse
  // above the torso top (-130). Neck (28 wide) is drawn behind the torso, per layer order.
  const headCenterY = -RIG3.torsoH - 68;
  const head = (
    <g transform={`translate(0 ${-RIG3.torsoH + 4}) rotate(${p.headTilt}) translate(0 ${headCenterY + RIG3.torsoH - 4})`}>
      {headBack}
      <rect x={-50} y={-60} width={100} height={120} rx={50} fill={skin} stroke={C.ink} strokeWidth={RIG3.outline} />
      <FaceV3 face={faceVals} look={p.look} lookY={p.lookY} blink={p.blink} />
      {look.headExtra}
    </g>
  );

  const neck = <rect x={-RIG3.neckW / 2} y={-RIG3.torsoH - 30} width={RIG3.neckW} height={38} fill={skin} />;

  const torso = (
    <g>
      <rect x={-tw / 2} y={-RIG3.torsoH} width={tw} height={RIG3.torsoH + 8} rx={14} fill={look.top} stroke={C.ink} strokeWidth={RIG3.outline} />
      {look.coat ? (
        <g>
          <path
            d={`M ${-tw / 2} ${-RIG3.torsoH + 12} Q ${-tw / 2} ${-RIG3.torsoH} ${-tw / 2 + 14} ${-RIG3.torsoH} L ${-8} ${-RIG3.torsoH} L ${-6} ${22} L ${-tw / 2} ${22} Z`}
            fill={look.coat}
            stroke={C.ink}
            strokeWidth={RIG3.outline}
            strokeLinejoin="round"
          />
          <path
            d={`M ${tw / 2} ${-RIG3.torsoH + 12} Q ${tw / 2} ${-RIG3.torsoH} ${tw / 2 - 14} ${-RIG3.torsoH} L ${8} ${-RIG3.torsoH} L ${6} ${22} L ${tw / 2} ${22} Z`}
            fill={look.coat}
            stroke={C.ink}
            strokeWidth={RIG3.outline}
            strokeLinejoin="round"
          />
        </g>
      ) : null}
      {look.tie ? (
        <g>
          <path d={`M -11 ${-RIG3.torsoH} L 0 ${-RIG3.torsoH + 12} L 11 ${-RIG3.torsoH} Z`} fill={C.bone} />
          <path d={`M -5 ${-RIG3.torsoH + 10} L 5 ${-RIG3.torsoH + 10} L 7 ${-40} L 0 ${-30} L -7 ${-40} Z`} fill={look.tie} stroke={C.ink} strokeWidth={1.6} />
        </g>
      ) : null}
      {look.belt ? <rect x={-tw / 2 + 1} y={-6} width={tw - 2} height={9} fill={look.belt} /> : null}
      {look.chest ? <g transform={`translate(${tw * 0.2} ${-RIG3.torsoH * 0.62})`}>{look.chest}</g> : null}
    </g>
  );

  return (
    <g transform={`translate(${x} ${y}) scale(${scale * facing} ${scale})`} opacity={opacity}>
      {/* Floor shadow = pill, not oval */}
      {look.noShadow ? null : (
        <rect x={-65} y={shadowY - 2} width={130} height={12} rx={6} fill={C.ink} opacity={0.35} />
      )}
      {look.hideLegs ? null : [leg(p.hipL, p.kneeL, -16 * build, 'lL'), leg(p.hipR, p.kneeR, 16 * build, 'lR')]}
      <g transform={`translate(0 ${hipY}) rotate(${p.lean})`}>
        {look.back}
        {arm(p.shL, p.elL, -1, look.handL, 'aL')}
        {neck}
        {torso}
        {head}
        {arm(p.shR, p.elR, 1, look.handR, 'aR')}
      </g>
      {look.lower}
    </g>
  );
};
