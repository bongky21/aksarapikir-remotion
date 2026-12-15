import {Pt} from "../stickman/rig/Stickman";
import {TUNAS_LOCK} from "./looks";
import {clamp, lerp, noise, rand} from "../stickman/motion/ease";

/*
 * Pose maskot Tunas (pola sama seperti stickman rig/poses.ts).
 *
 * Sudut lengan/kaki dalam derajat, diukur dari lurus ke bawah; positif =
 * mengayun ke depan (+x, arah hadap). Lengan dihitung dengan IK 2-bone
 * (ik2 stickman, bend -1 = siku) dari target tangan — jadi tangan SELALU
 * mendarat di tempat yang dimaksud, tidak perlu menebak sudut.
 *
 * TunasPose:
 *   lean        miring badan (+ = condong ke depan)
 *   headTilt    miring kepala (+ = mengangguk ke depan)
 *   bob         offset vertikal seluruh maskot di atas buku, px (- = naik)
 *   shL/elL     bahu/siku kiri; shR/elR bahu/siku kanan
 *   hipL/kneeL  pinggul/lutut kiri; hipR/kneeR kanan (lutut = sudut relatif paha)
 *   pencilAngle rotasi pensil di tangan kanan, derajat (0 = horizontal, ujung kiri)
 *   lookX/Y     arah pandang -1..1 (dipakai komponen untuk pupil)
 *   blink       0 terbuka .. 1 tertutup
 */

export type TunasPose = {
  lean: number;
  headTilt: number;
  bob: number;
  shL: number;
  elL: number;
  shR: number;
  elR: number;
  hipL: number;
  kneeL: number;
  hipR: number;
  kneeR: number;
  pencilAngle: number;
  lookX: number;
  lookY: number;
  blink: number;
};

const A = TUNAS_LOCK.arm;
const L = TUNAS_LOCK.leg;

const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;

/**
 * IK lengan 2-bone, cabang SIKU KE LUAR (siku menjauhi tengah badan).
 * PENTING: ik2() stickman (bend -1) memilih cabang siku-ke-atas untuk
 * target tangan yang dekat bahu — di Tunas itu jadi "sayap ayam" (v1 test).
 * Di sini sudut dipilih eksplisit per sisi: sh = φ + side·a, el = -side·(a+b)
 * dengan side -1 = lengan kiri, +1 = lengan kanan. Sudut mengikuti konvensi
 * FK komponen (dari lurus ke bawah, + = ke +x; siku relatif terhadap lengan atas).
 */
const armTo = (shoulder: Pt, target: Pt, side: -1 | 1): [number, number] => {
  const dx = target.x - shoulder.x;
  const dy = target.y - shoulder.y;
  const d = Math.min(Math.max(Math.hypot(dx, dy), Math.abs(A.upper - A.fore) + 0.01), A.upper + A.fore - 0.01);
  const phi = deg(Math.atan2(dx, dy));
  const a = deg(Math.acos((A.upper * A.upper + d * d - A.fore * A.fore) / (2 * A.upper * d)));
  const b = deg(Math.acos((A.fore * A.fore + d * d - A.upper * A.upper) / (2 * A.fore * d)));
  return [phi + side * a, -side * (a + b)];
};

/** Pose dari dua target tangan (IK siku-ke-luar) + nilai lain. */
const poseFromHands = (
  handL: Pt,
  handR: Pt,
  rest: Partial<TunasPose>,
): TunasPose => {
  const [shL, elL] = armTo(TUNAS_LOCK.shoulderL, handL, -1);
  const [shR, elR] = armTo(TUNAS_LOCK.shoulderR, handR, 1);
  return {...NEUTRAL_POSE, shL, elL, shR, elR, ...rest};
};

export const NEUTRAL_POSE: TunasPose = (() => {
  // Idle netral: kedua tangan memegang pensil horizontal di depan badan
  // (tangan kanan = pemilik pensil; tangan kiri ikut memegang, seperti referensi).
  const [shL, elL] = armTo(TUNAS_LOCK.shoulderL, {x: 160, y: 362}, -1);
  const [shR, elR] = armTo(TUNAS_LOCK.shoulderR, {x: 210, y: 362}, 1);
  return {
    lean: 0,
    headTilt: 0,
    bob: 0,
    shL,
    elL,
    shR,
    elR,
    hipL: 0,
    kneeL: 0,
    hipR: 0,
    kneeR: 0,
    pencilAngle: 0,
    lookX: 0,
    lookY: 0,
    blink: 0,
  };
})();

export const mixPose = (a: TunasPose, b: TunasPose, k: number): TunasPose => {
  const o = {} as TunasPose;
  (Object.keys(a) as (keyof TunasPose)[]).forEach((key) => (o[key] = lerp(a[key], b[key], clamp(k))));
  return o;
};

/** Kedip: tertutup ~0.12 dtk tiap ~3-5 dtk, deterministik per seed. */
export const blinkAt = (t: number, seed = 0) => {
  const period = 3.2 + rand(seed) * 1.8;
  const ph = (t + rand(seed + 7) * period) % period;
  return ph < 0.12 ? 1 : 0;
};

/**
 * Idle: napas halus (bob +/-1.5px), goyang lengan kecil, daun digoyang
 * komponen (bukan di sini). R6: setelah settle, yang bergerak HANYA napas +
 * daun — badan tidak melayang.
 */
export const idle = (t: number, seed = 0): TunasPose => ({
  ...NEUTRAL_POSE,
  bob: Math.sin(t * 2.2 + seed) * 1.5,
  shL: NEUTRAL_POSE.shL + noise(t * 0.6, seed) * 2,
  shR: NEUTRAL_POSE.shR + noise(t * 0.6, seed + 3) * 2,
  headTilt: noise(t * 0.4, seed + 5) * 2,
  blink: blinkAt(t, seed),
});

/**
 * Present (k 0..1): tunjuk pakai pensil — lengan kanan + pensil terangkat
 * ke arah target kanan-atas (ujung pensil ke (341, 243)), tangan kiri turun.
 */
export const present = (base: TunasPose, k: number): TunasPose => {
  const raised = poseFromHands({x: 152, y: 398}, {x: 288, y: 296}, {
    lean: -2,
    headTilt: -4,
    lookX: 0.8,
    lookY: -0.3,
    pencilAngle: 135, // ujung pensil ke kanan-atas
  });
  return mixPose(base, raised, k);
};

/** Read (k 0..1): kepala menunduk ke buku, pensil diturunkan ke pangkuan.
 *  headTilt dijaga kecil (10°) karena ekspresi thinking sudah menambah
 *  miring kepala sendiri — gabungan di atas ~16° terlihat seperti mau jatuh. */
export const read = (base: TunasPose, k: number): TunasPose => {
  const lowered = poseFromHands({x: 166, y: 402}, {x: 214, y: 402}, {
    lean: 5,
    headTilt: 10,
    lookY: 0.6,
    pencilAngle: 0,
  });
  return mixPose(base, lowered, k);
};

/**
 * Celebrate: loncat kecil (hop) + kedua lengan terangkat + pensil diacungkan.
 * Hop = |sin| supaya kaki selalu kembali menapak buku di tiap ketukan.
 */
export const celebrate = (t: number, seed = 0): TunasPose => {
  const up = poseFromHands({x: 128, y: 288}, {x: 272, y: 288}, {
    lean: -3,
    headTilt: -3,
    pencilAngle: 120, // ujung pensil ke kanan-atas (60° menabrak kepala)
  });
  return {
    ...up,
    bob: -Math.abs(Math.sin(t * 4.5 + seed)) * 16,
    blink: blinkAt(t, seed),
  };
};

/** Sit: duduk DI ATAS buku (badan turun 56px sampai menempel halaman). */
export const sit = (t = 0, seed = 0): TunasPose => {
  const seated = poseFromHands({x: 170, y: 414}, {x: 216, y: 414}, {
    lean: 6,
    headTilt: 4,
    bob: 56,
    hipL: 78,
    kneeL: -68,
    hipR: 82,
    kneeR: -72,
    pencilAngle: 0,
  });
  return {...seated, bob: 56 + Math.sin(t * 2.2 + seed) * 1.2, blink: blinkAt(t, seed)};
};
