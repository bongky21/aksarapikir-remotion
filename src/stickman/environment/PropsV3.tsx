import React, {useId} from 'react';
import {C, FONT} from '../styles/palette';
import {V3} from '../styles/paletteV3';
import {FLOOR} from './Furniture';

/*
 * PropsV3 — BUILT props for the v3 scenes (v2 Furniture.tsx untouched).
 * Rule from the round-4 diagnosis: a prop is a built object (frame, stand, shadow,
 * texture, real labels), never a plain rectangle + text. One prop per contact
 * surface — the desk set below is a GROUP of separate props, not one fused blob.
 * World space, y down, FLOOR = 420.
 */

const sid = (s: string) => s.replace(/[^a-zA-Z0-9]/g, '');

/* ------------------------------------------------------------------ */
/* Babbage board — framed paper on a stand: wood frame, corner screws,  */
/* ruled paper with a tone patch, gear sketch, stand legs + crossbar.    */
/* ------------------------------------------------------------------ */
export const BabbageBoardV3: React.FC<{x: number; y?: number; w?: number; h?: number}> = ({
  x,
  y = FLOOR,
  w = 560,
  h = 460,
}) => {
  const top = y - h;
  const legH = FLOOR - y - 18;
  return (
    <g>
      {/* stand legs + crossbar (only when the board floats above the floor; skipped when y = FLOOR) */}
      {legH > 30 ? (
        <>
          <rect x={x - w / 2 + 60} y={y + 18} width={16} height={legH} fill={V3.woodDark} />
          <rect x={x + w / 2 - 76} y={y + 18} width={16} height={legH} fill={V3.woodDark} />
          <rect x={x - w / 2 + 60} y={y + legH / 2} width={w - 120} height={12} fill={V3.woodDark} />
        </>
      ) : null}
      {/* wood frame */}
      <rect
        x={x - w / 2 - 18}
        y={top - 18}
        width={w + 36}
        height={h + 36}
        rx={8}
        fill={V3.wood}
        stroke={C.ink}
        strokeWidth={3}
      />
      <rect x={x - w / 2 - 10} y={top - 10} width={w + 20} height={h + 20} rx={4} fill="none" stroke={V3.steel} strokeWidth={2} />
      {/* paper */}
      <rect x={x - w / 2} y={top} width={w} height={h} fill={V3.cream} />
      <rect x={x + w / 2 - 150} y={top} width={150} height={h} fill={V3.creamDark} opacity={0.55} />
      {/* ruled lines */}
      {[300, 340, 380, 420].map((dy) => (
        <line key={dy} x1={x - w / 2 + 40} y1={top + dy} x2={x + w / 2 - 40} y2={top + dy} stroke={C.ink} strokeWidth={2} opacity={0.12} />
      ))}
      {/* corner screws */}
      {[
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1],
      ].map(([sx, sy], i) => (
        <circle
          key={i}
          cx={x + sx * (w / 2 + 9)}
          cy={top + (sy < 0 ? 9 : h + 9)}
          r={6}
          fill={V3.steel}
          stroke={C.ink}
          strokeWidth={2}
        />
      ))}
      {/* gear sketch (amber accent — the single meaningful element on the board) */}
      <g transform={`translate(${x + 168} ${top + 92})`}>
        <circle r={34} fill={V3.amber} stroke={C.ink} strokeWidth={3} />
        {Array.from({length: 8}, (_, i) => {
          const a = (i / 8) * Math.PI * 2;
          return (
            <rect
              key={i}
              x={-6}
              y={-46}
              width={12}
              height={14}
              fill={V3.amber}
              stroke={C.ink}
              strokeWidth={2}
              transform={`rotate(${(a * 180) / Math.PI})`}
            />
          );
        })}
        <circle r={12} fill={V3.cream} stroke={C.ink} strokeWidth={3} />
      </g>
      <text x={x - 60} y={top + 128} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={96} fill={C.ink}>
        1830
      </text>
      <text x={x} y={top + 208} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={54} fill={C.ink}>
        BABBAGE
      </text>
      <text
        x={x}
        y={top + 258}
        textAnchor="middle"
        fontFamily={FONT}
        fontWeight={700}
        fontSize={24}
        letterSpacing={4}
        fill={C.ink}
        opacity={0.75}
      >
        ANALYTICAL ENGINE
      </text>
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Monitor — bezel + stand + screen glow. `screen` is drawn inside the   */
/* screen rectangle (local coordinates 0..w, 0..h).                      */
/* ------------------------------------------------------------------ */
export const EniacMonitorV3: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  screen?: React.ReactNode;
}> = ({x, y, w = 300, h = 180, screen}) => {
  const id = 'm3' + sid(useId());
  return (
    <g>
      {/* stand neck + base (below the bezel bottom edge y) */}
      <rect x={x - 12} y={y} width={24} height={40} fill={V3.steel} />
      <rect x={x - 58} y={y + 36} width={116} height={10} rx={4} fill={V3.steel} stroke={C.ink} strokeWidth={2.5} />
      {/* bezel */}
      <rect x={x - w / 2 - 10} y={y - h - 10} width={w + 20} height={h + 20} rx={8} fill={C.ink} />
      <defs>
        <clipPath id={id}>
          <rect x={x - w / 2} y={y - h} width={w} height={h} />
        </clipPath>
      </defs>
      <rect x={x - w / 2} y={y - h} width={w} height={h} fill={V3.screen} />
      <g clipPath={`url(#${id})`} opacity={1}>
        <ellipse cx={x} cy={y - h / 2} rx={w * 0.7} ry={h * 0.7} fill={V3.cyan} opacity={0.1} />
        <g transform={`translate(${x - w / 2} ${y - h})`}>{screen}</g>
      </g>
    </g>
  );
};

/** ENIAC monitor screen: a real bar chart — 3 bars labelled with build years + axis. */
export const EniacScreenV3: React.FC = () => (
  <g>
    <text x={14} y={30} fontFamily={FONT} fontSize={24} fontWeight={800} fill={V3.cyan}>
      ENIAC
    </text>
    <text x={286} y={30} textAnchor="end" fontFamily={FONT} fontSize={18} fontWeight={700} fill={V3.cream} opacity={0.8}>
      1945 • NYALA
    </text>
    <line x1={14} y1={148} x2={286} y2={148} stroke={V3.cream} strokeWidth={2} opacity={0.5} />
    {[
      {h: 52, label: '1943', color: V3.cyan},
      {h: 74, label: '1944', color: V3.amber},
      {h: 96, label: '1945', color: V3.cyan},
    ].map((b, i) => (
      <g key={b.label}>
        <rect x={36 + i * 84} y={148 - b.h} width={48} height={b.h} fill={b.color} opacity={0.9} />
        <text x={60 + i * 84} y={170} textAnchor="middle" fontFamily={FONT} fontSize={17} fontWeight={700} fill={V3.cream}>
          {b.label}
        </text>
      </g>
    ))}
  </g>
);

/** PC monitor screen: the house — "komputer masuk rumah". */
export const HouseScreenV3: React.FC = () => (
  <g>
    <rect x={0} y={0} width={300} height={180} fill={V3.screen} />
    <path d="M 60 96 L 150 36 L 240 96 Z" fill={V3.amber} stroke={C.ink} strokeWidth={3} strokeLinejoin="round" />
    <rect x={78} y={96} width={144} height={64} fill={V3.bone} stroke={C.ink} strokeWidth={3} />
    <rect x={132} y={122} width={36} height={38} fill={V3.amber} stroke={C.ink} strokeWidth={2.5} />
    <rect x={92} y={108} width={24} height={24} fill={V3.cyan} stroke={C.ink} strokeWidth={2} />
    <rect x={184} y={108} width={24} height={24} fill={V3.cyan} stroke={C.ink} strokeWidth={2} />
  </g>
);

/* ------------------------------------------------------------------ */
/* Vacuum tube vs transistor — macro size contrast. The tube is ~2.7x    */
/* the transistor: the small thing is the point of the scene.            */
/* ------------------------------------------------------------------ */
export const VacuumVsTransistorV3: React.FC<{x: number; y?: number}> = ({x, y = FLOOR}) => (
  <g>
    {/* --- vacuum tube (big), left --- */}
    <g transform={`translate(${x - 190} 0)`}>
      {/* glass bulb */}
      <path
        d="M -85 -76 L -85 -166 Q -85 -336 0 -336 Q 85 -336 85 -166 L 85 -76 Z"
        fill={V3.glass}
        stroke={C.ink}
        strokeWidth={3}
      />
      <ellipse cx={0} cy={-200} rx={60} ry={90} fill="#FFFFFF" opacity={0.25} />
      {/* filament */}
      <path
        d="M -44 -120 L -22 -160 L 0 -120 L 22 -160 L 44 -120"
        fill="none"
        stroke={V3.amber}
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1={-44} y1={-120} x2={-44} y2={-76} stroke={V3.amber} strokeWidth={4} />
      <line x1={44} y1={-120} x2={44} y2={-76} stroke={V3.amber} strokeWidth={4} />
      {/* metal base + pins */}
      <rect x={-70} y={-76} width={140} height={46} fill={V3.steel} stroke={C.ink} strokeWidth={3} />
      {[-40, 0, 40].map((px) => (
        <line key={px} x1={px} y1={-30} x2={px} y2={-4} stroke={V3.steel} strokeWidth={8} strokeLinecap="round" />
      ))}
      {/* tag pinned on the TOP of the bulb (sage — the secondary, so the amber
          transistor tag stays the hero; the old mid-bulb tag sat exactly at
          pointing-arm height and was covered by the arm) */}
      <g transform="translate(0 -260)">
        <rect x={-105} y={-22} width={210} height={44} rx={6} fill={V3.sage} stroke={C.ink} strokeWidth={2.5} />
        <text x={0} y={8} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill={C.ink}>
          TABUNG VAKUM
        </text>
      </g>
    </g>
    {/* --- transistor (small), right --- */}
    <g transform={`translate(${x + 190} 0)`}>
      <rect x={-60} y={-10} width={120} height={12} rx={4} fill={V3.cream} stroke={C.ink} strokeWidth={2.5} />
      {/* metal can */}
      <rect x={-45} y={-150} width={90} height={110} fill={V3.steelLight} stroke={C.ink} strokeWidth={3} />
      <rect x={15} y={-150} width={30} height={110} fill={V3.steel} opacity={0.55} />
      <ellipse cx={0} cy={-150} rx={45} ry={12} fill={V3.steel} stroke={C.ink} strokeWidth={3} />
      <circle cx={0} cy={-150} r={10} fill={V3.amber} stroke={C.ink} strokeWidth={2.5} />
      {/* 3 legs */}
      {[-28, 0, 28].map((px) => (
        <line key={px} x1={px} y1={-40} x2={px} y2={-10} stroke={V3.steel} strokeWidth={7} strokeLinecap="round" />
      ))}
      {/* tag pinned ON the can — the amber accent of this scene */}
      <g transform="translate(0 -95)">
        <rect x={-105} y={-30} width={210} height={60} rx={6} fill={V3.amber} stroke={C.ink} strokeWidth={2.5} />
        <text x={0} y={-2} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill={C.ink}>
          TRANSISTOR
        </text>
        <text x={0} y={22} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={18} fill={C.ink} opacity={0.8}>
          1947 • BELL LABS
        </text>
      </g>
    </g>
  </g>
);

/* ------------------------------------------------------------------ */
/* Office chair, rescaled for the V3 rig (seat ~200 above the floor —    */
/* a v2 chair at seat 87 would put the V3 character's feet through the   */
/* floor). Matches seatedAnchorV3 in rig/seatV3.ts.                      */
/* ------------------------------------------------------------------ */
export const ChairV3: React.FC<{x: number; y?: number; facing?: 1 | -1; seat?: number}> = ({
  x,
  y = FLOOR,
  facing = 1,
  seat = 200,
}) => (
  <g transform={`translate(${x} ${y}) scale(${facing} 1)`}>
    {/* post + 5-star base */}
    <line x1={0} y1={-seat + 6} x2={0} y2={-18} stroke={V3.steel} strokeWidth={10} />
    <path d="M -78 -4 L 78 -4" stroke={V3.steel} strokeWidth={8} strokeLinecap="round" />
    <circle cx={-78} cy={-2} r={9} fill={C.ink} />
    <circle cx={78} cy={-2} r={9} fill={C.ink} />
    {/* seat */}
    <rect x={-105} y={-seat - 26} width={210} height={26} rx={10} fill="#2B2D31" stroke={C.ink} strokeWidth={3} />
    {/* backrest on the -x side */}
    <rect x={-132} y={-seat - 26 - 330} width={30} height={340} rx={12} fill="#2B2D31" stroke={C.ink} strokeWidth={3} />
  </g>
);

/* ------------------------------------------------------------------ */
/* Desk set — a GROUP of separate props (desk, monitor, keyboard,       */
/* papers, cable), each its own element on its own contact surface.     */
/* `top` = desk-top height above the floor; monitor bottom = desk top.  */
/* ------------------------------------------------------------------ */
export const EniacDeskSetV3: React.FC<{
  x?: number;
  w?: number;
  top?: number;
  y?: number;
  monitorX?: number;
  screen?: 'eniac' | 'house';
}> = ({x = 280, w = 560, top = 311, y = FLOOR, monitorX = 340, screen = 'eniac'}) => {
  const deskTop = y - top;
  return (
    <g>
      {/* desk: top + two legs */}
      <rect x={x - w / 2} y={deskTop} width={w} height={20} rx={4} fill={V3.wood} stroke={C.ink} strokeWidth={3} />
      <rect x={x - w / 2 + 16} y={deskTop + 20} width={16} height={top - 20} fill={V3.woodDark} />
      <rect x={x + w / 2 - 32} y={deskTop + 20} width={16} height={top - 20} fill={V3.woodDark} />
      {/* monitor on the desk */}
      <EniacMonitorV3 x={monitorX} y={deskTop} screen={screen === 'house' ? <HouseScreenV3 /> : <EniacScreenV3 />} />
      {/* keyboard on the desk, front edge: one row of key dots */}
      <g transform={`translate(${x - 140} ${deskTop - 8})`}>
        <rect x={0} y={0} width={170} height={14} rx={3} fill={V3.steel} stroke={C.ink} strokeWidth={2.5} />
        {Array.from({length: 9}, (_, i) => (
          <rect key={i} x={10 + i * 17} y={5} width={12} height={4} fill={C.ink} opacity={0.35} />
        ))}
      </g>
      {/* paper stack on the desk — sits inside the desk's right end */}
      <g transform={`translate(${x + 120} ${deskTop - 4}) rotate(4)`}>
        <rect x={0} y={-6} width={100} height={10} rx={2} fill={V3.creamDark} stroke={C.ink} strokeWidth={2} />
        <rect x={-6} y={-14} width={100} height={10} rx={2} fill={V3.cream} stroke={C.ink} strokeWidth={2} />
        <line x1={4} y1={-10} x2={74} y2={-10} stroke={C.ink} strokeWidth={2} opacity={0.3} />
        <line x1={4} y1={-5} x2={74} y2={-5} stroke={C.ink} strokeWidth={2} opacity={0.3} />
      </g>
      {/* cable from the monitor down to the floor */}
      <path
        d={`M ${monitorX - 40} ${deskTop + 40} C ${monitorX - 90} ${deskTop + 140}, ${monitorX + 20} ${y - 60}, ${monitorX - 10} ${y}`}
        fill="none"
        stroke={C.ink}
        strokeWidth={3}
        opacity={0.5}
      />
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Turing paper — a theory sheet: year, name, a Turing-machine tape     */
/* strip (squares 0/1 + read head) and ruled lines.                     */
/* ------------------------------------------------------------------ */
export const TuringPapersV3: React.FC<{x: number; y: number; w?: number; h?: number}> = ({
  x,
  y,
  w = 330,
  h = 420,
}) => (
  <g>
    <rect x={x - w / 2} y={y - h / 2} width={w} height={h} fill={V3.cream} stroke={C.ink} strokeWidth={3} />
    {/* folded corner */}
    <path
      d={`M ${x + w / 2} ${y - h / 2} L ${x + w / 2 - 44} ${y - h / 2} L ${x + w / 2} ${y - h / 2 + 44} Z`}
      fill={V3.creamDark}
      stroke={C.ink}
      strokeWidth={2}
    />
    <text x={x} y={y - h / 2 + 104} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={92} fill={V3.amber} stroke={C.ink} strokeWidth={1}>
      1936
    </text>
    <text x={x} y={y - h / 2 + 152} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={C.ink}>
      ALAN TURING
    </text>
    {/* tape strip: 6 squares, 0/1, read head below the third square */}
    <g transform={`translate(${x} ${y - h / 2 + 210})`}>
      <rect x={-105} y={-26} width={210} height={52} fill="#FFFFFF" stroke={C.ink} strokeWidth={2.5} />
      {['0', '1', '1', '0', '1', '0'].map((v, i) => (
        <g key={i}>
          <line x1={-70 + i * 35} y1={-26} x2={-70 + i * 35} y2={26} stroke={C.ink} strokeWidth={2} />
          <text x={-87.5 + i * 35} y={12} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.ink}>
            {v}
          </text>
        </g>
      ))}
      <path d="M -17 34 L 0 58 L 17 34 Z" fill={V3.amber} stroke={C.ink} strokeWidth={2.5} strokeLinejoin="round" />
    </g>
    {[300, 336, 372].map((dy) => (
      <line
        key={dy}
        x1={x - w / 2 + 34}
        y1={y - h / 2 + dy}
        x2={x + w / 2 - 34}
        y2={y - h / 2 + dy}
        stroke={C.ink}
        strokeWidth={2}
        opacity={0.15}
      />
    ))}
  </g>
);
