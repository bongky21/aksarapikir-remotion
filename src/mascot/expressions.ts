import {backOut, clamp, eOut, lerp} from "../stickman/motion/ease";

/*
 * Ekspresi numerik maskot Tunas (pola sama seperti stickman rig/expr.ts).
 *
 * Setiap ekspresi = sekumpulan ANGKA, jadi dua ekspresi bisa di-interpolasi
 * dengan mixTunasFace() selama 4-8 frame — bukan swap diskrit. Yang membuat
 * wajah "bereaksi", bukan sekadar "berganti".
 *
 * TunasFaceVals (semua relatif terhadap pusat kepala, y ke bawah, kecuali
 * daun yang dalam derajat):
 *   eyeL/R     skala mata (1 = normal, >1 lebar, 0 = tertutup)
 *   pupil      skala pupil (0.9 = kecil kaget, 1.05 = penasaran)
 *   gazeX/Y    arah pupil, -1..1
 *   browL/R    offset y alis luar (- = terangkat)
 *   browInL/R  offset y ujung-dalam alis (- = terangkat, utk worried/confused)
 *   mouthOpen  0 = garis .. 1 = terbuka penuh (di-override mulut dari VO)
 *   mouthW     setengah lebar mulut px
 *   mouthCurve + = senyum (tengah turun), - = cemberut
 *   mouthSkew  offset y sudut kanan mulut
 *   leafL/R    rotasi daun di pangkalnya, derajat (+ = ujung daun naik)
 *   headTilt   miring kepala, derajat (+ = miring ke kanan / mengangguk)
 */

export type TunasExprName =
  | "neutral"
  | "happy"
  | "curious"
  | "thinking"
  | "surprised"
  | "worried"
  | "proud";

export type TunasFaceVals = {
  eyeL: number;
  eyeR: number;
  pupil: number;
  gazeX: number;
  gazeY: number;
  browL: number;
  browR: number;
  browInL: number;
  browInR: number;
  mouthOpen: number;
  mouthW: number;
  mouthCurve: number;
  mouthSkew: number;
  leafL: number;
  leafR: number;
  headTilt: number;
};

const BASE: TunasFaceVals = {
  eyeL: 1,
  eyeR: 1,
  pupil: 1,
  gazeX: 0,
  gazeY: 0,
  browL: 0,
  browR: 0,
  browInL: 0,
  browInR: 0,
  mouthOpen: 0,
  mouthW: 13,
  mouthCurve: 4,
  mouthSkew: 0,
  leafL: 0,
  leafR: 0,
  headTilt: 0,
};

/**
 * Mapping ekspresi -> nilai. Daun ikut bicara:
 *   naik = antusias / senang, turun = sedih / capek / khawatir,
 *   satu daun miring = bingung / mikir.
 */
export const TUNAS_EXPR_VALUES: Record<TunasExprName, TunasFaceVals> = {
  neutral: {...BASE},
  happy: {...BASE, eyeL: 1.05, eyeR: 1.05, mouthW: 18, mouthCurve: 10, leafL: 9, leafR: 9, headTilt: -2},
  curious: {
    ...BASE,
    eyeL: 1.18,
    eyeR: 1.18,
    pupil: 1.05,
    browL: -3,
    browR: -3,
    browInL: -3,
    browInR: -3,
    gazeY: -0.3,
    mouthOpen: 0.22,
    mouthW: 10,
    mouthCurve: 1,
    leafL: 5,
    leafR: 11,
    headTilt: 7,
  },
  thinking: {
    ...BASE,
    browL: -3,
    browR: 0.5,
    browInL: -3,
    browInR: 0,
    gazeX: 0.55,
    gazeY: -0.5,
    mouthW: 9,
    mouthCurve: -1,
    mouthSkew: 2,
    leafL: -2,
    leafR: 7,
    headTilt: 6, // kecil: pose read menambah miring kepala sendiri
  },
  surprised: {
    ...BASE,
    eyeL: 1.32,
    eyeR: 1.32,
    pupil: 0.9,
    browL: -4,
    browR: -4,
    browInL: -4,
    browInR: -4,
    mouthOpen: 0.72,
    mouthW: 9,
    mouthCurve: 0,
    leafL: 14,
    leafR: 14,
    headTilt: -3,
  },
  worried: {
    ...BASE,
    eyeL: 0.95,
    eyeR: 0.95,
    browL: 1.5,
    browR: 1.5,
    browInL: -3,
    browInR: -3,
    mouthW: 12,
    mouthCurve: -7,
    leafL: -9,
    leafR: -9,
    headTilt: 4,
  },
  proud: {
    ...BASE,
    eyeL: 0.92,
    eyeR: 0.92,
    browL: -2,
    browR: -2,
    browInL: -2,
    browInR: -2,
    gazeY: -0.25,
    mouthW: 17,
    mouthCurve: 9,
    leafL: 12,
    leafR: 12,
    headTilt: -5,
  },
};

/** Interpolasi dua ekspresi field per field (k 0..1; k > 1 = overshoot). */
export const mixTunasFace = (a: TunasFaceVals, b: TunasFaceVals, k: number): TunasFaceVals => {
  const o = {} as TunasFaceVals;
  (Object.keys(a) as (keyof TunasFaceVals)[]).forEach((key) => (o[key] = lerp(a[key], b[key], k)));
  return o;
};

/* ------------------------------------------------------------------ */
/* Mulut dari word timestamps (VO lip-sync, pola sama stickman)         */
/* ------------------------------------------------------------------ */

export type Word = {word: string; start: number; end: number};

/**
 * Keterbukaan mulut 0..1 pada satu frame, dari word timestamps
 * ({word, start, end} dalam detik, bentuk sama seperti words-f33.json).
 * Mulut TERBUKA saat ada kata yang berbunyi, TERTUTUP di jeda antar kata.
 * Kata > 0.25 dtk = terbuka penuh (1), lebih pendek = setengah (0.55).
 * Attack ~0.04 dtk, release ~0.05 dtk supaya mulut tidak menjentik.
 */
export const mouthAt = (frame: number, fps: number, words: Word[]): number => {
  const t = frame / fps;
  const w = words.find((wd) => t >= wd.start && t < wd.end);
  if (!w) return 0;
  const dur = w.end - w.start;
  const target = dur > 0.25 ? 1 : 0.55;
  const attack = clamp((t - w.start) / 0.04);
  const release = clamp((w.end - t) / 0.05);
  return target * attack * release;
};

/** Status mulut diskrit untuk caller yang mau label, bukan angka. */
export const mouthState = (frame: number, fps: number, words: Word[]): "closed" | "mid" | "open" => {
  const v = mouthAt(frame, fps, words);
  return v >= 0.8 ? "open" : v >= 0.3 ? "mid" : "closed";
};

/* ------------------------------------------------------------------ */
/* emotions() recipe: pergantian ekspresi yang "diperankan"             */
/* ------------------------------------------------------------------ */

/**
 * Pergantian ekspresi dari `from` ke `to` di `atFrame` (mirip
 * emotionTransition stickman; timeline dalam detik relatif terhadap change):
 *   [-0.10, 0)    antisipasi: mata menyipit + daun sedikit turun
 *   [0, 0.14)     tukar wajah di balik sipitan
 *   [0.14, 0.49)  overshoot "take": backOut melewati `to` sedikit lalu settle
 *   [0.49, ...)   `to`, ditahan
 * Total transisi ~0.5 dtk (~15 frame @30fps); morph intinya 4-8 frame.
 */
export const tunasEmotionTransition = (
  frame: number,
  fps: number,
  from: TunasExprName,
  to: TunasExprName,
  atFrame: number,
): TunasFaceVals => {
  const a = TUNAS_EXPR_VALUES[from];
  const b = TUNAS_EXPR_VALUES[to];
  const squint = (v: TunasFaceVals): TunasFaceVals => ({
    ...v,
    eyeL: v.eyeL * 0.55,
    eyeR: v.eyeR * 0.55,
    leafL: v.leafL - 3,
    leafR: v.leafR - 3,
  });
  const dt = (frame - atFrame) / fps;
  if (dt < -0.1) return a;
  if (dt < 0) {
    // antisipasi: masuk ke sipitan
    return mixTunasFace(a, squint(a), eOut((dt + 0.1) / 0.1));
  }
  if (dt < 0.14) {
    // tukar di balik sipitan
    return mixTunasFace(squint(a), squint(b), dt / 0.14);
  }
  if (dt < 0.49) {
    // overshoot take, lalu settle
    return mixTunasFace(squint(b), b, backOut(clamp((dt - 0.14) / 0.35)));
  }
  return b;
};
