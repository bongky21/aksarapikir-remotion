/*
 * data-maskot.ts — data MaskotSejarahKomputer.
 *
 * Naskah, caption, beat, dan TOTAL dipakai ulang 1:1 dari v3
 * (data-stickman-komputer-v3.ts) — re-export supaya tidak ada risiko
 * salah salin satu kata pun. Yang baru di sini hanya label tampilan
 * dan counter layar (penomoran HANYA di layar, VO tanpa enumerasi).
 */

export {CAPTIONS, BEATS, TOTAL} from './data-stickman-komputer-v3';
export type {Caption, SubBeat, Beat} from './data-stickman-komputer-v3';

export const DISPLAY_LABEL: Record<string, string> = {
  HOOK: 'SEJARAH KOMPUTER',
  PAYOFF: 'JAWABANNYA',
  PENUTUP: 'GILIRAN LO',
};

export const COUNTER_CHIP: Record<string, string> = {
  '1 • 1830 BABBAGE': '1/5',
  '2 • 1936 TURING': '2/5',
  '3 • 1945 ENIAC': '3/5',
  '4 • 1947 TRANSISTOR': '4/5',
  '5 • 1975 ALTAIR': '5/5',
};
