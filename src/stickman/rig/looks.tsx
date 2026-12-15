import React from "react";
import {C} from "../styles/palette";
import {Look} from "./Stickman";

/*
 * Starter looks: clothing colours and simple hair. Copy one, change the colours, and you have a new character.
 *   const TEACHER: Look = {...CASUAL, top: "#6B3E2E", coat: "#2A2D33"};
 */

/** Short hair cap, drawn over the top of the head (use as headExtra). */
export const ShortHair: React.FC<{color: string}> = ({color}) => (
  <path d="M -36 -4 A 36 36 0 0 1 36 -4 Q 0 -24 -36 -4 Z" fill={color} stroke={C.ink} strokeWidth={3} strokeLinejoin="round" />
);

/** Curly hair: a row of bumps around the top of the head (use as headBack, so it sits behind the face). */
export const CurlyHair: React.FC<{color: string}> = ({color}) => (
  <g fill={color} stroke={C.ink} strokeWidth={3}>
    <circle cx={-26} cy={-22} r={13} />
    <circle cx={-6} cy={-32} r={14} />
    <circle cx={16} cy={-32} r={14} />
    <circle cx={30} cy={-20} r={13} />
  </g>
);

/** Round glasses (use as headExtra, over the hair). */
export const RoundGlasses: React.FC = () => (
  <g fill="none" stroke={C.ink} strokeWidth={2.4}>
    <circle cx={-11} cy={-3} r={7} />
    <circle cx={11} cy={-3} r={7} />
    <line x1={-4} y1={-3} x2={4} y2={-3} />
  </g>
);

/**
 * Low ponytail, 2 segments + tie (rig Fase 2 — v1 was one stiff path).
 * Segment 1 (root) hangs from the head; segment 2 (tip) rotates around the joint
 * at (-40, 24) by `sway` degrees — the follow-through lag behind head movement.
 * The coordinator passes sway from head-tilt history (e.g. clamp((tiltNow - tiltThen) * 1.2, -18, 18));
 * sway = 0 renders the same silhouette as v1. The sage tie marks the root joint.
 * Use as headBack. Colour #2A2420 = the locked Blazer B hair.
 */
export const Ponytail: React.FC<{color: string; sway?: number}> = ({color, sway = 0}) => (
  <g fill={color} stroke={C.ink} strokeWidth={3} strokeLinejoin="round">
    {/* hair cap over the top of the head */}
    <path d="M -34 -18 A 36 36 0 0 1 34 -18 L 30 -34 Q 0 -44 -30 -34 Z" />
    {/* segment 1: root, from the tie down to the joint */}
    <path d="M -28 -12 Q -50 2 -45 22 L -34 25 Q -38 6 -20 -2 Z" />
    {/* segment 2: tip, lagging behind the head by `sway` degrees around the joint */}
    <g transform={`translate(-40 24) rotate(${sway}) translate(40 -24)`}>
      <path d="M -45 20 Q -54 38 -47 52 Q -45 58 -38 55 Q -42 38 -33 22 Z" />
    </g>
    {/* hair tie at the tail root */}
    <ellipse cx={-29} cy={-8} rx={7.5} ry={4.5} fill={C.sage} transform="rotate(-38 -29 -8)" />
  </g>
);

/** Plain casual look: green shirt, dark trousers, short hair. */
export const CASUAL: Look = {
  top: "#4E6B5A",
  trousers: "#2E3135",
  headExtra: <ShortHair color="#2A2420" />,
};

/** Orange shirt with curly hair. */
export const SHIRT_ORANGE: Look = {
  top: C.orange,
  sleeve: C.orange,
  headBack: <CurlyHair color="#3A2A1E" />,
};

/** Blue-grey jacket over a dark shirt, with glasses. */
export const JACKET_BLUE: Look = {
  top: "#2E3A4A",
  sleeve: "#2E3A4A",
  coat: "#3E4A5C",
  headExtra: (
    <g>
      <ShortHair color="#1E1E22" />
      <RoundGlasses />
    </g>
  ),
};

/** AksaraPikir narrator: white tee, open sage blazer, blue jeans, white sneakers, low ponytail. */
export const SAGE_BLAZER: Look = {
  top: "#F5F5F0",
  sleeve: C.sage,
  coat: C.sage,
  trousers: "#3E5C76",
  shoe: "#F2F2F2",
  headBack: <Ponytail color="#2A2420" />,
  headExtra: <ShortHair color="#2A2420" />,
};
