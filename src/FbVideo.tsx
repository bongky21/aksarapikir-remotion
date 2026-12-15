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

export type Caption = {text: string; start: number; end: number; keyword: boolean};
export type Section = {label: string | null; fontSize: number; start: number; end: number; image: string; fromLeft: boolean};

const FONT = '"DejaVu Sans", "Liberation Sans", Arial, sans-serif';

const OUTLINE =
  '-3px 0 0 #000, 3px 0 0 #000, 0 -3px 0 #000, 0 3px 0 #000, -3px -3px 0 #000, 3px 3px 0 #000, -3px 3px 0 #000, 3px -3px 0 #000';

type Props = {
  captions: Caption[];
  sections: Section[];
  audio: string;
  badge: string;
};

export const FbVideo: React.FC<Props> = ({captions, sections, audio, badge}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const t = frame / fps;

  const current =
    captions.find((c) => t >= c.start && t < c.end) ??
    captions[captions.length - 1];
  const startFrame = current.start * fps;
  const elapsed = frame - startFrame;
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
      <Audio src={staticFile(audio)} />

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
        {badge}
      </div>

      {sections.map((s) => {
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

      {sections.map((s) => {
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
