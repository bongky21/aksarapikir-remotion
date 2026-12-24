import React, {useMemo} from 'react';
import * as THREE from 'three';
import {clamp, lerp, prog, keys, backOut} from './stickman/motion/ease';

/*
 * Maskot Tunas 3D v4 — Reisy 23 Des: perbaiki lagi + tangan dan
 * tongkat/pensil lebih realistis. Telinga cup menyatu kepala (bukan
 * cakram), mata rata menyatu permukaan, mulut terbuka proporsional
 * + lidah/gigi, TANGAN kartun 3D: bahu menyatu badan, telapak +
 * 4 jari melingkari pensil + ibu jari menyilang depan (genggaman
 * contact, pensil tidak menembus/melayang), pensil detail ferrule
 * logam 2 ring + penghapus membulat + kayu + grafit.
 * v3 di bawah ini riwayatnya.
 * Maskot Tunas 3D v3 — fokus wajah (Reisy 23 Des: telinga/alis/mata/
 * hidung/mulut jangan melayang, kesannya bagian tubuh kelepas).
 * Semua fitur wajah sekarang ditempel lewat FaceAnchor: posisi dihitung
 * di permukaan elipsoid kepala (radii .62/.589/.5704), orientasi
 * mengikuti normal permukaan, pusat fitur di-embed masuk kepala
 * sehingga geometrinya berpotongan dengan kepala — tidak ada celah
 * dari depan/3-4/samping. Ditambah telinga + hidung menempel.
 * v2 di bawah ini riwayatnya.
 * Maskot Tunas 3D v2 — perbaikan sesudah Reisy nilai v1 jelek (23 Des).
 * Diukur ulang dari TUNAS_LOCK (src/mascot/looks.ts, viewBox 400x520):
 * kepala r78 (diameter 156) vs badan 72x106 -> kepala 2,2x lebar badan,
 * badan PENDEK. Daun panjang 148 (~diameter kepala), mata rx19/ry23
 * pupil 11,5, mulut halfW 13, buku lebar 328 (2,1x kepala), pensil 150.
 * v1 salah: badan kapsul panjang + perut tempelan (rig tidak punya perut),
 * daun pucat + urat kapsul nembus keluar daun, alis kapsul jadi stik
 * vertikal, mulut titik cokelat, buku slab tebal, warna tercuci lighting.
 * v2: proporsi chibi rig, material emissive-tinted supaya warna brand
 * tetap akurat di bawah lighting hangat, outline toon navy di SEMUA
 * bagian, urat daun tube di DALAM bentuk daun, alis/mulut busur torus.
 */
const NAVY = '#1F2A44', AMBER = '#E8A82C', AMBER_D = '#C98A1B',
  SAGE = '#7CA678',        // di bawah lighting -> terbaca sage brand #8FAE8B
  SAGE_LEAF = '#67955F',   // daun lebih pekat dari kepala (rig: daun=sage, shading sageDark)
  SAGE_D = '#55794F', CREAM = '#F7EBC8', CREAM_L = '#D8C49A', BLUSH = '#E59A7E';

/* material brand: emissive sewarna menahan warna dari cucian lighting */
const M: React.FC<{c: string; rough?: number; ei?: number; op?: number}> = ({c, rough = 0.85, ei = 0.42, op = 1}) => (
  <meshStandardMaterial color={c} roughness={rough} metalness={0}
    emissive={c} emissiveIntensity={ei} transparent={op < 1} opacity={op} />
);
const outlineMat = <meshBasicMaterial color={NAVY} side={THREE.BackSide} />;

/* bola/elipsoid ber-outline toon */
const Ball: React.FC<any> = ({p, r, s = [1, 1, 1], c, rough, ei, op, outline = true, ok = 1.045}) => (
  <group position={p} scale={s}>
    {outline && <mesh scale={ok}><sphereGeometry args={[r, 36, 26]} />{outlineMat}</mesh>}
    <mesh castShadow receiveShadow><sphereGeometry args={[r, 36, 26]} /><M c={c} rough={rough} ei={ei} op={op} /></mesh>
  </group>
);

/* kapsul ber-outline (lengan/kaki/batang) */
const Capsule: React.FC<any> = ({p, r, len, c, rot = [0, 0, 0], outline = true}) => (
  <group position={p} rotation={rot}>
    {outline && <mesh scale={[1.14, 1.05, 1.14]}><capsuleGeometry args={[r, len, 8, 18]} />{outlineMat}</mesh>}
    <mesh castShadow receiveShadow><capsuleGeometry args={[r, len, 8, 18]} /><M c={c} /></mesh>
  </group>
);

/* ===== FaceAnchor v3: tempel fitur ke permukaan kepala elipsoid =====
 * Kepala Ball r=0.62 scale [1,0.95,0.92] -> radii A/B/C di bawah.
 * Diberi (x,y) di muka, z permukaan + normal gradien elipsoid dihitung,
 * grup diputar supaya +Z lokal = normal, lalu digeser MASUK sejauh
 * `embed` sepanjang normal. Anak fitur digambar di koordinat lokal
 * (z=0 di permukaan kepala, +z keluar). Karena badan fitur punya
 * kedalaman > embed, separuh belakangnya selalu di dalam kepala:
 * berpotongan, bukan melayang. `roll` memutar fitur mengelilingi
 * normal (untuk kemiringan alis) tanpa melepas tempelannya. */
const HEAD_A = 0.62, HEAD_B = 0.62 * 0.95, HEAD_C = 0.62 * 0.92;
const FaceAnchor: React.FC<{
  x: number; y: number; embed?: number; roll?: number; children: React.ReactNode;
}> = ({x, y, embed = 0.02, roll = 0, children}) => {
  const {pos, quat} = useMemo(() => {
    const z = HEAD_C * Math.sqrt(Math.max(0,
      1 - (x / HEAD_A) ** 2 - (y / HEAD_B) ** 2));
    const n = new THREE.Vector3(
      x / HEAD_A ** 2, y / HEAD_B ** 2, z / HEAD_C ** 2).normalize();
    const pos = new THREE.Vector3(x, y, z).addScaledVector(n, -embed);
    const quat = new THREE.Quaternion()
      .setFromUnitVectors(new THREE.Vector3(0, 0, 1), n)
      .multiply(new THREE.Quaternion()
        .setFromAxisAngle(new THREE.Vector3(0, 0, 1), roll));
    return {pos, quat};
  }, [x, y, embed, roll]);
  return <group position={pos} quaternion={quat}>{children}</group>;
};

/* daun rig: bezier TUNAS_LOCK (pangkal 0,0 ujung 148,-58 dlm viewBox)
   diskala ke unit 3D; urat = tube mengikuti kurva DI DALAM daun */
const Leaf3D: React.FC<{side: -1 | 1; sway: number; droop: number}> = ({side, sway, droop}) => {
  const {geo, midrib, veins} = useMemo(() => {
    const s = side;
    const sh = new THREE.Shape();
    sh.moveTo(0, 0);
    sh.bezierCurveTo(0.30 * s, 0.40, 0.68 * s, 0.52, 1.04 * s, 0.40);
    sh.bezierCurveTo(0.74 * s, 0.10, 0.32 * s, 0.02, 0, 0);
    const geo = new THREE.ExtrudeGeometry(sh, {
      depth: 0.055, bevelEnabled: true, bevelThickness: 0.028, bevelSize: 0.028,
      bevelSegments: 2, curveSegments: 24});
    const tube = (pts: [number, number][], r: number) => new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x * s, y, 0.085))), 16, r, 8);
    return {
      geo,
      midrib: tube([[0.05, 0.03], [0.42, 0.20], [0.94, 0.37]], 0.017),
      veins: [tube([[0.36, 0.17], [0.46, 0.27], [0.52, 0.36]], 0.011),
              tube([[0.62, 0.27], [0.72, 0.34], [0.77, 0.40]], 0.011)],
    };
  }, [side]);
  return (
    <group rotation={[droop * 0.35, side * -0.14, sway * side + droop * -0.30 * side]}>
      <mesh geometry={geo} position={[0, 0, -0.045]} scale={[1.045, 1.07, 1]}>{outlineMat}</mesh>
      <mesh geometry={geo} position={[0, 0, -0.028]} castShadow receiveShadow><M c={SAGE_LEAF} ei={0.38} /></mesh>
      <mesh geometry={midrib}><M c={SAGE_D} ei={0.3} /></mesh>
      {veins.map((v, i) => <mesh key={i} geometry={v}><M c={SAGE_D} ei={0.3} /></mesh>)}
    </group>
  );
};

/* pensil navy detail realistis kartun v4 — panjang ~diameter kepala
   (rig 150 vs 156): barrel heksagonal + garis cat, kayu runcing,
   grafit, ferrule logam dua ring, penghapus membulat. Sumbu = Y,
   titik genggam tangan di y≈-0.02 (GripHand membungkus di sana). */
const Pencil: React.FC = () => (
  <group>
    <mesh scale={[1.16, 1.01, 1.16]}><cylinderGeometry args={[0.05, 0.05, 0.8, 6]} />{outlineMat}</mesh>
    <mesh castShadow receiveShadow><cylinderGeometry args={[0.05, 0.05, 0.8, 6]} /><M c="#33456B" rough={0.5} ei={0.3} /></mesh>
    {/* garis cat amber tipis dekat ujung kayu */}
    <mesh position={[0, 0.36, 0]} castShadow><cylinderGeometry args={[0.0515, 0.0515, 0.035, 6]} /><M c={AMBER} rough={0.45} ei={0.35} /></mesh>
    {/* kayu runcing + serat + grafit */}
    <mesh position={[0, 0.5, 0]} castShadow><coneGeometry args={[0.05, 0.2, 18]} /><M c="#E9BC7E" rough={0.8} ei={0.32} /></mesh>
    <mesh position={[0, 0.585, 0]} castShadow><coneGeometry args={[0.019, 0.075, 12]} /><M c="#2A2E38" rough={0.35} ei={0.1} /></mesh>
    {/* ferrule logam: badan + dua ring timbul */}
    <mesh position={[0, -0.44, 0]} castShadow>
      <cylinderGeometry args={[0.054, 0.054, 0.09, 18]} />
      <meshStandardMaterial color="#C9A227" roughness={0.32} metalness={0.75}
        emissive="#8A6D14" emissiveIntensity={0.25} /></mesh>
    {[-0.472, -0.408].map((y, i) => (
      <mesh key={i} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[0.054, 0.008, 8, 22]} />
        <meshStandardMaterial color="#E3BC3A" roughness={0.28} metalness={0.8}
          emissive="#8A6D14" emissiveIntensity={0.25} /></mesh>
    ))}
    {/* penghapus coral membulat */}
    <mesh position={[0, -0.515, 0]} castShadow><cylinderGeometry args={[0.049, 0.049, 0.06, 18]} /><M c="#E86A4C" rough={0.9} ei={0.35} /></mesh>
    <Ball p={[0, -0.545, 0]} r={0.049} s={[1, 0.55, 1]} c="#E86A4C" outline={false} />
  </group>
);

/* ===== TANGAN v4 =====
 * GripHand digambar DI DALAM grup pensil (sumbu pensil = Y lokal):
 * telapak di belakang pensil (z<0), empat jari = busur torus
 * melingkari barrel (radius ring 0.066 vs barrel 0.05 + tube jari
 * 0.031 -> permukaan dalam jari menyentuh barrel, contact nyata),
 * celah busur menghadap telapak, ibu jari kapsul menyilang di depan.
 * Pergelangan menyambung ke arah lengan bawah: dalam koordinat
 * pensil (rotasi z=-2.2 dari lengan) arah ke siku = (-0.81,-0.59). */
const FingerRing: React.FC<{y: number; r?: number}> = ({y, r = 0.066}) => (
  <group position={[0, y, 0]} rotation={[0, 0.55, 0]}>
    <mesh rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
      <torusGeometry args={[r, 0.031, 12, 26, 4.35]} /><M c={SAGE} /></mesh>
    {/* v5 improve: ruas/knuckle — tonjolan sendi di 3 titik busur +
        alur gelap tipis antar-ruas, jari tidak lagi cincin torus seragam */}
    {[0.75, 1.85, 2.95].map((a, i) => (
      <React.Fragment key={i}>
        <Ball p={[Math.cos(a) * r, 0, -Math.sin(a) * r]} r={0.037}
          s={[1, 0.92, 1]} c={SAGE} outline={false} />
        <Ball p={[Math.cos(a + 0.42) * r, 0, -Math.sin(a + 0.42) * r]} r={0.0325}
          s={[0.55, 1.02, 0.55]} c={SAGE_D} ei={0.3} outline={false} />
      </React.Fragment>
    ))}
    {/* ujung jari membulat + kuku kecil di akhir busur */}
    <Ball p={[Math.cos(4.35) * r, 0, -Math.sin(4.35) * r]} r={0.032} c={SAGE} outline={false} />
    <Ball p={[Math.cos(4.35) * (r + 0.02), 0.012, -Math.sin(4.35) * (r + 0.02)]} r={0.02}
      s={[1, 0.45, 1]} c="#DCE8D2" ei={0.45} outline={false} />
  </group>
);
const GripHand: React.FC = () => (
  <group>
    {/* telapak belakang pensil, menyatu ke pergelangan */}
    <Ball p={[-0.035, -0.02, -0.085]} r={0.105} s={[1.05, 1.25, 0.78]} c={SAGE} ok={1.05} />
    <Ball p={[-0.13, -0.1, -0.045]} r={0.082} s={[1.15, 1, 0.95]} c={SAGE} ok={1.05} />
    {/* empat jari melingkari barrel */}
    {[0.085, 0.032, -0.021, -0.074].map((y, i) => (
      <FingerRing key={i} y={y} r={i === 3 ? 0.062 : 0.066} />
    ))}
    {/* ibu jari menyilang depan barrel, pangkal di telapak */}
    <Capsule p={[0.028, 0.045, 0.062]} r={0.034} len={0.11} c={SAGE} rot={[0.5, 0, 0.85]} />
    <Ball p={[-0.028, 0.1, 0.075]} r={0.036} c={SAGE} outline={false} />
  </group>
);

/* tangan bebas (kiri): telapak + empat jari melengkung + ibu jari,
   digambar di koordinat lengan bawah (jari mengarah -Y, menekuk +Z) */
const OpenHand: React.FC<{side: -1 | 1}> = ({side}) => (
  <group>
    <Ball p={[0, -0.02, 0]} r={0.1} s={[1, 1.18, 0.72]} c={SAGE} ok={1.05} />
    {[-0.062, -0.021, 0.021, 0.062].map((x, i) => (
      <group key={i} position={[x, -0.1, 0.012]} rotation={[0.55, 0, x * 1.6]}>
        <Capsule p={[0, -0.045, 0]} r={0.028 - (i === 0 || i === 3 ? 0.004 : 0)} len={0.07} c={SAGE} />
        <Ball p={[0, -0.095, 0.012]} r={0.027} c={SAGE} outline={false} />
      </group>
    ))}
    <Capsule p={[side * -0.095, -0.045, 0.03]} r={0.032} len={0.08} c={SAGE}
      rot={[0.35, 0, side * 0.75]} />
  </group>
);

/* buku amber terbuka: cover TIPIS lebar 2,1x kepala, halaman cream inset
   tipis di atasnya (rig), bukan slab */
const Book3D: React.FC = () => (
  <group>
    {([-1, 1] as const).map(side => (
      <group key={side} position={[side * 0.62, 0.13, 0]} rotation={[0, 0, side * -0.14]}>
        <mesh scale={[1.02, 1.28, 1.03]}><boxGeometry args={[1.3, 0.12, 0.94]} />{outlineMat}</mesh>
        <mesh castShadow receiveShadow><boxGeometry args={[1.3, 0.12, 0.94]} /><M c={AMBER} rough={0.6} ei={0.36} /></mesh>
        <mesh position={[side * -0.04, 0.078, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.15, 0.035, 0.82]} /><M c={CREAM} rough={0.95} ei={0.3} /></mesh>
        {[-0.24, -0.08, 0.08, 0.24].map((z, i) => (
          <mesh key={i} position={[side * -0.04, 0.1, z]} receiveShadow>
            <boxGeometry args={[0.86 - (i % 2) * 0.2, 0.008, 0.04]} /><M c={CREAM_L} ei={0.25} /></mesh>
        ))}
      </group>
    ))}
    <mesh position={[0, 0.075, -0.04]} rotation={[Math.PI / 2, 0, 0]} castShadow>
      <cylinderGeometry args={[0.055, 0.055, 0.82, 14]} /><M c={AMBER_D} ei={0.32} /></mesh>
  </group>
);

export type TunasMood = 'surprised' | 'worried' | 'thinking' | 'proud' | 'happy';
type MoodVals = {brow: number; browY: number; eye: number; pupil: number;
  mouth: number; mouthOpen: number; droop: number};
const MOODS: Record<TunasMood, MoodVals> = {
  surprised: {brow: -0.18, browY: 0.05, eye: 1.15, pupil: 0.82, mouth: 0.25, mouthOpen: 1, droop: -0.1},
  worried:   {brow: 0.42, browY: 0.01, eye: 0.95, pupil: 0.9, mouth: -0.55, mouthOpen: 0.15, droop: 0.4},
  thinking:  {brow: 0.22, browY: 0.0, eye: 0.85, pupil: 1, mouth: 0.05, mouthOpen: 0, droop: 0.08},
  proud:     {brow: -0.1, browY: 0.03, eye: 1, pupil: 1.05, mouth: 0.8, mouthOpen: 0.3, droop: -0.2},
  happy:     {brow: -0.22, browY: 0.05, eye: 0.78, pupil: 1.1, mouth: 1.1, mouthOpen: 0.42, droop: -0.35},
};
const blendMood = (a: TunasMood, b: TunasMood, k: number): MoodVals => {
  const A = MOODS[a], B = MOODS[b], o = {} as MoodVals;
  for (const key of Object.keys(A) as (keyof MoodVals)[]) o[key] = lerp(A[key], B[key], clamp(k));
  return o;
};

export const Tunas3D: React.FC<{
  t: number; position?: [number, number, number]; scale?: number;
  mood?: TunasMood; yaw?: number;
  pose?: {point?: number; think?: number; celeb?: number; bounce?: number};
}> = ({t, position = [-1.75, 1.11, 0.55], scale = 1, mood: moodProp, yaw, pose}) => {
  const mood = moodProp ? MOODS[moodProp]
    : t < 2.3 ? blendMood('surprised', 'worried', prog(t, 1.2, 1.9))
    : t < 4.6 ? blendMood('worried', 'thinking', prog(t, 2.6, 3.4))
    : t < 6.8 ? blendMood('thinking', 'proud', prog(t, 4.8, 5.6, backOut))
    : blendMood('proud', 'happy', prog(t, 7.0, 7.7, backOut));
  const fixed = moodProp !== undefined;

  const landK = fixed ? 0 : keys(t, [[0.45, 0], [0.58, 1], [0.85, 0], [9, 0]]);
  const antic = fixed ? 0 : keys(t, [[6.35, 0], [6.62, 1], [6.78, 0], [9, 0]]);
  const jumpT = !fixed && t > 6.7 && t < 7.75 ? Math.sin((t - 6.7) / 1.05 * Math.PI) : 0;
  const land2 = fixed ? 0 : keys(t, [[7.72, 0], [7.85, 1], [8.15, 0], [9, 0]]);
  const squash = landK * 0.14 + antic * 0.18 + land2 * 0.16 - jumpT * 0.08;
  const breathe = Math.sin(t * 2.2) * 0.01;
  const sy = 1 - squash + breathe, sxz = 1 + squash * 0.6 - breathe * 0.5;
  const jumpY = jumpT * 0.55 + (pose?.bounce ?? 0) * Math.abs(Math.sin(t * 5.2)) * 0.09;
  const bodyYaw = yaw ?? (lerp(0.3, 0.08, prog(t, 6.6, 7.2)) + Math.sin(t * 0.9) * 0.04);
  const headYaw = fixed ? 0
    : t < 2.3 ? 0.45 : t < 4.6 ? lerp(0.45, -0.15, prog(t, 2.6, 3.4))
    : lerp(-0.15, 0.25, prog(t, 4.8, 5.8)) + Math.sin(t * 2.4) * 0.05 * jumpT;
  const headTilt = (moodProp === 'thinking' ? 0.14 : 0)
    + (!fixed && t > 2.6 && t < 4.6 ? 0.14 : 0) + Math.sin(t * 1.8) * 0.02 - jumpT * 0.05;
  const leafSway = Math.sin(t * 2.6) * 0.06 + jumpT * Math.sin(t * 14) * 0.1;

  const celeb = pose?.celeb ?? (fixed ? (moodProp === 'happy' ? 1 : 0) : prog(t, 6.6, 7.05, backOut));
  const pointK = pose?.point ?? (fixed ? (moodProp === 'surprised' || moodProp === 'proud' ? 1 : 0)
    : prog(t, 0.5, 1.0, backOut) * (1 - celeb));
  const thinkK = pose?.think ?? (fixed ? (moodProp === 'thinking' ? 1 : 0)
    : prog(t, 2.6, 3.4) * (1 - prog(t, 4.6, 5.2)));
  const armR = lerp(0.4, 1.85, pointK) * (1 - celeb) + celeb * 2.3 + Math.sin(t * 3.1) * 0.04;
  const armL = lerp(-0.45, -0.8, thinkK) * (1 - celeb) + celeb * -2.3 + Math.sin(t * 2.7 + 1) * 0.05;
  const foreR = lerp(0.5, 0.15, pointK) * (1 - celeb) + celeb * -0.35;
  const foreL = lerp(0.6, 2.3, thinkK) * (1 - celeb) + celeb * 0.35;
  const blinkPh = t % 3.7;
  const blink = fixed ? keys(blinkPh, [[3.45, 0], [3.52, 1], [3.62, 0]]) : Math.max(
    keys(t, [[1.55, 0], [1.62, 1], [1.72, 0]]), keys(t, [[5.9, 0], [5.97, 1], [6.07, 0]]));
  const eyeSy = mood.eye * (1 - blink * 0.88);
  const lookX = moodProp === 'thinking' ? 0.035 : 0.015, lookY = moodProp === 'surprised' ? 0.03 : 0;
  const mouthArc = 1.7 + Math.abs(mood.mouth) * 0.5;

  return (
    <group position={position} scale={scale}>
      <Book3D />
      <group position={[0, 0.14 + jumpY, 0]} rotation={[0, bodyYaw, 0]} scale={[sxz, sy, sxz]}>
        {/* kaki pendek + telapak elips (rig: thigh24+shin24, foot rx17) */}
        {([-1, 1] as const).map(side => (
          <group key={side}>
            <Capsule p={[side * 0.15, 0.26, 0]} r={0.08} len={0.2} c={SAGE} rot={[0, 0, side * (0.05 + jumpT * 0.3)]} />
            <Ball p={[side * (0.17 + jumpT * 0.09), 0.05, 0.07]} r={0.125} s={[1.1, 0.42, 1.45]} c={SAGE} />
          </group>
        ))}
        {/* badan PENDEK chibi (rig 72x106) — tanpa perut tempelan */}
        <group position={[0, 0.72, 0]}>
          <mesh scale={[1.09, 1.05, 1.09]}><capsuleGeometry args={[0.3, 0.2, 10, 26]} />{outlineMat}</mesh>
          <mesh castShadow receiveShadow scale={[1, 1, 0.9]}>
            <capsuleGeometry args={[0.3, 0.2, 10, 26]} /><M c={SAGE} /></mesh>
          {/* bayangan lembut bawah badan ala rig */}
          <Ball p={[0, -0.3, 0.16]} r={0.22} s={[1, 0.45, 0.55]} c={SAGE_D} ei={0.25} op={0.35} outline={false} />
        </group>
        {/* lengan kiri v4: bola bahu menyatu badan, siku, tangan berjari */}
        <Ball p={[-0.27, 0.94, 0]} r={0.135} s={[1, 1.1, 0.95]} c={SAGE} ok={1.05} />
        <group position={[-0.3, 0.92, 0]} rotation={[0.12, 0, armL]}>
          <Capsule p={[0, -0.14, 0]} r={0.088} len={0.2} c={SAGE} />
          <Ball p={[0, -0.31, 0]} r={0.082} c={SAGE} ok={1.05} />
          <group position={[0, -0.32, 0]} rotation={[0, 0, foreL]}>
            <Capsule p={[0, -0.13, 0]} r={0.078} len={0.18} c={SAGE} />
            <group position={[0, -0.3, 0.01]}>
              <OpenHand side={-1} />
            </group>
          </group>
        </group>
        {/* lengan kanan v4 + pensil digenggam jari (GripHand di grup pensil) */}
        <Ball p={[0.27, 0.94, 0]} r={0.135} s={[1, 1.1, 0.95]} c={SAGE} ok={1.05} />
        <group position={[0.3, 0.92, 0]} rotation={[-0.08, 0, armR]}>
          <Capsule p={[0, -0.14, 0]} r={0.088} len={0.2} c={SAGE} />
          <Ball p={[0, -0.31, 0]} r={0.082} c={SAGE} ok={1.05} />
          <group position={[0, -0.32, 0]} rotation={[0, 0, foreR]}>
            <Capsule p={[0, -0.13, 0]} r={0.078} len={0.18} c={SAGE} />
            <group position={[0.02, -0.32, 0.04]} rotation={[0.12, 0, -2.2]}>
              <Pencil />
              <GripHand />
            </group>
          </group>
        </group>
        {/* kepala BESAR chibi (rig r78 = 2,2x lebar badan) */}
        <group position={[0, 1.5, 0]} rotation={[0, headYaw, headTilt]}>
          <Ball p={[0, 0, 0]} r={0.62} s={[1, 0.95, 0.92]} c={SAGE} ok={1.038} />
          {/* ===== wajah v3: semua fitur MENEMPEL via FaceAnchor ===== */}
          {/* telinga: oval pipih di sisi kepala, separuh belakang masuk
              kepala (embed kecil, kedalaman ear 0.077), inner ear nempel
              di muka telinga */}
          {([-1, 1] as const).map(side => (
            <FaceAnchor key={`ear${side}`} x={side * 0.56} y={-0.03} embed={0.055}>
              {/* pangkal telinga masuk jauh ke kepala -> menyatu, bukan cakram */}
              <Ball p={[0, 0, 0]} r={0.16} s={[0.62, 1.05, 0.5]} c={SAGE} ok={1.05} />
              {/* rim cup: torus elips mengelilingi cekungan telinga */}
              <mesh position={[0, 0.005, 0.045]} scale={[0.78, 1.18, 1]} castShadow>
                <torusGeometry args={[0.085, 0.03, 12, 28]} /><M c={SAGE} /></mesh>
              {/* cekungan dalam: gelap, rata di dalam rim */}
              <Ball p={[0, 0.005, 0.038]} r={0.082} s={[0.72, 1.1, 0.32]}
                c={SAGE_D} ei={0.28} outline={false} />
              <Ball p={[0, -0.01, 0.062]} r={0.04} s={[0.7, 1, 0.35]}
                c="#47663F" ei={0.25} outline={false} />
              {/* v5 improve: lipatan helix atas + tragus, telinga samping
                  tidak lagi oval sederhana */}
              <mesh position={[0, 0.045, 0.062]} rotation={[0, 0, 0.5]} scale={[0.8, 1.15, 1]} castShadow>
                <torusGeometry args={[0.055, 0.016, 10, 24, 2.4]} /><M c={SAGE_LEAF} ei={0.35} /></mesh>
              <Ball p={[0.028, -0.015, 0.075]} r={0.032} s={[0.8, 1.1, 0.6]}
                c={SAGE} outline={false} />
            </FaceAnchor>
          ))}
          {/* highlight + blush: pipih, embed dalam, cuma tonjolan tipis */}
          <FaceAnchor x={-0.34} y={0.34} embed={0.028}>
            <Ball p={[0, 0, 0]} r={0.12} s={[1, 0.5, 0.3]} c="#A9C4A4" ei={0.4} op={0.28} outline={false} />
          </FaceAnchor>
          {([-1, 1] as const).map(side => (
            <FaceAnchor key={`blush${side}`} x={side * 0.4} y={-0.16} embed={0.02}>
              <Ball p={[0, 0, 0]} r={0.11} s={[1, 0.62, 0.3]} c={BLUSH} ei={0.45} op={0.8} outline={false} />
            </FaceAnchor>
          ))}
          {/* mata: putih elips embed 0.035 (tonjolan depan cuma ~0.03,
              belakang di dalam kepala), pupil+shine nempel di muka mata,
              alis busur torus embed 0.014 — ujung busur tetap menyentuh
              permukaan (sagitta lengkung kepala ~0.011 < embed+tube) */}
          {([-1, 1] as const).map(side => (
            <React.Fragment key={`eye${side}`}>
              <FaceAnchor x={side * 0.235} y={0.08} embed={0.05}>
                {/* kelopak: rim sage tipis di belakang putih mata, menyatu kepala */}
                <Ball p={[0, 0.004, -0.008]} r={0.172} s={[0.88, 1.12 * eyeSy, 0.34]} c={SAGE_D} ei={0.3} outline={false} />
                {/* putih mata rata menyatu: depan ~0.014 dari permukaan kepala,
                    pupil duduk DI ATAS putih (depan pupil > depan putih) */}
                <Ball p={[0, 0, 0]} r={0.168} s={[0.84, 1.08 * eyeSy, 0.38]} c="#FFFFFF" rough={0.3} ei={0.5} outline={false} />
                <Ball p={[lookX, lookY, 0.034]} r={0.1 * mood.pupil} s={[1, eyeSy, 0.4]}
                  c={NAVY} rough={0.25} ei={0.12} outline={false} />
                <Ball p={[lookX - 0.034, lookY + 0.042, 0.068]} r={0.032} s={[1, 1, 0.5]} c="#FFFFFF" ei={0.7} outline={false} />
                <Ball p={[lookX + 0.04, lookY - 0.034, 0.068]} r={0.018} s={[1, 1, 0.5]} c="#FFFFFF" ei={0.7} outline={false} />
              </FaceAnchor>
              <FaceAnchor x={side * 0.235} y={0.3 + mood.browY} embed={0.014}
                roll={side * mood.brow * 0.55}>
                <mesh rotation={[0, 0, Math.PI / 2 - 0.95]} castShadow>
                  <torusGeometry args={[0.115, 0.026, 10, 22, 1.9]} /><M c={NAVY} ei={0.12} /></mesh>
              </FaceAnchor>
            </React.Fragment>
          ))}
          {/* hidung kecil: tonjolan sage gelap nempel di tengah muka */}
          <FaceAnchor x={0} y={-0.1} embed={0.018}>
            <Ball p={[0, 0, 0]} r={0.065} s={[1.2, 0.85, 0.85]} c={SAGE_LEAF} ei={0.3} ok={1.08} />
          </FaceAnchor>
          {/* mulut busur embed 0.016 mengikuti normal dagu; mulut terbuka
              elips navy ber-outline menyatu, embed 0.02 */}
          {mood.mouthOpen <= 0.45 && (
            <FaceAnchor x={0} y={mood.mouth >= 0 ? -0.2 : -0.31} embed={0.016}>
              <mesh rotation={[0, 0, mood.mouth >= 0
                ? -Math.PI / 2 - mouthArc / 2 : Math.PI / 2 - mouthArc / 2]} castShadow>
                <torusGeometry args={[0.13, 0.03, 10, 26, mouthArc]} /><M c={NAVY} ei={0.12} /></mesh>
            </FaceAnchor>
          )}
          {mood.mouthOpen > 0.3 && (
            <FaceAnchor x={0} y={-0.285} embed={0.03}>
              {/* mulut terbuka proporsional: rongga navy + gigi + lidah */}
              {/* v5 improve: mulut happy lebar-dangkal (senyum), bukan oval kaget;
                  gigi tipis di tepi atas, lidah kecil di dasar */}
              <Ball p={[0, 0, 0]} r={0.122} s={[1.32, mood.mouthOpen * 0.92, 0.42]}
                c="#3A2430" ei={0.1} ok={1.07} />
              <Ball p={[0, 0.052 * mood.mouthOpen + 0.012, 0.034]} r={0.078}
                s={[1.35, 0.3, 0.3]} c="#FFFFFF" ei={0.55} outline={false} />
              <Ball p={[0, -0.05 * mood.mouthOpen - 0.008, 0.036]} r={0.062}
                s={[1.15, 0.42, 0.32]} c="#D96C5F" ei={0.4} outline={false} />
            </FaceAnchor>
          )}
          {/* batang pendek + dua daun pekat */}
          <Capsule p={[0, 0.62, 0]} r={0.042} len={0.1} c={SAGE_D} rot={[0, 0, Math.sin(t * 2.6) * 0.05]} />
          <group position={[0, 0.72, -0.03]}>
            <Leaf3D side={-1} sway={leafSway} droop={mood.droop} />
            <Leaf3D side={1} sway={leafSway * 0.85} droop={mood.droop} />
          </group>
        </group>
      </group>
    </group>
  );
};
