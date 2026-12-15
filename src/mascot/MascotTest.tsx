import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {MascotTunas} from "./MascotTunas";
import {TunasExprName, Word, tunasEmotionTransition} from "./expressions";
import {celebrate, idle, present, read} from "./poses";
import {TUNAS_COLORS as C} from "./looks";

/*
 * Komposisi TEST RIG SAJA (bukan video tayang): 150 frame @30fps = 5 dtk.
 * Pergantian ekspresi + 1 pose present + mulut dari kata dummy.
 * Segmen (frame):
 *    0-29   neutral  + idle        (kata: "Halo aku Tunas")
 *   30-59   curious  + present     (kata: "tunjuk buku")
 *   60-89   happy    + celebrate   (kata: "seru banget")
 *   90-119  surprised + idle
 *  120-149  thinking + read
 * Label bawah layar menunjukkan ekspresi + pose aktif (bantu QA stills).
 */

export const DUMMY_WORDS: Word[] = [
  {word: "Halo", start: 0.2, end: 0.6},
  {word: "aku", start: 0.7, end: 1.0},
  {word: "Tunas", start: 1.1, end: 1.6},
  {word: "tunjuk", start: 2.0, end: 2.5},
  {word: "buku", start: 2.6, end: 3.1},
  {word: "seru", start: 3.4, end: 3.9},
  {word: "banget", start: 4.1, end: 4.6},
];

const SEGMENTS: {from: number; to: number; expr: TunasExprName; label: string}[] = [
  {from: 0, to: 30, expr: "neutral", label: "neutral + idle"},
  {from: 30, to: 60, expr: "curious", label: "curious + present"},
  {from: 60, to: 90, expr: "happy", label: "happy + celebrate"},
  {from: 90, to: 120, expr: "surprised", label: "surprised + idle"},
  {from: 120, to: 150, expr: "thinking", label: "thinking + read"},
];

export const MascotTest: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  // --- wajah: rantai transisi antar segmen ---
  const segIdx = Math.min(SEGMENTS.findIndex((s) => frame < s.to), SEGMENTS.length - 1);
  const seg = SEGMENTS[segIdx];
  const prevExpr: TunasExprName = segIdx === 0 ? "neutral" : SEGMENTS[segIdx - 1].expr;
  const face = tunasEmotionTransition(frame, fps, prevExpr, seg.expr, seg.from);

  // --- pose: idle dasar, present/read di-ramp 15 frame ---
  const base = idle(t);
  let pose = base;
  if (frame >= 30 && frame < 60) {
    pose = present(base, interpolate(frame, [30, 45], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));
  } else if (frame >= 60 && frame < 90) {
    pose = celebrate(t);
  } else if (frame >= 120) {
    pose = read(base, interpolate(frame, [120, 135], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));
  }

  return (
    <AbsoluteFill style={{backgroundColor: C.navy}}>
      <div
        style={{
          position: "absolute",
          top: 60,
          width: "100%",
          textAlign: "center",
          color: "#FFFFFF",
          fontFamily: '"DejaVu Sans", Arial, sans-serif',
          fontSize: 44,
          fontWeight: 800,
          letterSpacing: 4,
        }}
      >
        MASCOT TEST — TUNAS
      </div>

      <MascotTunas x={576} y={1700} scale={2.2} pose={pose} face={face} words={DUMMY_WORDS} />

      <div
        style={{
          position: "absolute",
          bottom: 120,
          width: "100%",
          textAlign: "center",
          color: "#E8A82C",
          fontFamily: '"DejaVu Sans", Arial, sans-serif',
          fontSize: 52,
          fontWeight: 800,
        }}
      >
        {seg.label}
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 48,
          width: "100%",
          textAlign: "center",
          color: "rgba(255,255,255,0.6)",
          fontFamily: '"DejaVu Sans", Arial, sans-serif',
          fontSize: 32,
        }}
      >
        frame {frame} / 150
      </div>
    </AbsoluteFill>
  );
};
