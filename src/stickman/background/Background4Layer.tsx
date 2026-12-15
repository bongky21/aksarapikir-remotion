import React, {useId} from 'react';
import {noise, rand} from '../motion/ease';
import {V3} from '../styles/paletteV3';
import {FLOOR} from '../environment/Furniture';

/*
 * Background4Layer — the v3 background, used in EVERY v3 scene.
 * Style block v2 / round-4 recipe (never a flat void):
 *   (1) radial base, centre 15-20% lighter than the edges (NEVER flat #07121c);
 *   (2) noise/grain 8-12% — a seeded SVG dot tile, NOT feTurbulence fullscreen (slow);
 *   (3) 4-8 drifting dots / faint grid traces, seeded + deterministic (no Math.random);
 *   (4) vignette;
 *   (5) ONE large irregular cream/sage carrier shape, 55-80% of the canvas, behind the subject;
 *   (6) horizon / floor line STOPS at the character silhouette (gap prop), never cuts the body;
 *   (7) scene seam in the lower half: feather gradient 60-100px + 2px accent scan line + glow.
 *       The seam lives in WORLD space (behind the subject, depth 0.2) at y ~= -20, which lands
 *       near screen y=960 for the v3 camera range — it must never be an HTML overlay on top
 *       of the character (a line through the body fails structural integrity).
 *
 * R6: the background may drift (noise2D +/-4px, non-repeating). Settled elements
 * (caption, panel, character at rest) are NOT given any ambient float here.
 *
 * World space: W 1152 x H 2048, centre (0,0). Render inside <Layer depth={0.2}> so the
 * camera parallax barely moves it. The rects span -1400..1400 / -1100..1100 to cover
 * every v3 camera (zoom 1.0-1.3, pan +/-300).
 */

export type CarrierTone = 'cream' | 'sage';

export type CarrierSpec = {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  rot: number;
  tone: CarrierTone;
};

const sid = (s: string) => s.replace(/[^a-zA-Z0-9]/g, '');

/** Deterministic wobbly-ellipse path (irregular carrier blob). */
const blobPath = (cx: number, cy: number, rx: number, ry: number, seed: number): string => {
  const n = 10;
  const pts: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const jitter = 1 + (rand(seed + i * 7) - 0.5) * 0.26;
    pts.push([cx + Math.cos(a) * rx * jitter, cy + Math.sin(a) * ry * jitter]);
  }
  // Smooth closed path through the points (midpoint quadratic technique).
  let d = '';
  for (let i = 0; i < n; i++) {
    const p = pts[i];
    const q = pts[(i + 1) % n];
    const mx = (p[0] + q[0]) / 2;
    const my = (p[1] + q[1]) / 2;
    d += i === 0 ? `M ${mx} ${my} ` : '';
    d += `Q ${p[0]} ${p[1]} ${mx} ${my} `;
  }
  return d + 'Z';
};

export const Background4Layer: React.FC<{
  /** Time in seconds (drives the seeded dot drift only). */
  t: number;
  seed?: number;
  carrier: CarrierSpec;
  /** Floor-line gap: the subject's world x and half-width. The line stops at the silhouette. */
  gapX?: number;
  gapHalf?: number;
  /** Number of drifting dots (4-8 per the recipe). */
  dots?: number;
}> = ({t, seed = 11, carrier, gapX = 0, gapHalf = 220, dots = 6}) => {
  const uid = sid(useId());
  const radialId = `bg4-radial-${uid}`;
  const grainId = `bg4-grain-${uid}`;
  const seamId = `bg4-seam-${uid}`;
  const vigId = `bg4-vig-${uid}`;

  // Grain tile: ~46 tiny dots in a 128x128 tile, seeded — deterministic across frames.
  const grainDots = Array.from({length: 46}, (_, i) => ({
    x: rand(seed * 31 + i * 3) * 128,
    y: rand(seed * 17 + i * 5) * 128,
    r: 0.6 + rand(seed + i * 11) * 1.1,
    o: 0.35 + rand(seed * 7 + i) * 0.65,
  }));

  // Drifting dots: seeded positions inside the carrier area, noise2D drift +/-4px.
  const driftDots = Array.from({length: dots}, (_, i) => {
    const s = seed + i * 13;
    const bx = carrier.cx + (rand(s) - 0.5) * carrier.rx * 1.7;
    const by = carrier.cy + (rand(s + 3) - 0.5) * carrier.ry * 1.7;
    const dx = noise(t * 0.3, s) * 4;
    const dy = noise(t * 0.23, s + 5) * 4;
    const color = i % 3 === 0 ? V3.amber : i % 3 === 1 ? V3.sage : V3.cream;
    return {x: bx + dx, y: by + dy, r: 3 + rand(s + 9) * 4, color, o: 0.35 + rand(s + 2) * 0.3};
  });

  const carrierFill = carrier.tone === 'sage' ? V3.sage : V3.cream;
  const carrierPath = blobPath(carrier.cx, carrier.cy, carrier.rx, carrier.ry, seed);

  return (
    <g>
      <defs>
        <radialGradient id={radialId} cx="50%" cy="42%" r="75%">
          <stop offset="0%" stopColor={V3.navyLight} />
          <stop offset="55%" stopColor={V3.navyMid} />
          <stop offset="100%" stopColor={V3.navy} />
        </radialGradient>
        <pattern id={grainId} width={128} height={128} patternUnits="userSpaceOnUse">
          {grainDots.map((d, i) => (
            <circle key={i} cx={d.x} cy={d.y} r={d.r} fill="#FFFFFF" opacity={d.o} />
          ))}
        </pattern>
        <linearGradient id={seamId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={V3.cream} stopOpacity={0} />
          <stop offset="50%" stopColor={V3.cream} stopOpacity={0.07} />
          <stop offset="100%" stopColor={V3.cream} stopOpacity={0} />
        </linearGradient>
        <radialGradient id={vigId} cx="50%" cy="50%" r="72%">
          <stop offset="55%" stopColor="#080C16" stopOpacity={0} />
          <stop offset="100%" stopColor="#080C16" stopOpacity={0.38} />
        </radialGradient>
      </defs>

      {/* (1) radial base — centre 15-20% lighter than the edges */}
      <rect x={-1400} y={-1100} width={2800} height={2200} fill={`url(#${radialId})`} />

      {/* (5) irregular carrier shape behind the subject (55-80% of canvas) */}
      <path d={carrierPath} fill={carrierFill} transform={`rotate(${carrier.rot} ${carrier.cx} ${carrier.cy})`} />

      {/* (7) scene seam, lower half (world y ~ -20 ~= screen y 960): feather + scan line + glow */}
      <rect x={-1400} y={-70} width={2800} height={100} fill={`url(#${seamId})`} />
      <ellipse cx={0} cy={-20} rx={700} ry={26} fill={V3.amber} opacity={0.08} />
      <rect x={-1400} y={-21} width={2800} height={2} fill={V3.amber} opacity={0.45} />

      {/* (3) drifting dots + faint grid traces (seeded, noise drift only) */}
      {driftDots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={d.color} opacity={d.o} />
      ))}
      <line x1={-1400} y1={-320} x2={1400} y2={-320} stroke={V3.cream} strokeWidth={1.5} strokeDasharray="2 14" opacity={0.16} />
      <line x1={-1400} y1={180} x2={1400} y2={180} stroke={V3.cream} strokeWidth={1.5} strokeDasharray="2 14" opacity={0.12} />

      {/* Floor band + horizon line with a gap at the subject silhouette */}
      <rect x={-1400} y={FLOOR} width={2800} height={680} fill={V3.navyDeep} />
      <rect x={-1400} y={FLOOR} width={gapX - gapHalf + 1400} height={4} fill={V3.ink} opacity={0.5} />
      <rect x={gapX + gapHalf} y={FLOOR} width={1400 - (gapX + gapHalf)} height={4} fill={V3.ink} opacity={0.5} />

      {/* (2) grain 8-12% over everything */}
      <rect x={-1400} y={-1100} width={2800} height={2200} fill={`url(#${grainId})`} opacity={0.1} />

      {/* (4) vignette */}
      <rect x={-1400} y={-1100} width={2800} height={2200} fill={`url(#${vigId})`} />
    </g>
  );
};
