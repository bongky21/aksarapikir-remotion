import React from 'react';
import {C} from '../styles/palette';
import {V3} from '../styles/paletteV3';
import {HandProp} from './StickmanV3';

/*
 * Hand props for the V3 rig (v2 props.tsx untouched). Rescaled for the bigger
 * hands (diameter 50) and thicker arms. A HandProp receives the absolute forearm
 * angle and counter-rotates by it when the prop must stay upright. The hand
 * circle is drawn over the prop's base, so the prop reads as gripped.
 */

/** A book held upright in the hand (the signature prop). Amber cover, cream pages, sage bookmark. */
export const BookPropV3 = (cover: string = V3.amber): HandProp => (abs) => (
  <g transform={`rotate(${-abs})`}>
    <g transform="translate(-8 -72)">
      {/* bookmark ribbon hanging below the pages */}
      <rect x={30} y={58} width={8} height={16} fill={V3.sage} stroke={C.ink} strokeWidth={2} />
      <rect x={0} y={0} width={48} height={64} rx={4} fill={cover} stroke={C.ink} strokeWidth={3} />
      <rect x={8} y={3} width={36} height={58} fill={V3.cream} stroke={C.ink} strokeWidth={2.5} />
      <line x1={15} y1={16} x2={37} y2={16} stroke={C.ink} strokeWidth={2.5} strokeLinecap="round" />
      <line x1={15} y1={26} x2={37} y2={26} stroke={C.ink} strokeWidth={2.5} strokeLinecap="round" />
      <line x1={15} y1={36} x2={37} y2={36} stroke={C.ink} strokeWidth={2.5} strokeLinecap="round" />
      <line x1={15} y1={46} x2={30} y2={46} stroke={C.ink} strokeWidth={2.5} strokeLinecap="round" />
    </g>
  </g>
);

/**
 * Raised fingers above the hand: n = 1..5. Pair with pose counting3().
 * Fingers are capsules 1/3 of the hand diameter (hand diameter 50 -> ~14 wide),
 * max 5 digits, drawn in prop-local +y — past the wrist, continuing the forearm's
 * direction — so they stick OUT of the hand instead of lying back along the arm.
 */
export const CountPropV3 = (n: number): HandProp => (abs) => {
  const count = Math.min(Math.max(Math.round(n), 0), 5);
  return (
    <g transform={`rotate(${-abs})`}>
      {Array.from({length: count}, (_, i) => {
        const x = count === 1 ? 0 : -26 + (i * 52) / (count - 1);
        // Bone capsule with an ink outline — solid ink alone read as a black rake.
        return (
          <g key={i}>
            <line x1={x} y1={10} x2={x} y2={44} stroke={C.ink} strokeWidth={16} strokeLinecap="round" />
            <line x1={x} y1={10} x2={x} y2={44} stroke={C.bone} strokeWidth={11} strokeLinecap="round" />
          </g>
        );
      })}
    </g>
  );
};
