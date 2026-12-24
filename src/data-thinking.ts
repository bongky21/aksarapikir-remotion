export const FPS = 30;
export const VO_TOTAL_S = 127.56;
export const TOTAL_S = 129.76;
export const TOTAL_FRAMES = Math.ceil(TOTAL_S * FPS);
export type Mood = 'surprised'|'worried'|'thinking'|'proud'|'happy';
export interface Beat {start:number; dur:number; mood:Mood; counter:string; title:string; sub?:string; point:number; think:number; celeb:number; bounce:number; rain:number}
export const BEATS: Beat[] = [
 {start:0.25,dur:9.461,mood:'worried',counter:'01',title:'BENER, TAPI JELEK?',point:0.4,think:0,celeb:0,bounce:0,rain:1},
 {start:10.061,dur:9.557,mood:'surprised',counter:'02',title:'RESULTING',sub:'menilai keputusan dari hasilnya',point:1,think:0,celeb:0,bounce:0,rain:0.25},
 {start:19.968,dur:6.762,mood:'proud',counter:'03',title:'SIMPAN + KIRIM',sub:'buat keputusan penting berikutnya',point:1,think:0,celeb:0.3,bounce:0.4,rain:0.12},
 {start:27.08,dur:9.407,mood:'thinking',counter:'04',title:'KEPUTUSAN + HOKI',sub:'hasil = proses + hal di luar kendali',point:0.7,think:0.4,celeb:0,bounce:0,rain:0.15},
 {start:36.836,dur:8.925,mood:'proud',counter:'05',title:'THINKING IN BETS',point:1,think:0,celeb:0,bounce:0.3,rain:0.05},
 {start:46.112,dur:6.493,mood:'happy',counter:'06',title:'JURNAL 5 MENIT',sub:'sebelum mutusin hal penting',point:0.6,think:0,celeb:0.4,bounce:0.5,rain:0},
 {start:52.955,dur:8.185,mood:'thinking',counter:'07',title:'TULIS 4 BARIS',point:0.8,think:0.5,celeb:0,bounce:0,rain:0},
 {start:61.49,dur:6.361,mood:'thinking',counter:'08',title:'NILAI DARI CATATAN',sub:'bukan dari ingatan',point:0.5,think:0.8,celeb:0,bounce:0,rain:0},
 {start:68.202,dur:9.426,mood:'worried',counter:'09',title:'KREDIT MOTOR',sub:'proses bener, hasil kena PHK',point:0.4,think:0.3,celeb:0,bounce:0,rain:0.55},
 {start:77.978,dur:8.911,mood:'surprised',counter:'10',title:'KOIN GORENGAN',sub:'untung bukan bukti pintar',point:1,think:0,celeb:0,bounce:0.4,rain:0},
 {start:87.239,dur:8.747,mood:'proud',counter:'11',title:'DUA TIMBANGAN',sub:'proses vs hasil',point:1,think:0,celeb:0.2,bounce:0,rain:0.05},
 {start:96.336,dur:9.517,mood:'thinking',counter:'12',title:'BUKAN AJAKAN BERJUDI',sub:'bukan buat darurat / medis',point:0.3,think:0.6,celeb:0,bounce:0,rain:0},
 {start:106.203,dur:8.839,mood:'proud',counter:'13',title:'APES ATAU ASAL?',sub:'jurnal bikin jujur',point:0.8,think:0.3,celeb:0,bounce:0,rain:0.1},
 {start:115.392,dur:5.819,mood:'happy',counter:'14',title:'NILAI PROSESNYA DULU',point:0.6,think:0,celeb:0.7,bounce:0.7,rain:0.15},
 {start:121.561,dur:5.997,mood:'happy',counter:'',title:'CERITAIN',point:0.7,think:0,celeb:0.5,bounce:0.5,rain:0.8},
];
export const beatAt = (t:number):number => {let i=0; BEATS.forEach((b,k)=>{if(t>=b.start-0.18)i=k;}); return i;};
