import React from "react";
import {C} from "../styles/palette";
import {HandProp} from "./Stickman";

/*
 * Hand props (rig Fase 2): things drawn at the end of an arm. A HandProp receives the
 * absolute forearm angle and should counter-rotate by it (rotate(-abs)) when the prop
 * must stay upright, e.g. a book. The hand circle is drawn over the prop's base, so
 * the prop reads as gripped. Use via look.handR / look.handL, e.g.:
 *   look={{...SAGE_BLAZER, handR: BookProp()}} with pose holdBook(idle(t), 1)
 */

/** A small book held upright in the hand (the signature prop). Cover colour defaults to sage. */
export const BookProp = (cover: string = C.sage): HandProp => (abs) => (
  <g transform={`rotate(${-abs})`}>
    <g transform="translate(-4 -46)">
      <rect x={0} y={0} width={30} height={42} rx={3} fill={cover} stroke={C.ink} strokeWidth={2.5} />
      <rect x={5} y={2} width={23} height={38} fill="#F5F5F0" stroke={C.ink} strokeWidth={2} />
      <line x1={10} y1={11} x2={23} y2={11} stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
      <line x1={10} y1={18} x2={23} y2={18} stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
      <line x1={10} y1={25} x2={23} y2={25} stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
    </g>
  </g>
);

/** Raised fingers above the hand: n = 1..5. Pair with pose counting().
 * Fingers are drawn in prop-local +y — past the wrist, continuing the forearm's
 * direction — so they stick OUT of the hand instead of lying back along the arm. */
export const CountProp = (n: number): HandProp => (abs) => {
  const count = Math.min(Math.max(Math.round(n), 0), 5);
  return (
    <g transform={`rotate(${-abs})`}>
      {Array.from({length: count}, (_, i) => {
        const x = count === 1 ? 0 : -12 + (i * 24) / (count - 1);
        return <line key={i} x1={x} y1={9} x2={x} y2={26} stroke={C.ink} strokeWidth={4.5} strokeLinecap="round" />;
      })}
    </g>
  );
};
