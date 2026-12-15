import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {BEATS, CAPTIONS, TOTAL} from './data-shampoo';

/*
 * ShampooCitraAyu — video affiliate Citra Ayu Bali Fresh & Mild Coconut
 * Shampoo 500ml (Shopee opaanlp, Rp59.780, 8RB+ terjual). 68.02 dtk, 2041 frame.
 * Naskah 142 kata / 15 segmen, VO f33 (vg_id_f33), caption dari word timestamp
 * asli (prep_shampoo.py, Needleman-Wunsch, 142/142 exact match).
 *
 * Aturan yang dijaga:
 * - Karakter LOCKED Blazer B 'fresh' (bukan Maskot Tunas, bukan v3).
 *   Gambar baru: sh-blazer-holding (pegang botol di pipi) + sh-blazer-hair
 *   (pegang rambut berkilau). Gambar lama pack: tigaperempat.
 * - Produk = crop FOTO ASLI listing (sh-product-bottle.jpg), bukan re-render:
 *   botol coklat kemerahan, pump hitam, label krem/hitam CAB Citra Ayu Bali.
 *   Kelapa = crop foto asli sebagai props di sekitar botol.
 * - Penomoran HANYA di layar (counter 1/3-3/3); VO tanpa "Pertama/Kedua...".
 * - Keyword slam 4f sebelum kata (R1): "SLS-nya?" f130, "Rp59.780" f1597.
 * - Settle-then-hold (R6): elemen yang sudah masuk PIXEL-STILL; ambient
 *   hanya di lapisan background (drift sinus kecil).
 * - Background 4 lapis, bukan navy datar. Subjek 50-70% frame.
 * - Harga di layar bawa konteks: "Rp59.780 DENGAN VOUCHER" (label beat).
 * - End-card hold 1,5 dtk: tidak ada elemen baru setelah t=66.52.
 */

const FONT = '"DejaVu Sans", "Liberation Sans", Arial, sans-serif';
const NAVY = '#1F2A44';
const SAGE = '#8FAE8B';
const AMBER = '#E8A82C';
const CREAM = '#F5F4F0';
const YELLOW = '#FFFF00';
const OUTLINE =
  '-3px 0 0 #000, 3px 0 0 #000, 0 -3px 0 #000, 0 3px 0 #000, -3px -3px 0 #000, 3px 3px 0 #000, -3px 3px 0 #000, 3px -3px 0 #000';
const EMPHASIZED = Easing.bezier(0.05, 0.7, 0.1, 1);
const F = (s: number) => Math.round(s * 30);

const COUNTERS = ['', '', '', '1/3', '2/3', '3/3', '', '', ''];

/** R8: satu gaya transisi — slide-in dari kanan 80px + fade, 18 frame. */
const useEnter = (local: number) => {
  const k = interpolate(local, [0, 18], [0, 1], {
    easing: EMPHASIZED,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return {x: (1 - k) * 80, o: k};
};

const Chip: React.FC<{
  text: string;
  bg?: string;
  fg?: string;
  fontSize?: number;
}> = ({text, bg = 'rgba(0,0,0,0.55)', fg = '#FFFFFF', fontSize = 34}) => (
  <div
    style={{
      backgroundColor: bg,
      color: fg,
      fontSize,
      fontWeight: 800,
      padding: '12px 26px',
      borderRadius: 999,
      whiteSpace: 'nowrap',
    }}
  >
    {text}
  </div>
);

/* Lebar kartu = rasio aspek crop (330/755) supaya tidak ada kolom krem kosong;
   serpihan teks listing di tepi kanan crop sudah dicat krem di file sumber. */
const BottleCard: React.FC<{h?: number}> = ({h = 1180}) => {
  const w = Math.round((330 / 755) * h);
  return (
    <div
      style={{
        width: w,
        height: h,
        backgroundColor: CREAM,
        borderRadius: 36,
        overflow: 'hidden',
        position: 'relative',
        boxShadow: '0 24px 80px rgba(0,0,0,0.35)',
      }}
    >
      <Img
        src={staticFile('sh-product-bottle.jpg')}
        style={{position: 'absolute', left: 0, top: 0, height: h, width: w, objectFit: 'cover'}}
      />
    </div>
  );
};

const Portrait: React.FC<{src: string; w?: number; h?: number}> = ({
  src,
  w = 940,
  h = 1250,
}) => (
  <div
    style={{
      width: w,
      height: h,
      borderRadius: 36,
      overflow: 'hidden',
      position: 'relative',
      boxShadow: '0 24px 80px rgba(0,0,0,0.35)',
    }}
  >
    <Img
      src={staticFile(src)}
      style={{width: '100%', height: '100%', objectFit: 'cover'}}
    />
  </div>
);

export const ShampooCitraAyu: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const t = frame / fps;

  const current =
    CAPTIONS.find((c) => t >= c.start && c.end > t) ??
    CAPTIONS[CAPTIONS.length - 1];
  const beatIdx = BEATS.findIndex((b) => t >= b.start && t < b.end);
  const beat = BEATS[beatIdx === -1 ? BEATS.length - 1 : beatIdx];
  const bi = beatIdx === -1 ? BEATS.length - 1 : beatIdx;
  const local = frame - F(beat.start);

  const enter = useEnter(local);
  const capElapsed = frame - F(current.start);
  const capPop = current.keyword
    ? spring({frame: capElapsed, fps, config: {damping: 12, stiffness: 200}})
    : interpolate(capElapsed, [0, 4], [0.92, 1], {
        easing: EMPHASIZED,
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });

  // R7: kamera tidak pernah diam — drift global 1-2% selama scene.
  const camScale = interpolate(frame, [0, durationInFrames], [1.0, 1.03], {
    extrapolateRight: 'clamp',
  });
  // Gear change ~50% (f1020): punch-in visual 1.0 -> 1.05 selama 12 frame.
  const gear = interpolate(frame, [F(34.0), F(34.4)], [1, 1.05], {
    easing: Easing.out(Easing.exp),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Counter harga: 0 -> 59780 selama frasa harga (52.14 -> 57.5), punch saat mendarat.
  const priceP = interpolate(t, [52.14, 57.5], [0, 1], {
    easing: Easing.out(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const priceVal = Math.round(59780 * priceP);
  const priceStr = `Rp${priceVal.toLocaleString('id-ID')}`;
  const pricePunch = spring({
    frame: frame - F(57.5),
    fps,
    config: {damping: 10, stiffness: 180},
  });

  const bgDrift = Math.sin((frame / 90) * Math.PI * 2) * 8;

  return (
    <AbsoluteFill
      style={{backgroundColor: NAVY, fontFamily: FONT, overflow: 'hidden'}}
    >
      <Audio src={staticFile('sh-voiceover-f33.mp3')} />

      {/* ---- Background 4 lapis (ambient drift hanya di sini, R6) ---- */}
      <div
        style={{
          position: 'absolute',
          left: -200,
          top: -160,
          width: 900,
          height: 900,
          borderRadius: '50%',
          backgroundColor: 'rgba(143,174,139,0.20)',
          transform: `translateX(${bgDrift}px)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          right: -260,
          top: 620,
          width: 760,
          height: 760,
          borderRadius: '50%',
          backgroundColor: 'rgba(232,168,44,0.16)',
          transform: `translateX(${-bgDrift}px)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: -120,
          top: 1180,
          width: 700,
          height: 700,
          borderRadius: '50%',
          backgroundColor: 'rgba(143,174,139,0.14)',
          transform: `translateY(${bgDrift * 0.6}px)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 1152,
          height: 2048,
          background:
            'linear-gradient(180deg, rgba(31,42,68,0) 55%, rgba(10,15,30,0.55) 100%)',
        }}
      />

      {/* ---- Badge brand ---- */}
      <div
        style={{
          position: 'absolute',
          left: 48,
          top: 56,
          backgroundColor: 'rgba(0,0,0,0.5)',
          padding: '12px 22px',
          color: 'white',
          fontSize: 30,
          fontWeight: 800,
          letterSpacing: 2,
          borderRadius: 8,
        }}
      >
        AKSARAPIKIR
      </div>

      {/* ---- Label beat ---- */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 148,
          transform: 'translateX(-50%)',
          backgroundColor: AMBER,
          color: NAVY,
          padding: '14px 28px',
          fontSize: 34,
          fontWeight: 800,
          borderRadius: 999,
          whiteSpace: 'nowrap',
        }}
      >
        {beat.label}
      </div>

      {/* ---- Counter 1/3-3/3 ---- */}
      {COUNTERS[bi] && (
        <div
          style={{
            position: 'absolute',
            right: 48,
            top: 56,
            backgroundColor: YELLOW,
            color: '#000',
            padding: '12px 24px',
            fontSize: 36,
            fontWeight: 900,
            borderRadius: 12,
          }}
        >
          {COUNTERS[bi]}
        </div>
      )}

      {/* ---- Zona visual per beat (slide-in 18f, lalu pixel-still) ---- */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 1152,
          height: 2048,
          transform: `scale(${camScale * gear})`,
          transformOrigin: '50% 0',
          opacity: enter.o,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: 106,
            top: 260,
            width: 940,
            display: 'flex',
            justifyContent: 'center',
            transform: `translateX(${enter.x}px)`,
          }}
        >
          {bi === 0 && <Portrait src="sh-blazer-holding.webp" />}
          {bi === 1 && <Portrait src="sh-blazer-tigaperempat.webp" />}
          {bi === 2 && (
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28}}>
              <BottleCard h={1080} />
              <div style={{display: 'flex', gap: 16}}>
                <Chip text="HALAL" bg={SAGE} fg={NAVY} />
                <Chip text="BPOM" bg={SAGE} fg={NAVY} />
                <Chip text="BEST SELLER" bg={AMBER} fg={NAVY} />
              </div>
            </div>
          )}
          {bi === 3 && (
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28}}>
              <BottleCard h={980} />
              <div
                style={{
                  backgroundColor: AMBER,
                  color: NAVY,
                  fontSize: 44,
                  fontWeight: 900,
                  padding: '20px 34px',
                  borderRadius: 18,
                  textAlign: 'center',
                  lineHeight: 1.15,
                }}
              >
                NON SLS
                <br />
                &amp; NO PARABEN
              </div>
            </div>
          )}
          {bi === 4 && (
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24}}>
              <BottleCard h={880} />
              <div style={{display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'center'}}>
                <Chip text="VIRGIN COCONUT OIL" bg={SAGE} fg={NAVY} fontSize={32} />
                <div style={{display: 'flex', gap: 14}}>
                  <Chip text="KERATIN" bg={SAGE} fg={NAVY} fontSize={32} />
                  <Chip text="CREATINE" bg={SAGE} fg={NAVY} fontSize={32} />
                </div>
              </div>
            </div>
          )}
          {bi === 5 && <Portrait src="sh-blazer-hair.webp" />}
          {bi === 6 && (
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30}}>
              <BottleCard h={820} />
              <div style={{display: 'flex', gap: 16}}>
                <Chip text="1 TUANG" bg={AMBER} fg={NAVY} />
                <Chip text="2 USAP" bg={AMBER} fg={NAVY} />
                <Chip text="3 BILAS" bg={AMBER} fg={NAVY} />
              </div>
            </div>
          )}
          {bi === 7 && (
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26}}>
              <div
                style={{
                  backgroundColor: CREAM,
                  borderRadius: 28,
                  padding: '30px 44px',
                  textAlign: 'center',
                  boxShadow: '0 24px 80px rgba(0,0,0,0.35)',
                  transform: `scale(${priceP >= 1 ? pricePunch : 1})`,
                }}
              >
                <div style={{fontSize: 34, fontWeight: 800, color: NAVY}}>HARGA</div>
                <div style={{fontSize: 96, fontWeight: 900, color: NAVY, fontVariantNumeric: 'tabular-nums'}}>
                  {priceStr}
                </div>
                <div style={{fontSize: 30, fontWeight: 700, color: '#5A6478'}}>
                  500ml • DENGAN VOUCHER
                </div>
              </div>
              <div style={{display: 'flex', gap: 16}}>
                <Chip text="8RB+ TERJUAL" bg={YELLOW} fg="#000" />
                <Chip text="BEST SELLER" bg={AMBER} fg={NAVY} />
              </div>
              <BottleCard h={560} />
            </div>
          )}
          {bi === 8 && (
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26}}>
              <Portrait src="sh-blazer-holding.webp" h={1020} />
              <div
                style={{
                  backgroundColor: YELLOW,
                  color: '#000',
                  fontSize: 44,
                  fontWeight: 900,
                  padding: '20px 36px',
                  borderRadius: 18,
                  textAlign: 'center',
                }}
              >
                CEK KERANJANG KUNING
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ---- Kinetic caption ---- */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 1560,
          width: 1032,
          transform: `translate(-50%, -50%) scale(${capPop})`,
          textAlign: 'center',
          color: current.keyword ? YELLOW : 'white',
          fontSize: 76,
          fontWeight: 800,
          lineHeight: 1.2,
          textShadow: OUTLINE,
        }}
      >
        {current.text}
      </div>

      {/* ---- Progress bar ---- */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 2030,
          width: (frame / durationInFrames) * 1152,
          height: 18,
          backgroundColor: YELLOW,
        }}
      />
    </AbsoluteFill>
  );
};

export const SHAMPOO_TOTAL = TOTAL;
export const SHAMPOO_FRAMES = Math.round(TOTAL * 30);
