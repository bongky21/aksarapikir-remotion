import React from 'react';
import {C} from '../styles/palette';
import {Look} from './StickmanV3';

/*
 * SAGE_BLAZER_V3 — the locked AksaraPikir look, rescaled for the V3 rig
 * (head capsule 100x120, torso 145 wide). Same colours as v2 SAGE_BLAZER:
 * white tee, open sage blazer, blue jeans, white sneakers, low ponytail.
 * v2 looks.tsx is untouched.
 */

/** Short hair cap over the top of the 100x120 head capsule (use as headExtra).
 * The top arc (r 52, from y=-8) reaches y=-60 — exactly the head's top — so no
 * skin sliver shows above the hair (the old r-50 arc stopped at -48 and read as
 * a headband, then a beanie). Bottom edge is a gentle curtain curve: it dips to
 * -20 at the sides and rises to ~-26 in the middle, clearing the eye tops (-30). */
export const ShortHairV3: React.FC<{color: string}> = ({color}) => (
  <path
    d="M -52 -8 A 52 52 0 0 1 52 -8 L 50 -20 Q 0 -32 -50 -20 Z"
    fill={color}
    stroke={C.ink}
    strokeWidth={3}
    strokeLinejoin="round"
  />
);

/**
 * Low ponytail, 2 segments + tie, rescaled for the V3 head (v2 Ponytail was drawn
 * for a 72-diameter head). Segment 1 (root) hangs from the head; segment 2 (tip)
 * rotates around the joint at (-50, 30) by `sway` degrees — follow-through lag.
 * Use as headBack. Colour #2A2420 = the locked Blazer B hair.
 */
export const PonytailV3: React.FC<{color: string; sway?: number}> = ({color, sway = 0}) => (
  <g fill={color} stroke={C.ink} strokeWidth={3} strokeLinejoin="round">
    {/* hair cap over the top of the head — r 52, slightly larger than the head,
        so it reads as hair volume behind the head, not a stripe (arc top -62
        covers the head's top at -60) */}
    <path d="M -52 -10 A 52 52 0 0 1 52 -10 L 46 -32 Q 0 -58 -46 -32 Z" />
    {/* segment 1: root, from the tie down to the joint */}
    <path d="M -36 -14 Q -62 4 -56 28 L -44 32 Q -48 8 -26 -2 Z" />
    {/* segment 2: tip, lagging behind the head by `sway` degrees around the joint */}
    <g transform={`translate(-50 30) rotate(${sway}) translate(50 -30)`}>
      <path d="M -56 26 Q -68 52 -58 72 Q -55 80 -46 76 Q -52 52 -40 28 Z" />
    </g>
    {/* hair tie at the tail root */}
    <ellipse cx={-38} cy={-10} rx={9} ry={5.5} fill={C.sage} transform="rotate(-38 -38 -10)" />
  </g>
);

/** AksaraPikir narrator, V3 proportions: white tee, open sage blazer, blue jeans, white sneakers, low ponytail. */
export const SAGE_BLAZER_V3: Look = {
  top: '#F5F5F0',
  sleeve: C.sage,
  coat: C.sage,
  trousers: '#3E5C76',
  shoe: '#F2F2F2',
  headBack: <PonytailV3 color="#2A2420" />,
  headExtra: <ShortHairV3 color="#2A2420" />,
};
