import {Pt, RIG3} from './StickmanV3';

/*
 * seatV3 — chair anchor for the V3 rig (v2 seat.ts untouched).
 * Geometry matches <ChairV3> in environment/PropsV3.tsx. The V3 character is
 * bigger (scale 2.6, thigh 78 rig units), so the seat sits ~200 world units
 * above the floor — a v2 chair (seat 87) would put the feet through the floor.
 */

export type ChairGeomV3 = {x: number; floorY: number; seat?: number; facing?: 1 | -1};

export const chairSeatTopV3 = (c: ChairGeomV3) => c.floorY - (c.seat ?? 200) - 4;
export const chairBackInnerV3 = (c: ChairGeomV3) => c.x - 52 * (c.facing ?? 1);

export type SeatAnchorV3 = {hip: Pt; footL: Pt; footR: Pt; facing: 1 | -1};

export const seatedAnchorV3 = (c: ChairGeomV3, scale: number, build = 1): SeatAnchorV3 => {
  const f = c.facing ?? 1;
  const halfTorso = (RIG3.torsoW * build * scale) / 2;
  const hip = {
    x: chairBackInnerV3(c) + f * (halfTorso + 2),
    // the torso rectangle extends 8 rig units below the hip joint; that edge rests on the cushion
    y: chairSeatTopV3(c) - 8 * scale,
  };
  // thighs roughly level, shins roughly vertical: feet land about one thigh-length ahead of the hip
  return {
    hip,
    footL: {x: hip.x + f * 70 * scale, y: c.floorY},
    footR: {x: hip.x + f * 84 * scale, y: c.floorY},
    facing: f,
  };
};
