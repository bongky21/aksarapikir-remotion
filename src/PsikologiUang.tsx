import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {CAPTIONS, SECTIONS} from './data';

const FONT = '"DejaVu Sans", "Liberation Sans", Arial, sans-serif';

const OUTLINE =
  '-3px 0 0 #000, 3px 0 0 #000, 0 -3px 0 #000, 0 3px 0 #000, -3px -3px 0 #000, 3px 3px 0 #000, -3px 3px 0 #000, 3px -3px 0 #000';

export const PsikologiUang: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const t = frame / fps;

  const current =
    CAPTIONS.find((c) => t >= c.start && t < c.end) ??
    CAPTIONS[CAPTIONS.length - 1];
  const startFrame = current.start * fps;
  const elapsed = frame - startFrame;
  // v3: slide up 60px over 150ms + pop to 112% over 150ms
  const slideY = interpolate(elapsed, [0, 4.5], [60, 0], {
    extrapolateRight: 'clamp',
  });
  const pop = interpolate(elapsed, [0, 4.5], [1, 1.12], {
    extrapolateRight: 'clamp',
  });

  const progressWidth = (frame / durationInFrames) * 1152;
  const accentX = ((180 * t) % 1350) - 200;

  return (
    <AbsoluteFill
      style={{backgroundColor: '#0F172A', fontFamily: FONT, overflow: 'hidden'}}
    >
      <Audio src={staticFile('voiceover.mp3')} />

      {/* Badge, top-left (v3: x=40, y=60, fontsize 32, box black@0.5, padding 14) */}
      <div
        style={{
          position: 'absolute',
          left: 40,
          top: 60,
          backgroundColor: 'rgba(0,0,0,0.5)',
          padding: 14,
          color: 'white',
          fontSize: 32,
          fontWeight: 700,
          lineHeight: 1.2,
        }}
      >
        THE PSYCHOLOGY OF MONEY
      </div>

      {/* Section label, centered at y=220, yellow on black@0.55, padding 20 */}
      {SECTIONS.map((s) => {
        if (!s.label || t < s.start || t >= s.end) {
          return null;
        }
        return (
          <div
            key={s.label}
            style={{
              position: 'absolute',
              left: '50%',
              top: 220,
              transform: 'translateX(-50%)',
              backgroundColor: 'rgba(0,0,0,0.55)',
              padding: 20,
              color: '#FFFF00',
              fontSize: s.fontSize,
              fontWeight: 700,
              lineHeight: 1.2,
              whiteSpace: 'nowrap',
            }}
          >
            {s.label}
          </div>
        );
      })}

      {/* Kinetic caption, centered at y=950 (v3 ASS \move to 950) */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 950,
          width: 1032,
          transform: `translate(-50%, -50%) translateY(${slideY}px) scale(${pop})`,
          textAlign: 'center',
          color: current.keyword ? '#FFFF00' : 'white',
          fontSize: 72,
          fontWeight: 700,
          lineHeight: 1.2,
          textShadow: OUTLINE,
        }}
      >
        {current.text}
      </div>

      {/* Section illustration: slide in from a side over 0.5s, then gentle bob */}
      {SECTIONS.map((s) => {
        if (t < s.start || t >= s.end) {
          return null;
        }
        const secElapsed = frame - s.start * fps;
        const x = s.fromLeft
          ? interpolate(secElapsed, [0, 15], [76 - 1000, 76], {
              extrapolateRight: 'clamp',
            })
          : interpolate(secElapsed, [0, 15], [76 + 1000, 76], {
              extrapolateRight: 'clamp',
            });
        const y = 1120 + 20 * Math.sin(2 * Math.PI * t);
        return (
          <Img
            key={s.image}
            src={staticFile(s.image)}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: 1000,
              height: 667,
            }}
          />
        );
      })}

      {/* Moving yellow accent line at y=320 (v3: 180px wide, 6px tall) */}
      <div
        style={{
          position: 'absolute',
          left: accentX,
          top: 320,
          width: 180,
          height: 6,
          backgroundColor: '#FFFF00',
        }}
      />

      {/* Progress bar wipe at the bottom (v3: 1152x18 at y=2030) */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 2030,
          width: progressWidth,
          height: 18,
          backgroundColor: '#FFFF00',
        }}
      />
    </AbsoluteFill>
  );
};
