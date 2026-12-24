import React, {useMemo} from 'react';
import {AbsoluteFill, Img, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {Tunas3D} from './Tunas3D';
import {BEATS, FPS, TOTAL_S, beatAt} from './data-thinking';
import {clamp, lerp, prog, keys, backOut, rand} from './stickman/motion/ease';
import captions from './thinking-captions.json';

const LOGO = 'data:image/png;base64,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';
export const NAVY = '#1F2A44', DEEP = '#10233F', AMBER = '#E8A82C', SAGE = '#8FAE8B',
  CREAM = '#F1E8D7', CORAL = '#E86A4C', FONT = "'Noto Sans', sans-serif";

/* kamera: ganti sudut beneran tiap 2,6 dtk (azimuth/dist/tinggi/look beda),
   punch-in 0,55 dtk di awal tiap shot, dolly halus di dalam shot */
const SHOTS = [
  {az: 0.34, dist: 12.4, h: 3.6, lx: -0.1, ly: 2.15},
  {az: -0.32, dist: 10.4, h: 2.7, lx: 0.4, ly: 2.3},
  {az: 0.06, dist: 9.2, h: 2.4, lx: -0.8, ly: 2.35},  // close Tunas
  {az: -0.48, dist: 11.6, h: 4.3, lx: 0.5, ly: 1.95}, // tinggi miring
  {az: 0.46, dist: 10.8, h: 3.0, lx: 0.25, ly: 2.2},
  {az: -0.1, dist: 13.0, h: 3.9, lx: 0, ly: 2.05},    // wide
];
const Cam: React.FC<{t: number}> = ({t}) => {
  const {camera} = useThree();
  const idx = Math.floor(t / 2.6), p = (t - idx * 2.6) / 2.6;
  const a = SHOTS[idx % SHOTS.length], b = SHOTS[(idx + 1) % SHOTS.length];
  const mix = prog(p, 0.82, 1); // transisi sudut di ujung shot
  const punch = p < 0.21 ? (0.21 - p) * 3.4 : 0; // punch-in dari detik nol shot
  const az = lerp(a.az, b.az, mix) + Math.sin(t * 0.5) * 0.02;
  const dist = lerp(a.dist, b.dist, mix) - p * 0.55 - punch;
  const h = lerp(a.h, b.h, mix);
  camera.position.set(Math.sin(az) * dist, h, Math.cos(az) * dist);
  camera.lookAt(lerp(a.lx, b.lx, mix), lerp(a.ly, b.ly, mix), 0);
  camera.rotateZ(Math.sin(idx * 2.3) * 0.018);
  return null;
};

/* helper bentuk brand (emissive tipis biar warna tidak tercuci lighting) */
const Mat: React.FC<{c: string; rough?: number; metal?: number; op?: number; ei?: number}> =
  ({c, rough = 0.85, metal = 0, op = 1, ei = 0.3}) => (
    <meshStandardMaterial color={c} roughness={rough} metalness={metal}
      emissive={c} emissiveIntensity={ei} transparent={op < 1} opacity={op} />);
const Box: React.FC<any> = ({p, s, c, r = [0, 0, 0], rough, metal, op, ei}) => (
  <mesh position={p} rotation={r} castShadow receiveShadow>
    <boxGeometry args={s} /><Mat c={c} rough={rough} metal={metal} op={op} ei={ei} /></mesh>);
const Ball: React.FC<any> = ({p, r, s = [1, 1, 1], c, op, ei}) => (
  <mesh position={p} scale={s} castShadow receiveShadow>
    <sphereGeometry args={[r, 28, 20]} /><Mat c={c} op={op} ei={ei} /></mesh>);
const Cyl: React.FC<any> = ({p, r1, r2, h, c, r = [0, 0, 0], seg = 24, metal, rough, op, ei}) => (
  <mesh position={p} rotation={r} castShadow receiveShadow>
    <cylinderGeometry args={[r1, r2, h, seg]} /><Mat c={c} metal={metal} rough={rough} op={op} ei={ei} /></mesh>);

/* ---------- dunia: teras kampung sesudah hujan, 4+ bidang kedalaman ---------- */
const World: React.FC<{t: number; warm: number}> = ({t, warm}) => (
  <group>
    {/* tanah basah + genangan memantul cahaya */}
    <Box p={[0, -0.09, 0.6]} s={[15, 0.18, 9]} c="#33415E" rough={0.55} ei={0.18} />
    {[[-2.6, 2.2, 1.5], [1.8, 2.9, 1.9], [3.6, 1.2, 1.1], [-0.4, 3.6, 1.3]].map(([x, z, r], i) => (
      <mesh key={i} position={[x, 0.012, z]} receiveShadow>
        <cylinderGeometry args={[r, r, 0.025, 32]} />
        <meshStandardMaterial color="#5B7BA5" roughness={0.15} metalness={0.35}
          emissive="#2C4A73" emissiveIntensity={0.5 + Math.sin(t * 3 + i * 2) * 0.12} /></mesh>
    ))}
    {/* karpet teras di bawah Tunas+hero (contact zone) */}
    <Cyl p={[0.1, 0.03, 0.55]} r1={3.15} r2={3.15} h={0.06} c="#2C3E5E" seg={40} />
    <mesh position={[0.1, 0.07, 0.55]} rotation={[Math.PI / 2, 0, 0]} receiveShadow>
        <torusGeometry args={[2.72, 0.055, 8, 48]} /><Mat c={AMBER} ei={0.3} /></mesh>
    {/* rumah kampung latar: dinding, genteng, jendela menyala, pintu */}
    {[-4.4, -1.5, 1.6, 4.6].map((x, i) => (
      <group key={i} position={[x, 0, -3.6 - (i % 2) * 0.5]}>
        <Box p={[0, 1.55, 0]} s={[2.7, 3.1, 0.35]} c={['#24365A', '#2C3E5E', '#22314F', '#2A3A5C'][i]} ei={0.2} />
        <Box p={[0, 3.35, 0.12]} s={[3.05, 0.62, 0.95]} c="#7A4E33" r={[0.5, 0, 0]} ei={0.2} />
        <Box p={[-0.62, 1.95, 0.2]} s={[0.72, 0.95, 0.06]} c="#FFE3A3" ei={0.75 + warm * 0.4} />
        <Box p={[0.62, 1.95, 0.2]} s={[0.72, 0.95, 0.06]} c={i % 2 ? '#FFE3A3' : '#3E5878'} ei={0.7} />
        <Box p={[0, 0.78, 0.2]} s={[0.78, 1.56, 0.07]} c="#5C3D28" ei={0.2} />
      </group>
    ))}
    {/* awan gelap bergerak + bulan */}
    {[-3.5, 0.2, 3.8].map((x, i) => (
      <group key={i} position={[x + Math.sin(t * 0.14 + i * 2) * 0.55, 6.15 - i * 0.35, -4.6]}>
        <Ball p={[0, 0, 0]} r={0.95} s={[1.55, 0.52, 0.7]} c="#2E4066" ei={0.22} />
        <Ball p={[0.85, 0.16, 0]} r={0.7} s={[1.3, 0.5, 0.65]} c="#35496F" ei={0.22} />
        <Ball p={[-0.85, 0.1, 0]} r={0.65} s={[1.25, 0.48, 0.6]} c="#2A3C60" ei={0.22} />
      </group>
    ))}
    <Ball p={[4.35, 6.5, -4.8]} r={0.52} c="#FFE9B8" ei={0.85} />
    {/* lampu jalan + tiang listrik kabel (prop lokal) */}
    <group position={[-4.15, 0, -0.9]}>
      <Cyl p={[0, 2.2, 0]} r1={0.07} r2={0.09} h={4.4} c="#22314F" />
      <Box p={[0.55, 4.42, 0]} s={[1.25, 0.1, 0.1]} c="#22314F" />
      <Ball p={[1.12, 4.22, 0]} r={0.21} c="#FFD27A" ei={1.1} />
      <Cyl p={[1.12, 4.45, 0]} r1={0.3} r2={0.13} h={0.22} c={AMBER} />
    </group>
    <group position={[4.5, 0, -1.7]}>
      <Cyl p={[0, 2.7, 0]} r1={0.09} r2={0.11} h={5.4} c="#4A3826" />
      <Box p={[0, 5.05, 0]} s={[1.7, 0.1, 0.1]} c="#4A3826" />
      <Box p={[0, 4.55, 0]} s={[1.4, 0.09, 0.09]} c="#4A3826" />
    </group>
    {/* kursi plastik + tabung LPG + tanaman pot (foreground/midground lokal) */}
    <group position={[3.85, 0, 1.55]} rotation={[0, -0.5, 0]}>
      <Box p={[0, 0.62, 0]} s={[0.78, 0.09, 0.72]} c="#3E7CB1" ei={0.32} />
      <Box p={[0, 1.12, -0.36]} s={[0.78, 0.95, 0.09]} c="#3E7CB1" r={[-0.16, 0, 0]} ei={0.32} />
      {[[-0.32, -0.28], [0.32, -0.28], [-0.32, 0.28], [0.32, 0.28]].map(([x, z], i) =>
        <Box key={i} p={[x, 0.3, z]} s={[0.09, 0.62, 0.09]} c="#356A96" />)}
    </group>
    <group position={[-3.9, 0, 1.35]}>
      <Cyl p={[0, 0.42, 0]} r1={0.34} r2={0.36} h={0.84} c="#5FA86B" ei={0.3} />
      <Ball p={[0, 0.86, 0]} r={0.34} s={[1, 0.42, 1]} c="#54975F" />
      <Cyl p={[0, 1.02, 0]} r1={0.09} r2={0.09} h={0.16} c="#C9A227" metal={0.6} rough={0.35} />
    </group>
    <group position={[4.25, 0, 0.1]}>
      <Cyl p={[0, 0.4, 0]} r1={0.46} r2={0.36} h={0.8} c={CORAL} />
      {Array.from({length: 7}, (_, i) => {
        const a = (i / 7) * Math.PI * 2;
        return <mesh key={i} position={[Math.cos(a) * 0.28, 1.35, Math.sin(a) * 0.28]}
          rotation={[Math.sin(a) * 0.5 + Math.sin(t * 1.6 + i) * 0.045, 0, Math.cos(a) * 0.5]} castShadow>
          <coneGeometry args={[0.16, 1.45, 8]} /><Mat c={i % 2 ? SAGE : '#6E9A6B'} /></mesh>;
      })}
    </group>
    {/* meja kayu hero zone */}
    <group position={[1.3, 0, -0.2]}>
      <Box p={[0, 1.04, 0]} s={[3.05, 0.17, 1.75]} c="#9C6B45" rough={0.6} ei={0.24} />
      <Box p={[0, 0.92, 0]} s={[2.75, 0.09, 1.5]} c="#7A4E33" />
      {[[-1.35, -0.72], [1.35, -0.72], [-1.35, 0.72], [1.35, 0.72]].map(([x, z], i) =>
        <Box key={i} p={[x, 0.47, z]} s={[0.19, 0.95, 0.19]} c="#5C3D28" />)}
    </group>
  </group>
);

/* hujan miring 3 kedalaman (parallax): garis jatuh miring kena angin */
const Rain: React.FC<{t: number; intensity: number}> = ({t, intensity}) => {
  const drops = useMemo(() => Array.from({length: 150}, (_, i) => ({
    x: -5.5 + rand(i * 3 + 1) * 11, y: rand(i * 7 + 2) * 7.5, z: -2.6 + rand(i * 11 + 3) * 5.6,
    sp: 5.2 + rand(i * 13 + 4) * 2.6, len: 0.34 + rand(i * 17 + 5) * 0.3,
  })), []);
  if (intensity <= 0.02) return null;
  const n = Math.floor(drops.length * intensity);
  return (
    <group>
      {drops.slice(0, n).map((d, i) => {
        const y = 7.2 - ((d.y + t * d.sp) % 7.4);
        const x = d.x + (7.2 - y) * 0.34; // miring: makin turun makin geser angin
        const fg = d.z > 1.6;
        return <mesh key={i} position={[x, y, d.z]} rotation={[0, 0, 0.42]}>
          <boxGeometry args={[fg ? 0.026 : 0.016, d.len * (fg ? 1.35 : 1), 0.016]} />
          <meshBasicMaterial color="#BFD9F2" transparent opacity={fg ? 0.6 : 0.42} /></mesh>;
      })}
      {/* cipratan genangan */}
      {Array.from({length: Math.floor(16 * intensity)}, (_, i) => {
        const ph = (t * 2.4 + rand(i * 19) * 2) % 1;
        return <mesh key={`s${i}`} position={[-3.6 + rand(i * 23 + 1) * 7.4, 0.05 + ph * 0.16, 1 + rand(i * 29) * 2.6]}
          scale={[0.4 + ph, 0.25 + ph * 0.5, 0.4 + ph]}>
          <torusGeometry args={[0.13, 0.016, 6, 18]} />
          <meshBasicMaterial color="#CFE6FA" transparent opacity={0.65 * (1 - ph)} /></mesh>;
      })}
    </group>
  );
};

/* ---------- hero per beat ---------- */
const Umbrella: React.FC<{t: number; big?: boolean}> = ({t, big}) => {
  const sway = Math.sin(t * 2.3) * 0.13 + Math.sin(t * 5.1) * 0.035; // oleng kena angin
  const s = big ? 1.12 : 0.95;
  return (
    <group position={[0.65, 3.62, 0.3]} rotation={[0.08, -0.22, 0.3 + sway]} scale={s}>
      {/* kubah payung amber segment + rusuk + ujung */}
      <mesh castShadow receiveShadow>
        <sphereGeometry args={[1.95, 28, 14, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
        <meshStandardMaterial color={AMBER} roughness={0.55} side={THREE.DoubleSide}
          emissive={AMBER} emissiveIntensity={0.3} /></mesh>
      <mesh position={[0, -0.13, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[1.94, 0.05, 10, 44]} /><Mat c="#C98A1B" ei={0.34} /></mesh>
      {Array.from({length: 8}, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return <Ball key={i} p={[Math.cos(a) * 1.94, -0.16, Math.sin(a) * 1.94]} r={0.075} c={CORAL} />;
      })}
      <Cyl p={[0, 0.95, 0]} r1={0.035} r2={0.055} h={0.5} c={NAVY} />
      <Ball p={[0, 1.24, 0]} r={0.09} c={CORAL} />
      {/* gagang + pegangan melengkung */}
      <Cyl p={[0, -0.72, 0]} r1={0.045} r2={0.045} h={1.45} c="#33456B" rough={0.45} />
      <mesh position={[0.17, -1.5, 0]} rotation={[0, 0, Math.PI]} castShadow>
        <torusGeometry args={[0.17, 0.045, 10, 22, Math.PI]} /><Mat c="#33456B" rough={0.45} /></mesh>
      {/* tetesan meluncur dari tepi kubah */}
      {Array.from({length: 10}, (_, i) => {
        const a = (i / 10) * Math.PI * 2 + 0.3, ph = (t * 1.7 + rand(i * 31)) % 1;
        return <Ball key={i} p={[Math.cos(a) * 1.95, -0.22 - ph * 1.6, Math.sin(a) * 1.95]}
          r={0.045} s={[0.8, 1.5, 0.8]} c="#BFD9F2" op={0.85 * (1 - ph * 0.5)} ei={0.6} />;
      })}
    </group>
  );
};

const Coin3D: React.FC<{t: number; p?: [number, number, number]; s?: number; spin?: number}> =
  ({t, p = [1.15, 2.75, 0.35], s = 1, spin = 1}) => (
    <group position={[p[0], p[1] + Math.sin(t * 2.1) * 0.09, p[2]]}
      rotation={[1.08, t * 1.9 * spin, 0.12]} scale={s}>
      <Cyl p={[0, 0, 0]} r1={0.92} r2={0.92} h={0.17} c="#F2B93B" seg={36} metal={0.65} rough={0.3} ei={0.32} />
      <Cyl p={[0, 0.095, 0]} r1={0.7} r2={0.7} h={0.03} c="#FFD97A" seg={36} metal={0.7} rough={0.25} ei={0.38} />
      <Cyl p={[0, -0.095, 0]} r1={0.7} r2={0.7} h={0.03} c="#FFD97A" seg={36} metal={0.7} rough={0.25} ei={0.38} />
      <Ball p={[0, 0.12, 0]} r={0.3} s={[1, 0.35, 1]} c={AMBER} ei={0.4} />
    </group>
  );

const Scale3D: React.FC<{t: number; tilt: number; leftC: string; rightC: string}> =
  ({t, tilt, leftC, rightC}) => {
    const a = tilt * 0.34 + Math.sin(t * 1.8) * 0.03;
    return (
      <group position={[1.05, 1.13, 0.3]}>
        <Cyl p={[0, 0.09, 0]} r1={0.62} r2={0.78} h={0.18} c={NAVY} seg={28} />
        <Cyl p={[0, 1.05, 0]} r1={0.09} r2={0.13} h={1.95} c="#C9A227" metal={0.6} rough={0.35} ei={0.3} />
        <Ball p={[0, 2.12, 0]} r={0.17} c={AMBER} />
        <group position={[0, 2.02, 0]} rotation={[0, -0.18, a]}>
          <Box p={[0, 0, 0]} s={[3.5, 0.11, 0.11]} c="#C9A227" metal={0.6} rough={0.35} />
          {([-1, 1] as const).map(side => (
            <group key={side} position={[side * 1.62, 0, 0]} rotation={[0, 0, -a]}>
              {[-0.42, 0, 0.42].map((dx, i) =>
                <Box key={i} p={[dx * 0.55, -0.42, 0]} s={[0.035, 0.9, 0.035]} c="#8A6D14" r={[0, 0, dx * 0.62]} />)}
              <Cyl p={[0, -0.88, 0]} r1={0.68} r2={0.3} h={0.24} c={side < 0 ? leftC : rightC} seg={28} ei={0.34} />
              {side < 0
                ? <><Ball p={[-0.2, -0.62, 0.1]} r={0.24} c={SAGE} /><Ball p={[0.22, -0.6, -0.08]} r={0.2} c={CREAM} /><Box p={[0, -0.48, 0.16]} s={[0.42, 0.3, 0.1]} c={AMBER} r={[0.2, 0.4, 0.15]} /></>
                : <><Ball p={[0, -0.58, 0]} r={0.3} s={[1.25, 0.72, 1]} c="#EAF2FA" ei={0.5} /><Ball p={[0.3, -0.5, 0.12]} r={0.2} c="#D7E7F7" ei={0.5} /></>}
            </group>
          ))}
        </group>
      </group>
    );
  };

const BookBig: React.FC<{t: number}> = ({t}) => (
  <group position={[1.3, 2.3 + Math.sin(t * 1.7) * 0.07, 0.3]} scale={0.92} rotation={[0.32, -0.42 + Math.sin(t * 0.7) * 0.07, 0.05]}>
    <Box p={[0, 0, -0.14]} s={[2.15, 2.85, 0.34]} c={NAVY} ei={0.26} />
    <Box p={[0.1, 0, 0.02]} s={[1.98, 2.68, 0.3]} c={CREAM} ei={0.3} />
    <Box p={[0, 0, 0.2]} s={[2.15, 2.85, 0.1]} c={AMBER} ei={0.34} />
    <Box p={[0, 0.78, 0.27]} s={[1.55, 0.34, 0.04]} c={NAVY} />
    <Box p={[0, 0.28, 0.27]} s={[1.25, 0.26, 0.04]} c={NAVY} />
    <Box p={[0, -0.55, 0.27]} s={[0.9, 0.16, 0.04]} c={CORAL} />
    <Ball p={[0, -1.02, 0.27]} r={0.3} s={[1, 1, 0.3]} c={SAGE} />
    <Box p={[-1.12, 0, 0]} s={[0.16, 2.85, 0.42]} c="#C98A1B" />
    {/* kartu poker melayang di samping buku */}
    {[[-1.75, 0.9, 0.5, 0.4], [1.8, 0.55, 0.4, -0.35], [1.65, -1.05, 0.55, 0.25]].map(([x, y, z, rz], i) => (
      <group key={i} position={[x, y + Math.sin(t * 2 + i * 2) * 0.09, z]} rotation={[0.15, rz, rz * 0.7]}>
        <Box p={[0, 0, 0]} s={[0.72, 1.02, 0.05]} c="#FFFFFF" ei={0.42} />
        <Ball p={[0, 0.12, 0.04]} r={0.17} s={[1, 1, 0.3]} c={i % 2 ? NAVY : CORAL} />
        <Ball p={[-0.22, 0.36, 0.04]} r={0.08} s={[1, 1, 0.3]} c={i % 2 ? NAVY : CORAL} />
      </group>
    ))}
  </group>
);

const Journal: React.FC<{t: number; lines: number; pct: boolean}> = ({t, lines, pct}) => (
  <group position={[1.05, 1.16, 0.3]} rotation={[0, -0.22, 0]}>
    <Box p={[0, 0.1, 0]} s={[3.1, 0.2, 2.25]} c={CORAL} ei={0.3} />
    {([-1, 1] as const).map(side => (
      <group key={side} position={[side * 0.76, 0.24, 0]} rotation={[0, 0, side * -0.045]}>
        <Box p={[0, 0, 0]} s={[1.48, 0.09, 2.08]} c={CREAM} ei={0.34} />
        {Array.from({length: 6}, (_, i) => {
          const on = side < 0 ? i < Math.ceil(lines / 2) : i < Math.floor(lines / 2);
          return <Box key={i} p={[-0.08, 0.055, -0.78 + i * 0.3]}
            s={[on ? 1.05 - (i % 3) * 0.16 : 1.15, 0.02, 0.075]}
            c={on ? NAVY : '#D8C49A'} ei={on ? 0.25 : 0.3} />;
        })}
      </group>
    ))}
    {/* pensil raksasa menulis, bergerak sinkron baris */}
    <group position={[0.55 + Math.sin(t * 3.4) * 0.42, 0.95, 0.25 + Math.cos(t * 1.7) * 0.3]}
      rotation={[0.5, 0, -0.85 + Math.sin(t * 3.4) * 0.09]}>
      <Cyl p={[0, 0.55, 0]} r1={0.11} r2={0.11} h={1.5} c="#33456B" seg={6} rough={0.5} />
      <mesh position={[0, -0.32, 0]} rotation={[Math.PI, 0, 0]} castShadow>
        <coneGeometry args={[0.11, 0.34, 16]} /><Mat c="#E9BC7E" /></mesh>
      <Cyl p={[0, 1.36, 0]} r1={0.12} r2={0.12} h={0.16} c="#C9A227" metal={0.7} rough={0.3} />
      <Ball p={[0, 1.5, 0]} r={0.11} s={[1, 0.7, 1]} c={CORAL} />
    </group>
    {pct && (
      <group position={[1.85, 1.75 + Math.sin(t * 2.4) * 0.08, 0.7]} rotation={[0, -0.3, -0.1]}>
        <Cyl p={[0, 0, 0]} r1={0.62} r2={0.62} h={0.14} c={AMBER} seg={32} r={[Math.PI / 2, 0, 0]} ei={0.4} />
        <Cyl p={[0, 0, 0.09]} r1={0.47} r2={0.47} h={0.04} c={CREAM} seg={32} r={[Math.PI / 2, 0, 0]} ei={0.4} />
      </group>
    )}
    {/* kalender kecil tanggal menilai lagi */}
    <group position={[-1.95, 0.85, 0.55]} rotation={[-0.12, 0.42, 0]}>
      <Box p={[0, 0, 0]} s={[0.95, 1.15, 0.09]} c="#FFFFFF" ei={0.4} />
      <Box p={[0, 0.42, 0.06]} s={[0.95, 0.3, 0.03]} c={CORAL} />
      {Array.from({length: 12}, (_, i) =>
        <Box key={i} p={[-0.32 + (i % 4) * 0.21, 0.12 - Math.floor(i / 4) * 0.24, 0.06]}
          s={[0.13, 0.14, 0.02]} c={i === 9 ? AMBER : '#C9D4E4'} />)}
    </group>
  </group>
);

const Motor: React.FC<{t: number}> = ({t}) => {
  const bob = Math.sin(t * 7) * 0.015;
  return (
    <group position={[1.25, 0.02 + bob, 1.05]} rotation={[0, -0.32, 0]} scale={1.08}>
      {([-1.05, 1.05] as const).map((x, i) => (
        <group key={i} position={[x, 0.52, 0]}>
          <mesh castShadow receiveShadow><torusGeometry args={[0.5, 0.13, 14, 32]} /><Mat c="#232B3A" rough={0.9} ei={0.15} /></mesh>
          <Cyl p={[0, 0, 0]} r1={0.17} r2={0.17} h={0.16} c="#C9A227" seg={20} r={[Math.PI / 2, 0, 0]} metal={0.6} rough={0.35} />
          {[0, 1, 2].map(k => <Box key={k} p={[0, 0, 0]} s={[0.92, 0.07, 0.07]} c="#8A97AC" r={[0, 0, k * Math.PI / 3]} />)}
        </group>
      ))}
      <Box p={[-0.15, 0.78, 0]} s={[1.7, 0.34, 0.42]} c={CORAL} r={[0, 0, 0.1]} ei={0.32} />
      <Box p={[-0.72, 1.18, 0]} s={[1.25, 0.22, 0.52]} c={NAVY} r={[0, 0, 0.06]} />
      <Box p={[0.72, 1.02, 0]} s={[0.85, 0.62, 0.46]} c={AMBER} r={[0, 0, -0.38]} ei={0.34} />
      <Box p={[0.18, 0.52, 0]} s={[0.95, 0.5, 0.5]} c="#33456B" />
      <Cyl p={[1.12, 1.62, 0]} r1={0.05} r2={0.05} h={0.85} c="#33456B" r={[0, 0, -0.5]} />
      <Cyl p={[1.32, 1.98, 0]} r1={0.045} r2={0.045} h={1.05} c="#232B3A" r={[Math.PI / 2, 0, 0]} />
      <Ball p={[1.32, 1.98, 0.56]} r={0.09} c={NAVY} /><Ball p={[1.32, 1.98, -0.56]} r={0.09} c={NAVY} />
      <Ball p={[1.28, 1.66, 0]} r={0.19} s={[0.7, 1, 1]} c="#FFE9B8" ei={0.95} />
      <Box p={[-1.42, 1.05, 0]} s={[0.55, 0.42, 0.6]} c={SAGE} r={[0, 0, 0.12]} />
      {/* awan PHK di atas motor */}
      <group position={[-0.4 + Math.sin(t * 0.9) * 0.14, 3.15, -0.3]}>
        <Ball p={[0, 0, 0]} r={0.72} s={[1.5, 0.62, 0.8]} c="#3A4E73" ei={0.3} />
        <Ball p={[0.62, 0.18, 0]} r={0.5} s={[1.3, 0.6, 0.75]} c="#43587F" ei={0.3} />
        <Ball p={[-0.62, 0.12, 0]} r={0.46} s={[1.25, 0.58, 0.7]} c="#334767" ei={0.3} />
      </group>
    </group>
  );
};

const Hero: React.FC<{t: number; beat: number; bt: number}> = ({t, beat, bt}) => {
  const pop = backOut(clamp(bt / 0.45));
  const wrap = (el: React.ReactNode) => <group scale={0.55 + pop * 0.45}>{el}</group>;
  switch (beat) {
    case 0: return wrap(<Umbrella t={t} big />);
    case 1: return wrap(<><Coin3D t={t} s={1.05} />
      <group position={[2.35, 1.75, 0.2]} rotation={[0.4, t * 1.4, 0.3]}>
        <Box p={[0, 0, 0]} s={[0.85, 0.85, 0.85]} c={CREAM} ei={0.38} />
        {[[0, 0, 0.44], [-0.22, 0.22, 0.44], [0.22, -0.22, 0.44]].map(([x, y, z], i) =>
          <Ball key={i} p={[x, y, z]} r={0.1} s={[1, 1, 0.4]} c={NAVY} />)}
      </group></>);
    case 2: return wrap(<group position={[1.05, 2.5 + Math.sin(t * 2) * 0.08, 0.3]} rotation={[0.1, -0.3, 0.06]}>
      {/* ikon simpan (bookmark) + panah kirim 3D */}
      <Box p={[-0.55, 0, 0]} s={[1.05, 1.7, 0.22]} c={AMBER} ei={0.38} />
      <mesh position={[-0.55, -0.98, 0]} rotation={[0, 0, Math.PI]} castShadow>
        <coneGeometry args={[0.52, 0.55, 4]} /><Mat c={AMBER} ei={0.38} /></mesh>
      <Ball p={[-0.55, 0.42, 0.14]} r={0.3} s={[1, 1, 0.4]} c={NAVY} />
      <group position={[0.95, 0.15, 0.15]} rotation={[0, 0, -0.5 + Math.sin(t * 2.6) * 0.1]}>
        <Box p={[0, 0, 0]} s={[1.35, 0.42, 0.2]} c={SAGE} ei={0.38} />
        <mesh position={[0.95, 0, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
          <coneGeometry args={[0.48, 0.75, 20]} /><Mat c={SAGE} ei={0.38} /></mesh>
      </group></group>);
    case 3: return wrap(<Scale3D t={t} tilt={Math.sin(t * 0.85) * 0.85} leftC={SAGE} rightC="#5B7BA5" />);
    case 4: return wrap(<BookBig t={t} />);
    case 5: return wrap(<Journal t={t} lines={Math.floor(prog(bt, 0.4, 5.6) * 8)} pct={false} />);
    case 6: return wrap(<Journal t={t} lines={4 + Math.floor(prog(bt, 0.3, 6.5) * 8)} pct={bt > 4.6} />);
    case 7: return wrap(<Journal t={t} lines={12} pct={false} />);
    case 8: return wrap(<Motor t={t} />);
    case 9: return wrap(<><Coin3D t={t} p={[0.75, 2.9, 0.3]} s={0.95} spin={2.6} />
      {/* grafik naik + api gorengan */}
      <group position={[1.95, 1.55, 0.15]}>
        {[0.5, 0.95, 1.5, 2.2].map((h, i) =>
          <Box key={i} p={[-0.75 + i * 0.5, h / 2, 0]} s={[0.4, h, 0.4]} c={i === 3 ? CORAL : SAGE} ei={0.34} />)}
        <Box p={[0.05, 1.85, 0.1]} s={[2.1, 0.13, 0.13]} c={AMBER} r={[0, 0, 0.72]} ei={0.45} />
        <mesh position={[0.85, 2.62, 0.1]} rotation={[0, 0, -0.72 - Math.PI / 2 + Math.PI]} castShadow>
          <coneGeometry args={[0.3, 0.62, 16]} /><Mat c={AMBER} ei={0.45} /></mesh>
      </group>
      {Array.from({length: 6}, (_, i) => {
        const ph = (t * 1.5 + i * 0.17) % 1;
        return <mesh key={i} position={[0.35 + rand(i * 37) * 0.9, 1.75 + ph * 0.9, 0.75]}
          scale={[1 - ph * 0.55, 1.25, 1 - ph * 0.55]} castShadow>
          <coneGeometry args={[0.17, 0.55, 10]} />
          <meshStandardMaterial color={i % 2 ? '#F28C3C' : CORAL} emissive="#C24E12"
            emissiveIntensity={0.75} transparent opacity={0.9 - ph * 0.45} /></mesh>;
      })}</>);
    case 10: return wrap(<Scale3D t={t} tilt={-0.25 + Math.sin(t * 1.1) * 0.2} leftC={AMBER} rightC="#5B7BA5" />);
    case 11: return wrap(<group position={[1.05, 2.55 + Math.sin(t * 1.8) * 0.07, 0.3]} rotation={[0.08, -0.28, 0]}>
      {/* perisai batas + dadu dicoret */}
      <Cyl p={[0, 0, -0.12]} r1={1.28} r2={1.28} h={0.2} c={SAGE} seg={36} r={[Math.PI / 2, 0, 0]} ei={0.34} />
      <Cyl p={[0, 0, 0]} r1={1.05} r2={1.05} h={0.16} c={CREAM} seg={36} r={[Math.PI / 2, 0, 0]} ei={0.38} />
      <group rotation={[0.3, 0.5, 0.2]}>
        <Box p={[0, 0, 0.12]} s={[0.95, 0.95, 0.95]} c="#FFFFFF" ei={0.42} />
        {[[0, 0], [-0.26, 0.26], [0.26, -0.26]].map(([x, y], i) =>
          <Ball key={i} p={[x, y, 0.62]} r={0.12} s={[1, 1, 0.4]} c={NAVY} />)}
      </group>
      <Box p={[0, 0, 0.78]} s={[2.5, 0.3, 0.1]} c={CORAL} r={[0, 0, -0.72]} ei={0.45} />
    </group>);
    case 12: return wrap(<><Journal t={t} lines={12} pct={false} />
      <group position={[2.5, 3.0 + Math.sin(t * 2.2) * 0.09, 0.6]} rotation={[0, -0.35, 0.12]}>
        <Cyl p={[0, 0, 0]} r1={0.58} r2={0.58} h={0.15} c={SAGE} seg={32} r={[Math.PI / 2, 0, 0]} ei={0.4} />
        <Box p={[-0.16, -0.05, 0.1]} s={[0.42, 0.15, 0.06]} c="#FFFFFF" r={[0, 0, -0.7]} ei={0.5} />
        <Box p={[0.14, 0.08, 0.1]} s={[0.68, 0.15, 0.06]} c="#FFFFFF" r={[0, 0, 0.65]} ei={0.5} />
      </group></>);
    case 13: return wrap(<Scale3D t={t} tilt={0.55} leftC={AMBER} rightC="#5B7BA5" />);
    default: return wrap(<Umbrella t={t} big />);
  }
};

/* partikel ambient melayang (debu cahaya / percik) */
const Particles: React.FC<{t: number}> = ({t}) => (
  <group>{Array.from({length: 42}, (_, i) => {
    const x = -4.6 + rand(i * 41 + 1) * 9.2, y = 0.6 + ((rand(i * 43 + 2) * 5.4 + t * (0.14 + rand(i) * 0.2)) % 5.6),
      z = -2.2 + rand(i * 47 + 3) * 4.6;
    return <Ball key={i} p={[x + Math.sin(t * 0.9 + i * 1.7) * 0.16, y, z]} r={0.035 + rand(i * 53) * 0.045}
      c={i % 3 ? '#FFE3A3' : SAGE} op={0.75} ei={0.8} />;
  })}</group>
);

const Scene: React.FC<{t: number; beat: number; bt: number}> = ({t, beat, bt}) => {
  const B = BEATS[beat];
  const warm = beat >= 5 && beat <= 7 || beat >= 13 ? 1 : 0.25;
  const close = beat === 0 || beat === 14 ? 1.14 : beat === 1 || beat === 13 ? 1.05 : 0.96;
  const poseK = backOut(clamp(bt / 0.5));
  return (
    <>
      <color attach="background" args={[warm > 0.5 ? '#16283F' : '#122036']} />
      <fog attach="fog" args={['#122036', 15, 27]} />
      <ambientLight intensity={1.02} />
      <hemisphereLight args={['#FFE9C4', '#24365A', 0.85]} />
      <directionalLight position={[5, 8, 4]} intensity={2.35} color="#FFE3B0" castShadow
        shadow-mapSize={[1024, 1024]} shadow-camera-left={-7} shadow-camera-right={7}
        shadow-camera-top={8} shadow-camera-bottom={-3} shadow-bias={-0.0004} />
      <pointLight position={[-3.0, 4.2, 1.6]} intensity={15} color="#FFC96B" distance={11} />
      <pointLight position={[1.1, 3.6, 2.8]} intensity={9 + warm * 9} color="#FFB93B" distance={9} />
      <Cam t={t} />
      <World t={t} warm={warm} />
      <Hero t={t} beat={beat} bt={bt} />
      <Tunas3D t={t} position={[-1.5, 0.32, 0.9]} scale={close} mood={B.mood}
        yaw={0.32 + Math.sin(t * 0.8) * 0.05}
        pose={{point: B.point * poseK, think: B.think * poseK, celeb: B.celeb * poseK, bounce: B.bounce}} />
      <Rain t={t} intensity={B.rain} />
      <Particles t={t} />
    </>
  );
};

/* ---------- overlay ---------- */
type Chunk = {s: number; e: number; words: {w: string; kw: boolean}[]};
const CH = captions as Chunk[];

export const Video: React.FC<{coverText?: string; coverMode?: boolean}> =
  ({coverText = 'BENER, TAPI JELEK?', coverMode = false}) => {
  const frame = useCurrentFrame();
  const t = coverMode ? 0.35 : frame / FPS;
  const beat = beatAt(t), B = BEATS[beat], bt = t - B.start;
  const chunk = CH.find(c => t >= c.s - 0.04 && t < c.e + 0.1);
  const titleK = backOut(clamp(bt / 0.42));
  const showCoverText = coverMode || t < 2.65;
  const endQ = beat === 14 && bt > 0.5;
  return (
    <AbsoluteFill style={{background: DEEP, overflow: 'hidden', fontFamily: FONT}}>
      <ThreeCanvas width={1152} height={2048} shadows
        camera={{fov: 46, near: 0.1, far: 60, position: [4, 3.4, 10]}}>
        <Scene t={t} beat={beat} bt={Math.max(0, bt)} />
      </ThreeCanvas>
      <div style={{position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse at 50% 42%, transparent 48%, rgba(8,18,36,0.4) 100%)'}} />
      {/* header brand sejak frame 0 */}
      <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 138,
        background: 'rgba(16,35,63,0.93)', borderBottom: `5px solid ${AMBER}`,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 42px'}}>
        <div style={{color: AMBER, fontWeight: 900, fontSize: 40, letterSpacing: 1}}>
          {B.counter ? `${B.counter}/15` : 'PSIKOLOGI'}</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 13}}>
          <Img src={LOGO} style={{width: 64, height: 64, borderRadius: 14}} />
          <div style={{lineHeight: 1.12}}>
            <div style={{color: CREAM, fontWeight: 900, fontSize: 37}}>
              Aksara<span style={{color: AMBER}}>Pikir</span></div>
            <div style={{color: SAGE, fontWeight: 800, fontSize: 23, letterSpacing: 3}}>
              BUKU • PIKIR • CERITA</div>
          </div>
        </div>
      </div>
      {/* cover satu pukulan = frame 0 */}
      {showCoverText && (
        <div style={{position: 'absolute', top: 168, left: 36, right: 36, textAlign: 'center',
          transform: `scale(${0.9 + backOut(clamp(t / 0.4)) * 0.1}) rotate(-2deg)`}}>
          <div style={{display: 'inline-block', background: 'rgba(16,35,63,0.88)', border: `7px solid ${AMBER}`,
            borderRadius: 34, padding: '20px 40px 26px', boxShadow: '0 22px 55px rgba(0,0,0,0.5)'}}>
            <div style={{color: '#FFFFFF', fontWeight: 900, fontSize: coverText.length > 16 ? 96 : 118,
              lineHeight: 1.04, letterSpacing: 0.5}}>{coverText}</div>
          </div>
          <div style={{marginTop: 18, color: CREAM, fontWeight: 800, fontSize: 34,
            textShadow: '0 3px 14px rgba(0,0,0,0.85)'}}>Thinking in Bets — Annie Duke</div>
        </div>
      )}
      {/* judul beat kinetik */}
      {!showCoverText && !endQ && (
        <div style={{position: 'absolute', top: 172, left: 40, right: 40, textAlign: 'center',
          transform: `translateY(${(1 - titleK) * -34}px) scale(${0.92 + titleK * 0.08})`, opacity: titleK}}>
          <div style={{display: 'inline-block', background: 'rgba(16,35,63,0.86)', border: `5px solid ${AMBER}`,
            borderRadius: 28, padding: '14px 36px 18px', boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}}>
            <div style={{color: '#FFFFFF', fontWeight: 900, fontSize: B.title.length > 17 ? 66 : 80,
              lineHeight: 1.05}}>{B.title}</div>
            {B.sub && <div style={{color: AMBER, fontWeight: 800, fontSize: 38, marginTop: 6}}>{B.sub}</div>}
          </div>
        </div>
      )}
      {/* label timbangan / jurnal */}
      {beat === 10 && bt > 1.6 && (
        <div style={{position: 'absolute', top: 560, left: 0, right: 0, display: 'flex',
          justifyContent: 'space-between', padding: '0 56px', fontWeight: 900, fontSize: 46}}>
          <span style={{background: AMBER, color: NAVY, borderRadius: 999, padding: '8px 34px',
            border: `5px solid ${NAVY}`}}>PROSES</span>
          <span style={{background: '#5B7BA5', color: '#FFFFFF', borderRadius: 999, padding: '8px 34px',
            border: `5px solid ${NAVY}`}}>HASIL</span>
        </div>
      )}
      {beat === 6 && bt > 4.4 && (
        <div style={{position: 'absolute', top: 520, right: 120, background: AMBER, color: NAVY,
          fontWeight: 900, fontSize: 92, borderRadius: 999, padding: '6px 44px',
          border: `6px solid ${NAVY}`, transform: `scale(${backOut(clamp((bt - 4.4) / 0.4))}) rotate(-6deg)`,
          boxShadow: '0 16px 40px rgba(0,0,0,0.4)'}}>70%</div>
      )}
      {beat === 6 && (
        <div style={{position: 'absolute', top: 470, left: 56, display: 'flex', flexDirection: 'column', gap: 12}}>
          {['KEPUTUSAN', 'ALASAN TERKUAT', 'YAKIN %', 'TANGGAL NILAI LAGI'].map((x, i) => (
            <div key={x} style={{opacity: bt > 0.4 + i * 1.55 ? 1 : 0.28,
              transform: `translateX(${bt > 0.4 + i * 1.55 ? 0 : -26}px)`,
              background: bt > 0.4 + i * 1.55 ? SAGE : 'rgba(16,35,63,0.8)', color: bt > 0.4 + i * 1.55 ? NAVY : CREAM,
              fontWeight: 900, fontSize: 35, borderRadius: 16, padding: '8px 24px', width: 'fit-content',
              border: `4px solid ${NAVY}`}}>{i + 1}/4 {x}</div>
          ))}
        </div>
      )}
      {/* kartu sitasi buku */}
      {beat === 4 && bt > 0.35 && (
        <div style={{position: 'absolute', left: 64, right: 64, bottom: 330,
          transform: `translateY(${(1 - backOut(clamp((bt - 0.35) / 0.45))) * 60}px)`,
          background: 'rgba(241,232,215,0.97)', border: `6px solid ${NAVY}`, borderRadius: 30,
          padding: '26px 40px', boxShadow: '0 22px 55px rgba(0,0,0,0.5)', textAlign: 'center'}}>
          <div style={{color: NAVY, fontWeight: 900, fontSize: 58, lineHeight: 1.08}}>Thinking in Bets</div>
          <div style={{color: '#8A5A14', fontWeight: 800, fontSize: 40, marginTop: 6}}>
            Annie Duke • 2018</div>
          <div style={{color: NAVY, fontWeight: 700, fontSize: 34, marginTop: 8}}>
            resulting = menilai keputusan dari hasilnya</div>
        </div>
      )}
      {/* endcard pertanyaan persis + loop payung */}
      {endQ && (
        <div style={{position: 'absolute', top: 185, left: 48, right: 48, textAlign: 'center',
          transform: `scale(${0.92 + backOut(clamp((bt - 0.5) / 0.45)) * 0.08})`}}>
          <div style={{background: 'rgba(16,35,63,0.92)', border: `7px solid ${AMBER}`, borderRadius: 36,
            padding: '34px 44px 40px', boxShadow: '0 24px 60px rgba(0,0,0,0.55)'}}>
            <div style={{color: '#FFFFFF', fontWeight: 900, fontSize: 66, lineHeight: 1.22}}>
              Keputusan apa yang hasilnya jelek, padahal cara lo mutusin waktu itu sebenarnya udah bener? Ceritain.</div>
          </div>
        </div>
      )}
      {/* caption chunk keyword pop sinkron timestamp asli */}
      {!coverMode && (
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, minHeight: 232,
          background: 'rgba(16,35,63,0.96)', borderTop: `6px solid ${AMBER}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '22px 58px 42px'}}>
          <div style={{fontWeight: 900, fontSize: 60, lineHeight: 1.24, color: '#FFFFFF', textAlign: 'center'}}>
            {chunk ? chunk.words.map((w, i) => {
              const active = t >= chunk.s + (chunk.e - chunk.s) * (i / chunk.words.length);
              return <span key={i} style={{
                color: w.kw ? AMBER : '#FFFFFF',
                display: 'inline-block', marginRight: 24,
                transform: w.kw && active ? 'scale(1.07)' : 'scale(1)',
                textShadow: w.kw ? '0 4px 18px rgba(232,168,44,0.45)' : 'none'}}>{w.w}</span>;
            }) : (beat === 14 ? 'Ceritain di komentar ya.' : '')}
          </div>
        </div>
      )}
      {/* progress bar */}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 12,
        background: 'rgba(241,232,215,0.25)'}}>
        <div style={{height: '100%', width: `${clamp(t / TOTAL_S) * 100}%`, background: AMBER}} />
      </div>
    </AbsoluteFill>
  );
};
