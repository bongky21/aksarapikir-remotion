import React from "react";
import {useCurrentFrame, useVideoConfig} from "remotion";
import {TUNAS_COLORS as C, TUNAS_LOCK as K, TUNAS_VIEWBOX} from "./looks";
import {
  TunasExprName,
  TunasFaceVals,
  TUNAS_EXPR_VALUES,
  Word,
  mouthAt,
} from "./expressions";
import {NEUTRAL_POSE, TunasPose} from "./poses";
import {clamp, noise} from "../stickman/motion/ease";

/*
 * Maskot Tunas — rig SVG murni (tanpa CSS animation/transition, tanpa
 * library animasi wall-clock; hanya useCurrentFrame, spring, interpolate
 * lewat nilai yang dihitung per frame).
 *
 * Anatomi: lihat ./looks.ts (TUNAS_LOCK) — satu viewBox 400x520.
 * (x, y) props = titik tengah bawah buku (tengah bawah viewBox).
 * Urutan gambar: buku (panggung, statis) -> bayangan -> kaki -> badan ->
 * lengan kiri -> lengan kanan + pensil -> kepala (daun di belakang kepala).
 * Pensil SELALU di tangan kanan; pusat pensil = tangan kanan.
 *
 * Gerak (R6 settle-then-hold): setelah settle, yang bergerak HANYA napas
 * halus (bob +/-1.5px, dari pose idle) + goyang daun kecil (noise +/-2.5
 * derajat) — badan, buku, dan wajah pixel-still.
 */

export type MouthLabel = "closed" | "mid" | "open";
const MOUTH_LABEL: Record<MouthLabel, number> = {closed: 0, mid: 0.5, open: 1};

type Props = {
  x: number;
  y: number;
  scale?: number;
  pose?: Partial<TunasPose>;
  expression?: TunasExprName;
  /** Nilai wajah numerik penuh — meng-override `expression` bila diberikan. */
  face?: TunasFaceVals;
  /** Label mulut (closed/mid/open). Di-override `mouthOpen`, lalu `words`. */
  mouth?: MouthLabel;
  /** Keterbukaan mulut 0..1 — meng-override ekspresi. */
  mouthOpen?: number;
  /** Word timestamps: mulut bergerak dari sini (pola mouthAt stickman). */
  words?: Word[];
  /** Override frame (untuk test); default useCurrentFrame(). */
  frame?: number;
  seed?: number;
  opacity?: number;
};

const rad = (d: number) => (d * Math.PI) / 180;
/** Arah segmen dari sudut (derajat dari lurus ke bawah, + = ke +x). */
const dir = (a: number): [number, number] => [Math.sin(rad(a)), Math.cos(rad(a))];

/** Kapsul: garis ink tebal di bawah garis warna (pola Limb stickman). */
const Capsule: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  w: number;
  color: string;
}> = ({x1, y1, x2, y2, w, color}) => (
  <>
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.navy} strokeWidth={w + K.outline * 2} strokeLinecap="round" />
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={w} strokeLinecap="round" />
  </>
);

/** Daun: pangkal di (0,0), ujung di `tip`; urat tengah + 2 urat samping. */
const Leaf: React.FC<{side: -1 | 1}> = ({side}) => {
  const s = side;
  const tipX = 148 * s;
  // tepi atas: pangkal -> ujung; tepi bawah: ujung -> pangkal
  const body = `M 0 0 C ${45 * s} -58, ${100 * s} -74, ${tipX} -58 C ${105 * s} -16, ${48 * s} -4, 0 0 Z`;
  // shading sage gelap di sepanjang tepi bawah
  const shade = `M 0 -2 C ${48 * s} -4, ${100 * s} -16, ${tipX - 6 * s} -54 C ${102 * s} -14, ${46 * s} 2, 0 0 Z`;
  const midrib = `M ${6 * s} -2 Q ${75 * s} -32, ${140 * s} -54`;
  const vein1 = `M ${55 * s} -24 Q ${70 * s} -34, ${78 * s} -46`;
  const vein2 = `M ${95 * s} -38 Q ${108 * s} -46, ${112 * s} -56`;
  return (
    <g>
      <path d={body} fill={C.sage} stroke={C.navy} strokeWidth={K.outline} strokeLinejoin="round" />
      <path d={shade} fill={C.sageDark} opacity={0.35} />
      <path d={midrib} stroke={C.navy} strokeWidth={3} fill="none" strokeLinecap="round" />
      <path d={vein1} stroke={C.navy} strokeWidth={2.2} fill="none" strokeLinecap="round" />
      <path d={vein2} stroke={C.navy} strokeWidth={2.2} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** Bintang shine 4 titik (di tengah 0,0). */
const Star: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <path
    d="M 0 -6 L 1.6 -1.6 L 6 0 L 1.6 1.6 L 0 6 L -1.6 1.6 L -6 0 L -1.6 -1.6 Z"
    fill={C.white}
    transform={`translate(${x} ${y}) scale(${s})`}
  />
);

export const MascotTunas: React.FC<Props> = ({
  x,
  y,
  scale = 1,
  pose: pp,
  expression = "neutral",
  face: faceProp,
  mouth,
  mouthOpen,
  words,
  frame: frameProp,
  seed = 0,
  opacity = 1,
}) => {
  const frameNow = useCurrentFrame();
  const {fps} = useVideoConfig();
  const frame = frameProp ?? frameNow;
  const t = frame / fps;
  const p: TunasPose = {...NEUTRAL_POSE, ...pp};

  // --- wajah: ekspresi numerik; gaze pose menambah arah pupil ---
  const baseFace = faceProp ?? TUNAS_EXPR_VALUES[expression];
  let open = baseFace.mouthOpen;
  if (mouth !== undefined) open = MOUTH_LABEL[mouth];
  if (mouthOpen !== undefined) open = mouthOpen;
  if (words) open = mouthAt(frame, fps, words);
  const face: TunasFaceVals = {
    ...baseFace,
    gazeX: clamp(baseFace.gazeX + p.lookX * 0.5, -1, 1),
    gazeY: clamp(baseFace.gazeY + p.lookY * 0.5, -1, 1),
    mouthOpen: clamp(open),
  };

  // --- goyang daun idle (noise kecil, hanya daun — R6) ---
  const swayL = noise(t * 0.9, seed + 1) * 2.5;
  const swayR = noise(t * 0.9, seed + 4) * 2.5;

  // --- kaki: FK 2 segmen dari pinggul (sudut dari lurus ke bawah) ---
  const leg = (hip: {x: number; y: number}, hipA: number, kneeA: number) => {
    const [dx1, dy1] = dir(hipA);
    const kx = hip.x + K.leg.thigh * dx1;
    const ky = hip.y + K.leg.thigh * dy1;
    const [dx2, dy2] = dir(hipA + kneeA);
    const ax = kx + K.leg.shin * dx2;
    const ay = ky + K.leg.shin * dy2;
    return {kx, ky, ax, ay};
  };
  const legL = leg(K.hipL, p.hipL, p.kneeL);
  const legR = leg(K.hipR, p.hipR, p.kneeR);
  // telapak: elips di pergelangan kaki (agak ke luar supaya napak natural)
  const footL = {x: legL.ax - 4, y: legL.ay + 2};
  const footR = {x: legR.ax + 4, y: legR.ay + 2};

  // --- lengan: FK 2 segmen dari bahu ---
  const arm = (sh: {x: number; y: number}, shA: number, elA: number) => {
    const [dx1, dy1] = dir(shA);
    const ex = sh.x + K.arm.upper * dx1;
    const ey = sh.y + K.arm.upper * dy1;
    const [dx2, dy2] = dir(shA + elA);
    const hx = ex + K.arm.fore * dx2;
    const hy = ey + K.arm.fore * dy2;
    return {ex, ey, hx, hy};
  };
  const armL = arm(K.shoulderL, p.shL, p.elL);
  const armR = arm(K.shoulderR, p.shR, p.elR);

  // --- mata ---
  const eye = (side: -1 | 1) => {
    const ex = side * K.eye.dx;
    const ey = K.eye.dy + face.gazeY * 4;
    const s = (side < 0 ? face.eyeL : face.eyeR) * (1 - p.blink * 0.92);
    const px = ex + face.gazeX * 6;
    const py = ey + face.gazeY * 3;
    const pr = K.eye.pupilR * face.pupil;
    return (
      <g key={side} transform={`translate(${ex} ${ey}) scale(1 ${Math.max(s, 0.06)})`}>
        <ellipse rx={K.eye.rx} ry={K.eye.ry} fill={C.white} stroke={C.navy} strokeWidth={3} />
        <g transform={`translate(${px - ex} ${py - ey})`}>
          <circle r={pr} fill={C.navy} />
          <Star x={-pr * 0.38} y={-pr * 0.45} s={1.05} />
          <circle cx={pr * 0.42} cy={pr * 0.45} r={1.8} fill={C.white} />
        </g>
      </g>
    );
  };

  // --- alis: busur pendek di atas mata; ujung dalam ikut browIn ---
  const brow = (side: -1 | 1) => {
    const ex = side * K.eye.dx;
    const yOut = K.eye.dy - 30 + (side < 0 ? face.browL : face.browR);
    const yIn = K.eye.dy - 30 + (side < 0 ? face.browInL : face.browInR);
    const outerX = ex - 10 * side; // ujung luar (jauh dari tengah wajah)
    const innerX = ex + 10 * side; // ujung dalam (dekat tengah wajah)
    return (
      <path
        d={`M ${outerX} ${yOut} Q ${ex} ${Math.min(yOut, yIn) - 4} ${innerX} ${yIn}`}
        stroke={C.navy}
        strokeWidth={3}
        fill="none"
        strokeLinecap="round"
      />
    );
  };

  // --- mulut: garis senyum saat hampir tertutup -> bentuk isi saat terbuka ---
  const my = K.mouth.dy;
  const w = face.mouthW;
  const openV = face.mouthOpen;
  const wOpen = w * (1 + 0.35 * openV);
  const mouthEl =
    openV <= 0.12 ? (
      <path
        d={`M ${-w} ${my} Q 0 ${my + face.mouthCurve} ${w} ${my + face.mouthSkew}`}
        stroke={C.navy}
        strokeWidth={3.5}
        fill="none"
        strokeLinecap="round"
      />
    ) : (
      <path
        d={`M ${-wOpen} ${my + face.mouthSkew * 0.5} Q 0 ${my + face.mouthCurve - openV * 10} ${wOpen} ${my + face.mouthSkew} Q 0 ${my + face.mouthCurve + openV * 10} ${-wOpen} ${my + face.mouthSkew * 0.5} Z`}
        fill={C.navy}
      />
    );

  const headTilt = p.headTilt + face.headTilt;
  const B = K.book;
  const shadowScale = 1 + p.bob * 0.004;

  return (
    <svg
      width={TUNAS_VIEWBOX.w * scale}
      height={TUNAS_VIEWBOX.h * scale}
      viewBox={`0 0 ${TUNAS_VIEWBOX.w} ${TUNAS_VIEWBOX.h}`}
      style={{position: "absolute", left: x - (TUNAS_VIEWBOX.w / 2) * scale, top: y - TUNAS_VIEWBOX.h * scale, overflow: "visible"}}
      opacity={opacity}
    >
      <defs>
        <clipPath id="tunasHeadClip">
          <circle cx={K.head.cx} cy={K.head.cy} r={K.head.r} />
        </clipPath>
        <clipPath id="tunasBodyClip">
          <rect x={K.body.x} y={K.body.y} width={K.body.w} height={K.body.h} rx={K.body.rx} />
        </clipPath>
      </defs>

      {/* ===== buku amber terbuka (panggung, statis — tidak ikut bob) ===== */}
      <g>
        {/* cover */}
        <path
          d={`M ${B.topL.x} ${B.topL.y} Q 110 418 ${B.spineTop.x} ${B.spineTop.y} Q 290 418 ${B.topR.x} ${B.topR.y} L ${B.botR.x} ${B.botR.y} Q 275 502 ${B.botC.x} ${B.botC.y} Q 125 502 ${B.botL.x} ${B.botL.y} Z`}
          fill={C.amber}
          stroke={C.navy}
          strokeWidth={K.outline}
          strokeLinejoin="round"
        />
        {/* bayangan bawah cover */}
        <path
          d={`M ${B.botL.x + 4} ${B.botL.y - 8} Q 125 498 ${B.botC.x} ${B.botC.y - 2} Q 275 498 ${B.botR.x - 4} ${B.botR.y - 8} L ${B.botR.x} ${B.botR.y} Q 275 502 ${B.botC.x} ${B.botC.y} Q 125 502 ${B.botL.x} ${B.botL.y} Z`}
          fill={C.amberDark}
          opacity={0.4}
        />
        {/* halaman kiri + kanan (cream) */}
        <path d="M 50 438 Q 118 428 192 454 L 192 484 Q 118 452 58 482 Z" fill={C.cream} stroke={C.navy} strokeWidth={3} strokeLinejoin="round" />
        <path d="M 350 438 Q 282 428 208 454 L 208 484 Q 282 452 342 482 Z" fill={C.cream} stroke={C.navy} strokeWidth={3} strokeLinejoin="round" />
        {/* garis teks samar */}
        <g stroke={C.creamLine} strokeWidth={2.5} strokeLinecap="round" fill="none">
          <path d="M 68 448 Q 125 440 184 458" />
          <path d="M 70 458 Q 125 450 184 468" />
          <path d="M 332 448 Q 275 440 216 458" />
          <path d="M 330 458 Q 275 450 216 468" />
        </g>
        {/* garis spine + detail jahitan */}
        <line x1={200} y1={B.spineTop.y} x2={200} y2={B.spineBot.y} stroke={C.navy} strokeWidth={3} />
        <ellipse cx={200} cy={500} rx={13} ry={5} fill={C.amberDark} stroke={C.navy} strokeWidth={2.5} />
      </g>

      {/* bayangan maskot di atas halaman (mengecil saat loncat) */}
      <ellipse
        cx={K.shadow.cx}
        cy={K.shadow.cy}
        rx={K.shadow.rx * shadowScale}
        ry={K.shadow.ry * shadowScale}
        fill={C.navy}
        opacity={0.18}
      />

      {/* ===== maskot (ikut bob + lean) ===== */}
      <g transform={`translate(0 ${p.bob}) rotate(${p.lean} 200 446)`}>
        {/* kaki */}
        <Capsule x1={K.hipL.x} y1={K.hipL.y} x2={legL.kx} y2={legL.ky} w={K.leg.w} color={C.sage} />
        <Capsule x1={legL.kx} y1={legL.ky} x2={legL.ax} y2={legL.ay} w={K.leg.w} color={C.sage} />
        <Capsule x1={K.hipR.x} y1={K.hipR.y} x2={legR.kx} y2={legR.ky} w={K.leg.w} color={C.sage} />
        <Capsule x1={legR.kx} y1={legR.ky} x2={legR.ax} y2={legR.ay} w={K.leg.w} color={C.sage} />
        <ellipse cx={footL.x} cy={footL.y} rx={K.leg.footRx} ry={K.leg.footRy} fill={C.sage} stroke={C.navy} strokeWidth={3} />
        <ellipse cx={footR.x} cy={footR.y} rx={K.leg.footRx} ry={K.leg.footRy} fill={C.sage} stroke={C.navy} strokeWidth={3} />

        {/* badan */}
        <rect x={K.body.x} y={K.body.y} width={K.body.w} height={K.body.h} rx={K.body.rx} fill={C.sage} stroke={C.navy} strokeWidth={K.outline} />
        <g clipPath="url(#tunasBodyClip)">
          <ellipse cx={200} cy={392} rx={32} ry={12} fill={C.sageDark} opacity={0.3} />
        </g>

        {/* lengan kiri (di depan badan) */}
        <Capsule x1={K.shoulderL.x} y1={K.shoulderL.y} x2={armL.ex} y2={armL.ey} w={K.arm.w} color={C.sage} />
        <Capsule x1={armL.ex} y1={armL.ey} x2={armL.hx} y2={armL.hy} w={K.arm.w} color={C.sage} />
        <circle cx={armL.hx} cy={armL.hy} r={K.arm.handR} fill={C.sage} stroke={C.navy} strokeWidth={3} />

        {/* lengan kanan + pensil (pensil SELALU di tangan kanan) */}
        <Capsule x1={K.shoulderR.x} y1={K.shoulderR.y} x2={armR.ex} y2={armR.ey} w={K.arm.w} color={C.sage} />
        <Capsule x1={armR.ex} y1={armR.ey} x2={armR.hx} y2={armR.hy} w={K.arm.w} color={C.sage} />
        <g transform={`translate(${armR.hx} ${armR.hy}) rotate(${p.pencilAngle})`}>
          {/* badan pensil navy (satu tingkat lebih terang dari outline/bg) */}
          <rect x={-45} y={-7} width={100} height={14} rx={3} fill={C.pencilBody} stroke={C.navy} strokeWidth={3} />
          <line x1={-40} y1={-3.5} x2={50} y2={-3.5} stroke={C.navyLight} strokeWidth={2} strokeLinecap="round" />
          {/* ujung kayu amber + grafit */}
          <path d="M -45 -8 L -75 0 L -45 8 Z" fill={C.amber} stroke={C.navy} strokeWidth={3} strokeLinejoin="round" />
          <path d="M -75 0 L -62 -3.5 L -62 3.5 Z" fill={C.navy} />
          {/* ujung penghapus amber */}
          <rect x={55} y={-7} width={13} height={14} fill={C.amber} stroke={C.navy} strokeWidth={3} />
        </g>
        <circle cx={armR.hx} cy={armR.hy} r={K.arm.handR} fill={C.sage} stroke={C.navy} strokeWidth={3} />

        {/* ===== kepala + daun (miring di poros leher 200,292) ===== */}
        <g transform={`translate(200 292) rotate(${headTilt}) translate(-200 -292)`}>
          {/* daun kiri/kanan di belakang kepala; + = ujung naik */}
          <g transform={`translate(${K.leafBase.x} ${K.leafBase.y}) rotate(${face.leafL + swayL}) translate(${-K.leafBase.x} ${-K.leafBase.y})`}>
            <g transform={`translate(${K.leafBase.x} ${K.leafBase.y})`}>
              <Leaf side={-1} />
            </g>
          </g>
          <g transform={`translate(${K.leafBase.x} ${K.leafBase.y}) rotate(${-(face.leafR + swayR)}) translate(${-K.leafBase.x} ${-K.leafBase.y})`}>
            <g transform={`translate(${K.leafBase.x} ${K.leafBase.y})`}>
              <Leaf side={1} />
            </g>
          </g>
          {/* kepala bulat */}
          <circle cx={K.head.cx} cy={K.head.cy} r={K.head.r} fill={C.sage} stroke={C.navy} strokeWidth={K.outline} />
          <g clipPath="url(#tunasHeadClip)">
            <ellipse cx={K.head.cx} cy={K.head.cy + 62} rx={55} ry={16} fill={C.sageDark} opacity={0.3} />
            <ellipse cx={K.head.cx - 38} cy={K.head.cy - 40} rx={18} ry={10} fill={C.sageLight} opacity={0.45} transform="rotate(-25 162 176)" />
          </g>
          {/* wajah */}
          <g transform={`translate(${K.head.cx} ${K.head.cy})`}>
            {brow(-1)}
            {brow(1)}
            {eye(-1)}
            {eye(1)}
            {mouthEl}
          </g>
        </g>
      </g>
    </svg>
  );
};
