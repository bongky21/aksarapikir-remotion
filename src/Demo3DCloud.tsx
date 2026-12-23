import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {MascotTunas} from './mascot/MascotTunas';
import {idle, present, celebrate, mixPose} from './mascot/poses';
import {TUNAS_EXPR_VALUES, mixTunasFace} from './mascot/expressions';
import {clamp, lerp, prog, keys, spline, backOut, eOut, eIn, rand, noise} from './stickman/motion/ease';

export const FPS = 30;
export const DUR = 9;
export const NAVY = '#1F2A44', DEEP = '#10233F', AMBER = '#E8A82C', SAGE = '#8FAE8B', CREAM = '#F1E8D7', CORAL = '#E86A4C';
export const FONT = "'Noto Sans', sans-serif";

/* ---------- kamera: dolly + orbit + roll, spline log-zoom (animated-shorts) ---------- */
const Cam: React.FC<{t: number}> = ({t}) => {
  const {camera} = useThree();
  const az = spline(t, [[0, 0.55], [2.2, 0.18], [4.5, -0.42], [7, -0.15], [9, 0.05]]);
  const dist = spline(t, [[0, 11.8], [1.2, 9.6], [2.2, 10.8], [4.5, 9.8], [7, 10.4], [9, 8.8]], true);
  const h = spline(t, [[0, 3.4], [2.2, 2.4], [4.5, 3.1], [7, 2.2], [9, 2.6]]);
  const lookY = spline(t, [[0, 1.5], [4.5, 1.7], [9, 1.9]]);
  const roll = spline(t, [[0, -0.06], [2.2, 0.05], [4.5, -0.045], [7, 0.03], [9, 0]]);
  camera.position.set(Math.sin(az) * dist, h, Math.cos(az) * dist);
  camera.lookAt(0.2, lookY, 0);
  camera.rotateZ(roll);
  return null;
};

/* ---------- helper bentuk ---------- */
const roundedRectShape = (w: number, h: number, r: number) => {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  return s;
};
export const extrude = (w: number, h: number, r: number, d: number) =>
  new THREE.ExtrudeGeometry(roundedRectShape(w, h, r), {depth: d, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.06, bevelSegments: 2, curveSegments: 10});

export const Box: React.FC<any> = ({p, s, c, r = [0, 0, 0], rough = 0.85, metal = 0, op = 1}) => (
  <mesh position={p} rotation={r} castShadow receiveShadow>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} roughness={rough} metalness={metal} transparent={op < 1} opacity={op} />
  </mesh>
);

/* ---------- ruangan 3D ---------- */
export const Room: React.FC<{t: number}> = ({t}) => {
  const books = useMemo(() => Array.from({length: 42}, (_, i) => ({
    shelf: Math.floor(i / 14), x: -3.55 + (i % 14) * 0.24 + rand(i) * 0.03,
    h: 0.55 + rand(i + 50) * 0.3, c: [AMBER, SAGE, CREAM, CORAL, '#5B7BA5'][i % 5], lean: i % 13 === 12 ? 0.18 : 0,
  })), []);
  const warm = prog(t, 4.5, 6);
  return (
    <group>
      {/* lantai papan kayu */}
      {Array.from({length: 9}, (_, i) => (
        <Box key={i} p={[0, -0.06, -3.2 + i * 0.85]} s={[11, 0.12, 0.8]} c={i % 2 ? '#8A5A3B' : '#7A4E33'} />
      ))}
      {/* karpet */}
      <mesh position={[0.2, 0.02, 0.6]} receiveShadow>
        <cylinderGeometry args={[2.9, 2.9, 0.05, 40]} />
        <meshStandardMaterial color="#2C3E5E" roughness={1} />
      </mesh>
      <mesh position={[0.2, 0.05, 0.6]} receiveShadow>
        <cylinderGeometry args={[2.45, 2.45, 0.02, 40]} />
        <meshStandardMaterial color={AMBER} roughness={1} />
      </mesh>
      {/* dinding belakang + samping */}
      <Box p={[0, 3.2, -3.4]} s={[11, 6.6, 0.2]} c={warm > 0.5 ? '#24365A' : NAVY} />
      <Box p={[-5.2, 3.2, 0]} s={[0.2, 6.6, 7]} c="#1A2A47" />
      {/* jendela bercahaya kanan */}
      <group position={[3.3, 3.6, -3.25]}>
        <mesh><planeGeometry args={[2.0, 2.6]} /><meshStandardMaterial color="#FFE3A3" emissive="#FFC96B" emissiveIntensity={0.9 + warm * 0.7} /></mesh>
        <Box p={[0, 1.34, 0.03]} s={[2.16, 0.12, 0.08]} c={CREAM} /><Box p={[0, -1.34, 0.03]} s={[2.16, 0.12, 0.08]} c={CREAM} />
        <Box p={[-1.04, 0, 0.03]} s={[0.12, 2.8, 0.08]} c={CREAM} /><Box p={[1.04, 0, 0.03]} s={[0.12, 2.8, 0.08]} c={CREAM} />
        <Box p={[0, 0, 0.03]} s={[0.08, 2.6, 0.06]} c={CREAM} /><Box p={[0, 0, 0.03]} s={[2.0, 0.08, 0.06]} c={CREAM} />
        {/* tirai */}
        <Box p={[-1.25, 0.2, 0.12]} s={[0.34, 2.9, 0.06]} c={SAGE} /><Box p={[1.25, 0.2, 0.12]} s={[0.34, 2.9, 0.06]} c={SAGE} />
      </group>
      {/* rak buku kiri */}
      <group position={[-2.2, 0, -3.05]}>
        <Box p={[0, 2.1, 0]} s={[3.7, 4.4, 0.18]} c="#5C3D28" />
        {[0.55, 1.75, 2.95].map((y, si) => (
          <group key={si}>
            <Box p={[0, y, 0.22]} s={[3.5, 0.1, 0.55]} c="#7A4E33" />
            {books.filter(b => b.shelf === si).map((b, i) => (
              <Box key={i} p={[b.x + 2.2 - 1.62, y + 0.05 + b.h / 2, 0.22]} s={[0.19, b.h, 0.42]} c={b.c} r={[0, 0, b.lean]} />
            ))}
          </group>
        ))}
        <Box p={[0, 4.35, 0.22]} s={[3.5, 0.1, 0.55]} c="#7A4E33" />
      </group>
      {/* meja */}
      <group position={[0.35, 0, 0.2]}>
        <Box p={[0, 1.02, 0]} s={[5.6, 0.18, 2.6]} c="#9C6B45" rough={0.6} />
        <Box p={[0, 0.9, 0]} s={[5.2, 0.08, 2.2]} c="#7A4E33" />
        {[[-2.55, -1.05], [2.55, -1.05], [-2.55, 1.05], [2.55, 1.05]].map(([x, z], i) => (
          <Box key={i} p={[x, 0.45, z]} s={[0.2, 0.95, 0.2]} c="#5C3D28" />
        ))}
        {/* buku bertumpuk + mug di meja */}
        <Box p={[-2.2, 1.22, -0.6]} s={[0.95, 0.16, 0.7]} c={CORAL} r={[0, 0.25, 0]} />
        <Box p={[-2.18, 1.37, -0.6]} s={[0.85, 0.14, 0.62]} c={SAGE} r={[0, -0.12, 0]} />
        <mesh position={[2.35, 1.3, -0.7]} castShadow>
          <cylinderGeometry args={[0.22, 0.19, 0.38, 20]} />
          <meshStandardMaterial color={CREAM} roughness={0.4} />
        </mesh>
        <mesh position={[2.35, 1.47, -0.7]}><cylinderGeometry args={[0.19, 0.19, 0.03, 20]} /><meshStandardMaterial color="#4A2E1F" /></mesh>
      </group>
      {/* tanaman pot kanan */}
      <group position={[3.9, 0, -1.4]}>
        <mesh position={[0, 0.42, 0]} castShadow><cylinderGeometry args={[0.5, 0.38, 0.85, 18]} /><meshStandardMaterial color={CORAL} roughness={0.9} /></mesh>
        {Array.from({length: 7}, (_, i) => {
          const a = (i / 7) * Math.PI * 2;
          const sway = Math.sin(t * 1.4 + i * 1.7) * 0.05;
          return <mesh key={i} position={[Math.cos(a) * 0.3, 1.45, Math.sin(a) * 0.3]} rotation={[Math.sin(a) * 0.55 + sway, 0, Math.cos(a) * 0.55]} castShadow>
            <coneGeometry args={[0.17, 1.5, 8]} /><meshStandardMaterial color={i % 2 ? SAGE : '#6E9A6B'} roughness={0.9} /></mesh>;
        })}
      </group>
      {/* lampu gantung */}
      <group position={[-1.6, 5.6, 0.8]}>
        <Box p={[0, 0.7, 0]} s={[0.04, 1.4, 0.04]} c={DEEP} />
        <mesh castShadow><coneGeometry args={[0.62, 0.7, 24, 1, true]} /><meshStandardMaterial color={AMBER} side={THREE.DoubleSide} emissive="#B57A14" emissiveIntensity={0.35} /></mesh>
        <mesh position={[0, -0.22, 0]}><sphereGeometry args={[0.16, 16, 16]} /><meshStandardMaterial color="#FFE9B8" emissive="#FFD27A" emissiveIntensity={2.2} /></mesh>
      </group>
    </group>
  );
};

/* ---------- koin fisik: gravitasi + pantul + spin ---------- */
export const Coin: React.FC<{t: number; seed: number; mode: 'burst' | 'rain' | 'orbit'}> = ({t, seed, mode}) => {
  const r1 = rand(seed), r2 = rand(seed + 9), r3 = rand(seed + 21);
  let p: [number, number, number], rot: [number, number, number], s = 1;
  if (mode === 'burst') {
    const lt = t - r1 * 0.35; // lepas dari dompet 0-0.35dtk
    if (lt < 0) return null;
    const vx = 0.8 + r2 * 2.6, vy = 3.2 + r3 * 2.2, vz = (r2 - 0.5) * 1.6;
    const g = 7.5, floorY = 1.18;
    let y = 2.1 + vy * lt - 0.5 * g * lt * lt;
    let x = 0.9 + vx * lt * Math.exp(-lt * 0.55);
    const z = 0.3 + vz * lt;
    if (y < floorY) { // pantul teredam
      const tb = (vy + Math.sqrt(vy * vy + 2 * g * (2.1 - floorY))) / g;
      const dt = lt - tb, vy2 = vy * 0.42;
      y = floorY + Math.max(0, vy2 * dt - 0.5 * g * dt * dt);
      x = 0.9 + vx * tb * Math.exp(-tb * 0.55) + vx * 0.35 * dt;
    }
    p = [x, y, z]; rot = [lt * (6 + r1 * 6), lt * 4, r1 * 3];
    s = prog(t, 2.0, 2.25); s = 1 - s;
    if (s <= 0.01) return null;
  } else if (mode === 'rain') {
    const start = 4.6 + r1 * 1.9, lt = t - start;
    if (lt < 0 || lt > 0.85) return null;
    const k = lt / 0.85;
    const x = lerp(-1.6 + r2 * 3.2, 0.75, k * k);
    const y = lerp(5.6, 3.05, k * k); // jatuh makin cepat masuk slot
    p = [x, y, 0.25 + (r3 - 0.5) * 0.5]; rot = [k * 9, r1 * 3, 0];
  } else {
    const a = t * 1.15 + seed * 1.05;
    const appear = prog(t, 6.9, 7.4, backOut);
    if (appear <= 0) return null;
    p = [0.75 + Math.cos(a) * 1.85, 3.1 + Math.sin(t * 2 + seed) * 0.16, 0.25 + Math.sin(a) * 0.85];
    rot = [Math.PI / 2.4, a, 0]; s = appear;
  }
  return (
    <group position={p} rotation={rot} scale={s}>
      <mesh castShadow><cylinderGeometry args={[0.21, 0.21, 0.055, 24]} />
        <meshStandardMaterial color="#F2B93B" metalness={0.75} roughness={0.28} emissive="#7A4E00" emissiveIntensity={0.25} /></mesh>
      <mesh><cylinderGeometry args={[0.145, 0.145, 0.062, 24]} />
        <meshStandardMaterial color="#FFD97A" metalness={0.8} roughness={0.22} /></mesh>
    </group>
  );
};

/* ---------- hero: dompet 3D -> morph -> kaleng celengan ---------- */
export const Hero: React.FC<{t: number}> = ({t}) => {
  const walletGeo = useMemo(() => extrude(2.5, 1.65, 0.28, 0.55), []);
  const flapGeo = useMemo(() => extrude(1.15, 1.65, 0.24, 0.14), []);
  // anticipation: dompet mengkerut sebelum koin meledak keluar
  const antic = keys(t, [[0, 0], [0.28, 1], [0.42, 0], [9, 0]]);
  const burst = prog(t, 0.35, 0.75, backOut);
  const morph = prog(t, 2.35, 3.6);           // morph transition antar beat
  const morphSpin = morph * Math.PI * 2;       // satu putaran penuh saat morph
  const squashM = Math.sin(morph * Math.PI);   // squash di tengah morph
  const land = keys(t, [[3.55, 0], [3.7, 1], [3.95, 0], [9, 0]]); // squash mendarat
  const coinHit = Math.max(...[4.85, 5.35, 5.9, 6.4].map(h => keys(t, [[h, 0], [h + 0.09, 1], [h + 0.32, 0]])));
  const jump = t > 6.7 && t < 7.6 ? Math.sin((t - 6.7) / 0.9 * Math.PI) : 0;
  const breathe = 1 + Math.sin(t * 2.1) * 0.012;
  const sy = breathe * (1 - antic * 0.14 - squashM * 0.22 - land * 0.2 - coinHit * 0.07 + jump * 0.1);
  const sx = (1 + antic * 0.1 + squashM * 0.3 + land * 0.24 + coinHit * 0.08 - jump * 0.06) / Math.sqrt(Math.max(sy, 0.5)) * breathe;
  const yBase = lerp(1.95, 2.05, morph) + jump * 0.55 + Math.sin(t * 1.7) * 0.03;
  const flapOpen = lerp(-0.25, -2.15, burst) * (1 - morph);
  const glow = prog(t, 4.5, 6.2);
  return (
    <group position={[0.75, yBase, 0.25]} rotation={[0.04, -0.38 * (1 - morph) + morphSpin + Math.sin(t * 0.8) * 0.05, Math.sin(t * 1.3) * 0.015]} scale={[sx, sy, sx]}>
      {/* DOMPET (memudar skala saat morph) */}
      {morph < 0.98 && (
        <group scale={1 - morph * 0.85} position={[0, morph * 0.4, 0]}>
          <mesh geometry={walletGeo} position={[0, 0, -0.28]} castShadow receiveShadow>
            <meshStandardMaterial color="#3D6196" roughness={0.55} />
          </mesh>
          <mesh geometry={walletGeo} position={[0, 0.1, -0.42]} scale={[0.96, 0.9, 0.5]} castShadow>
            <meshStandardMaterial color={SAGE} roughness={0.7} />
          </mesh>
          {/* uang kertas menyembul */}
          {[[-0.7, 0.16], [-0.25, -0.1], [0.3, 0.22]].map(([x, rz], i) => (
            <Box key={i} p={[x, 0.88 + burst * 0.18, -0.15]} s={[0.58, 0.4, 0.03]} c={i === 1 ? '#B9D6A8' : '#8FCB9B'} r={[0, 0, rz + burst * rz * 2]} />
          ))}
          {/* flap terbuka + kancing */}
          <group position={[1.22, 0, 0.32]} rotation={[0, flapOpen, 0]}>
            <mesh geometry={flapGeo} position={[-0.55, 0, 0]} castShadow>
              <meshStandardMaterial color="#243A5C" roughness={0.55} />
            </mesh>
            <mesh position={[-1.0, 0, 0.16]} rotation={[Math.PI / 2, 0, 0]} castShadow>
              <cylinderGeometry args={[0.17, 0.17, 0.1, 20]} />
              <meshStandardMaterial color={AMBER} metalness={0.6} roughness={0.3} />
            </mesh>
          </group>
          {Array.from({length: 9}, (_, i) => <Box key={'st'+i} p={[-1.05 + i * 0.26, 0.68, 0.37]} s={[0.13, 0.035, 0.02]} c={AMBER} />)}
          {Array.from({length: 9}, (_, i) => <Box key={'sb'+i} p={[-1.05 + i * 0.26, -0.68, 0.37]} s={[0.13, 0.035, 0.02]} c={AMBER} />)}
          {/* slot kartu */}
          {[-0.42, 0, 0.42].map((y, i) => <Box key={i} p={[-0.55, y, 0.36]} s={[1.05, 0.07, 0.03]} c="#1A2E4D" />)}
        </group>
      )}
      {/* KALENG CELENGAN (tumbuh dari morph) */}
      {morph > 0.02 && (
        <group scale={0.25 + morph * 0.75}>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.92, 0.98, 1.9, 36]} />
            <meshStandardMaterial color={CREAM} roughness={0.35} emissive="#8A5A00" emissiveIntensity={glow * 0.22} />
          </mesh>
          <mesh position={[0, 0.55, 0]}><cylinderGeometry args={[0.94, 0.94, 0.34, 36]} />
            <meshStandardMaterial color={SAGE} roughness={0.5} /></mesh>
          <mesh position={[0, -0.62, 0]}><cylinderGeometry args={[0.97, 0.97, 0.3, 36]} />
            <meshStandardMaterial color={AMBER} roughness={0.4} metalness={0.25} /></mesh>
          {/* tutup + slot koin */}
          <mesh position={[0, 1.02, 0]} castShadow><cylinderGeometry args={[0.98, 0.98, 0.2, 36]} />
            <meshStandardMaterial color={AMBER} roughness={0.3} metalness={0.45} /></mesh>
          <Box p={[0, 1.13, 0]} s={[0.62, 0.05, 0.13]} c={DEEP} />
          {/* medali 10% */}
          <mesh position={[0, 0.02, 0.95]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.46, 0.46, 0.09, 32]} />
            <meshStandardMaterial color="#F2B93B" metalness={0.7} roughness={0.25} emissive="#7A4E00" emissiveIntensity={0.3 + glow * 0.4} />
          </mesh>
          <mesh position={[0, 0.02, 1.0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.34, 0.34, 0.04, 32]} />
            <meshStandardMaterial color="#FFE1A0" metalness={0.6} roughness={0.3} />
          </mesh>
        </group>
      )}
    </group>
  );
};

/* ---------- partikel ambient + ledakan + sunburst payoff ---------- */
export const Particles: React.FC<{t: number}> = ({t}) => {
  const items = useMemo(() => Array.from({length: 90}, (_, i) => ({
    x: -4.5 + rand(i) * 9, y: 0.4 + rand(i + 100) * 5.2, z: -2.6 + rand(i + 200) * 4.6,
    s: 0.02 + rand(i + 300) * 0.045, sp: 0.12 + rand(i + 400) * 0.3, ph: rand(i + 500) * 9,
  })), []);
  const burstK = prog(t, 0.35, 1.5, eOut);
  const glow = prog(t, 4.5, 6);
  return (
    <group>
      {items.map((p, i) => {
        const y = 0.4 + ((p.y + t * p.sp) % 5.2);
        return <mesh key={i} position={[p.x + Math.sin(t * 0.7 + p.ph) * 0.18, y, p.z]}>
          <sphereGeometry args={[p.s, 8, 8]} />
          <meshBasicMaterial color={i % 3 ? '#FFD97A' : SAGE} transparent opacity={0.35 + glow * 0.4} />
        </mesh>;
      })}
      {/* cincin ledakan koin */}
      {burstK > 0 && burstK < 1 && (
        <mesh position={[0.85, 2.15, 0.3]} rotation={[0.4, 0, 0]}>
          <torusGeometry args={[0.4 + burstK * 2.4, 0.045 * (1 - burstK) + 0.01, 10, 48]} />
          <meshBasicMaterial color={AMBER} transparent opacity={(1 - burstK) * 0.85} />
        </mesh>
      )}
      {/* sunburst payoff di belakang kaleng */}
      {glow > 0.02 && Array.from({length: 12}, (_, i) => (
        <mesh key={i} position={[0.75, 2.1, -0.75]} rotation={[0, 0, (i / 12) * Math.PI * 2 + t * 0.14]}>
          <coneGeometry args={[0.34, 3.6 * glow, 4]} />
          <meshBasicMaterial color="#FFC96B" transparent opacity={0.16 * glow} />
        </mesh>
      ))}
    </group>
  );
};

const Scene: React.FC<{t: number}> = ({t}) => (
  <>
    <color attach="background" args={[t > 4.5 ? '#16283F' : '#132238']} />
    <fog attach="fog" args={['#132238', 13, 24]} />
    <ambientLight intensity={1.05} /><hemisphereLight args={['#FFE9C4', '#24365A', 0.9]} />
    <directionalLight position={[5, 8, 4]} intensity={2.4} color="#FFE3B0" castShadow
      shadow-mapSize={[1024, 1024]} shadow-camera-left={-7} shadow-camera-right={7}
      shadow-camera-top={8} shadow-camera-bottom={-3} shadow-bias={-0.0004} />
    <pointLight position={[-1.6, 5.2, 1.2]} intensity={14} color="#FFC96B" distance={11} />
    <pointLight position={[0.75, 3.4, 2.6]} intensity={prog(t, 4.5, 6) * 22} color="#FFB93B" distance={8} />
    <Cam t={t} />
    <Room t={t} />
    <Hero t={t} />
    {Array.from({length: 16}, (_, i) => <Coin key={`b${i}`} t={t} seed={i * 3 + 1} mode="burst" />)}
    {Array.from({length: 14}, (_, i) => <Coin key={`r${i}`} t={t} seed={i * 5 + 40} mode="rain" />)}
    {Array.from({length: 6}, (_, i) => <Coin key={`o${i}`} t={t} seed={i} mode="orbit" />)}
    <Particles t={t} />
  </>
);

/* ---------- overlay: Tunas billboard + teks kinetik ---------- */
export const Kinetic: React.FC<{t: number; at: number; words: {w: string; c?: string}[]; size: number; top: number}> = ({t, at, words, size, top}) => (
  <div style={{position: 'absolute', top, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: size, lineHeight: 1.08, textShadow: '0 8px 30px rgba(0,0,0,0.55)'}}>
    {words.map((w, i) => {
      const k = prog(t, at + i * 0.13, at + i * 0.13 + 0.34, backOut);
      if (k <= 0) return null;
      return <span key={i} style={{display: 'inline-block', margin: '0 14px', color: w.c ?? CREAM,
        transform: `translateY(${(1 - k) * 90}px) scale(${0.5 + k * 0.5}) rotate(${(1 - k) * -7}deg)`, opacity: clamp(k * 1.6)}}>{w.w}</span>;
    })}
  </div>
);

export const Demo: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  /* Tunas: landing squash 0.5-0.9, reaksi kaget, morph mikir, payoff celebrate lompat */
  const landK = keys(t, [[0.45, 0], [0.58, 1], [0.85, 0], [9, 0]]);
  const jumpT = t > 6.7 && t < 7.7 ? Math.sin((t - 6.7) / 1.0 * Math.PI) : 0;
  const stretch = jumpT * 0.16 - landK * 0.18;
  const tunasY = 1740 - jumpT * 190 + Math.sin(t * 2.2) * 7;
  const tunasX = spline(t, [[0, 300], [2.2, 330], [4.5, 285], [9, 320]]);
  const face =
    t < 2.3 ? mixTunasFace(TUNAS_EXPR_VALUES.surprised, TUNAS_EXPR_VALUES.worried, prog(t, 1.2, 1.9))
    : t < 4.6 ? mixTunasFace(TUNAS_EXPR_VALUES.worried, TUNAS_EXPR_VALUES.thinking, prog(t, 2.6, 3.4))
    : t < 6.8 ? mixTunasFace(TUNAS_EXPR_VALUES.thinking, TUNAS_EXPR_VALUES.proud, prog(t, 4.8, 5.6, backOut))
    : mixTunasFace(TUNAS_EXPR_VALUES.proud, TUNAS_EXPR_VALUES.happy, prog(t, 7.0, 7.7, backOut));
  const base = idle(t, 7);
  const pose = t > 6.6 ? mixPose(present(base, 0.9), celebrate(t, 7), prog(t, 6.6, 7.1))
    : present(base, 0.55 + Math.sin(t * 2.6) * 0.2);
  const caption = t < 2.3 ? 'Gaji baru masuk, kok langsung habis?'
    : t < 4.6 ? 'Dompetnya berubah jadi…'
    : t < 6.9 ? 'Bayar diri sendiri dulu, sepuluh persen.'
    : 'Pisah dulu, baru belanja.';
  const capK = backOut(clamp(((t % 2.3) ) / 0.3));
  return (
    <AbsoluteFill style={{background: DEEP, overflow: 'hidden'}}>
      <ThreeCanvas width={1152} height={2048} shadows camera={{fov: 46, near: 0.1, far: 60, position: [4, 3.4, 9]}}>
        <Scene t={t} />
      </ThreeCanvas>
      {/* foreground blur: daun + tepi buku lewat depan kamera (parallax dalam) */}
      <div style={{position: 'absolute', left: -190 + Math.sin(t * 0.5) * 46, bottom: 210, width: 430, height: 760,
        background: 'radial-gradient(ellipse at center, rgba(110,154,107,0.85), rgba(110,154,107,0) 68%)', filter: 'blur(34px)', transform: 'rotate(24deg)'}} />
      <div style={{position: 'absolute', right: -230 - Math.cos(t * 0.42) * 52, top: 300, width: 470, height: 620,
        background: 'radial-gradient(ellipse at center, rgba(232,168,44,0.55), rgba(232,168,44,0) 68%)', filter: 'blur(40px)', transform: 'rotate(-18deg)'}} />
      {/* vignette warna momen */}
      <div style={{position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `radial-gradient(ellipse at 50% 42%, transparent 46%, rgba(8,18,36,${0.42 - prog(t, 4.5, 6) * 0.16}) 100%)`}} />
      {/* header brand */}
      <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 132, background: 'rgba(16,35,63,0.92)',
        borderBottom: `5px solid ${AMBER}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 44px', fontFamily: FONT}}>
        <div style={{color: AMBER, fontWeight: 900, fontSize: 44}}>DEMO 3D</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <div style={{lineHeight: 1.12}}>
            <div style={{color: CREAM, fontWeight: 900, fontSize: 35}}>Aksara<span style={{color: AMBER}}>Pikir</span></div>
            <div style={{color: SAGE, fontWeight: 800, fontSize: 23, letterSpacing: 3}}>BUKU • PIKIR • CERITA</div>
          </div>
        </div>
      </div>
      {t < 2.35 && <Kinetic t={t} at={0.12} top={215} size={104} words={[{w: 'GAJI'}, {w: 'LANGSUNG'}, {w: 'HABIS?', c: CORAL}]} />}
      {t >= 2.35 && t < 4.6 && <Kinetic t={t} at={2.5} top={215} size={92} words={[{w: 'UBAH'}, {w: 'URUTANNYA', c: AMBER}]} />}
      {t >= 4.6 && t < 6.95 && <Kinetic t={t} at={4.7} top={205} size={100} words={[{w: 'BAYAR'}, {w: 'DIRI'}, {w: 'DULU', c: AMBER}]} />}
      {t >= 6.95 && <Kinetic t={t} at={7.05} top={205} size={96} words={[{w: 'PISAH'}, {w: 'DULU,'}, {w: 'BARU'}, {w: 'BELANJA', c: AMBER}]} />}
      {t >= 4.6 && (
        <div style={{position: 'absolute', top: 430, right: 92, fontFamily: FONT, fontWeight: 900, fontSize: 96, color: DEEP,
          background: AMBER, border: `6px solid ${DEEP}`, borderRadius: 999, padding: '8px 42px',
          transform: `scale(${backOut(clamp((t - 4.85) / 0.4))}) rotate(-6deg)`, boxShadow: '0 16px 40px rgba(0,0,0,0.4)'}}>10%</div>
      )}
      {/* Tunas billboard: rig asli, squash&stretch jaga volume */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1152, height: 2048,
        transform: `translateY(${landK * 26}px) scale(${1 - stretch * 0.55}, ${1 + stretch})`,
        transformOrigin: `${tunasX}px ${tunasY}px`, filter: 'drop-shadow(0 22px 22px rgba(0,0,0,0.45))'}}>
        <MascotTunas x={tunasX} y={tunasY} scale={1.72} pose={pose} face={face}
          mouthOpen={0.25 + 0.4 * Math.abs(Math.sin(t * 9))} seed={7} />
      </div>
      {/* caption bar */}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, minHeight: 220, background: 'rgba(16,35,63,0.96)',
        borderTop: `6px solid ${AMBER}`, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px 64px 40px'}}>
        <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 64, lineHeight: 1.22, color: '#fff', textAlign: 'center',
          transform: `scale(${0.92 + capK * 0.08})`}}>{caption}</div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 12, background: 'rgba(241,232,215,0.25)'}}>
        <div style={{height: '100%', width: `${(t / DUR) * 100}%`, background: AMBER}} />
      </div>
    </AbsoluteFill>
  );
};
