// V3 palette — style block v2 (round-4 images lane).
// Colour ROLES, never colours without roles:
//   navy #1F2A44 = background field (60%)
//   warm cream = carrier ground shapes (30%)
//   warm amber #E8A82C = accent (10% — ONLY the single most meaningful element
//     + the character's accent part; never a background or a large fill)
//   soft sage #8FAE8B = secondary (character clothing, supporting shapes)
// New file for v3 — v2 palette.ts is untouched.
export const V3 = {
  navy: '#1F2A44',
  navyDeep: '#1A2438',
  navyLight: '#2E4066', // radial-base centre, ~15-20% lighter than the edges
  navyMid: '#24344F',
  cream: '#F2E9D8',
  creamDark: '#E3DACC',
  amber: '#E8A82C',
  yellow: '#FFFF00', // kinetic-caption keyword (kept from v2)
  sage: '#8FAE8B',
  bone: '#E9E7DF',
  ink: '#111213',
  skin: '#E9E7DF',
  steel: '#5A6068',
  steelLight: '#9AA2AB',
  wood: '#4A3A2C',
  woodDark: '#33281F',
  glass: '#DCE8E4',
  screen: '#0B1B24',
  cyan: '#35CBFA',
} as const;
