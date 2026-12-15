# Evaluasi konten — Rupiah + Die With Zero (7 Des 2026)
# R8.1: evaluasi wajib per konten (naskah, gambar, copywriting, materi)
# Video: ~/workspace/fb-pro-rupiah/video-rupiah-final.mp4 (153,20 dtk)
#        ~/workspace/fb-pro-die-with-zero/video-die-with-zero-final.mp4 (163,20 dtk)
# Keduanya SHIP WITH NOTES — 0 release blocker. V1: 1 Fix (tombol prop
# "CEK DULU" terpotong) ditutup + terverifikasi. V2: 0 Fix video, 2 Fix
# cover (bocor caption + headline kegedean) ditutup + terverifikasi.
# Menunggu listening test Reisy + pilihan cover (pola yang berlaku).
# CATATAN DURASI: estimasi paket @124 wpm (V1 2:59, V2 3:24) meleset
# ~25% — VO beneran 146/157 wpm. Durasi FINAL yang benar: V1 2:33,
# V2 2:43 (V2 tetap terpanjang di seri).

## V1 — Rupiah ("Lo Lihat Rupiah Rp18.800? Itu Bukan Kurs Beneran")

### Naskah
- 369 kata, VO 151,70 dtk → ~146 wpm. Nada menenangkan vs VO yang
  cepat tapi masih di bawah Papua (~156 wpm) — listening test harus
  menilai apakah tempo ini terasa terburu-buru untuk topik "jangan
  panik", atau justru pas karena kalimatnya pendek-pendek.
- Kira 46 + Sinta 47 LOLOS; enumerasi hanya di counter layar
  ("1/3"-"3/3"), TIDAK di VO. Beat "tiga langkah" TANPA counter
  (panel "3 LANGKAH SEBELUM PANIK") — keputusan yang benar, karena
  tiga langkah itu isi beat, bukan nomor beat.
- Hook bekerja: "Lo" kata pertama, angka syok + koreksi otoritas
  ("kata BI") di baris 1, janji ditebus ±45 dtk pertama (klarifikasi
  BI mulai ±0:24, kronologi 23.30 → 00.30 selesai ±0:45 — terverifikasi
  di words-f33.json: "Kata BI, rupiah masih di Rp18.400-an" di ~24 dtk,
  "malah menguat tipis." di 42,0 dtk).
- Hookscore 41/100 WEAK (Sinta, bukan pemblokir): tool berbasis pola
  Bahasa Inggris — "lo" tidak dihitung sebagai sapaan (Address 26).
  Audit 4 pembunuh + tes stakes 1 kalimat lolos. Angka dilaporkan
  apa adanya; jangan jadikan hookscore gate untuk hook Indonesia
  sebelum tool-nya dikalibrasi.

### Gambar
- 7 beat; buku AKSARAPIKIR terbuka sejak hook (bukan buku yang dibahas
  — video topikal, jadi buku brand adalah pilihan yang tepat).
- Prop baru: HP dicoret (HOOK: "Rp18.800" + garis merah besar) +
  tangga 3 hari (BEAT 1: SEL 18.390 / RAB 18.412 / KAM 18.400-an).
  Keduanya tampil dan terbaca di stills (f60, f1700).
- FIX (ditemukan di QA still f60, ditutup): tombol "CEK DULU" di prop
  HP dicoret terpotong jadi "CEK DUL" — font 22 terlalu besar untuk
  tombol 102px ("CEK DULU" ~104px). Perbaikan: font 22→19. Re-render
  + re-mix, terverifikasi di still baru f60 ("CEK DULU" utuh).
  Render pertama dibackup `video-rupiah-render-v1.mp4`.
- Catatan jujur tangga 3 hari: tinggi batang adalah metafora
  ("tangga yang tiap hari turun satu anak tangga" — rupiah MELEMAH),
  BUKAN proporsional terhadap angkanya (18.390 < 18.412 > 18.400-an,
  tapi batangnya turun terus). VO-nya sendiri yang memakai metafora
  tangga turun, jadi visualnya konsisten dengan VO — tapi jangan
  pernah sebut batang itu "grafik kurs" di konten lain; itu ilustrasi,
  bukan chart data.
- HP melayang jauh dari tangan Tunas (pojok kanan bawah, di pita
  lantai yang kosong) — utang lama seri, sama seperti Papua. Brief
  cover V1 minta "memegang HP" — yang ada di frame hanya HP + Tunas
  terpisah. Aturan dari evaluasi Papua berlaku: kalau brief butuh
  "memegang", prop harus di dekat tangan maskot, atau ubah briefnya.
- Daun Tunas bersih di semua 7 still (R8.3 lolos). Punch di awal
  BEAT 2 (f2129, ~47%) — frame puncaknya (f2130) adalah frame
  transisi (enter fade 18f) sehingga tampak washed-out; itu efek
  transisi yang didesain, BUKAN cacat. Panel "LAYAR BISA SALAH"
  + caption "lo bisa salah," (kuning, slam f2621) terverifikasi.
- End card "RUPIAH • CEK DULU SEBELUM PANIK" membungkus jadi 2
  baris di font 44 — tetap rapi dan terpusat, diterima (sama seperti
  Papua).
- Pita lantai bawah ~30% masih kosong; prop HP + tangga mengisi
  sebagian di HOOK dan BEAT 1 saja.

### Copywriting
- Judul 48 karakter, DNA 43-50 ✓, "lo" kata pertama. title.py:
  98/100 paired dengan KEDUA cover (dijalankan ulang Tunas, Kira,
  Sinta — skor sama). Mobile cut "Lo Lihat Rupiah Rp18.800? Itu
  Bukan Kurs..." — subjek + angka selamat.
- Cover V1 "LAYAR BISA SALAH" TANPA sub (sesuai brief Sinta:
  maksimal 3 kata, tanpa sub-teks kecil) + stiker "Rp18.400-an —
  kata BI" di atas ilustrasi. V2 "CEK DULU SEBELUM PANIK" + sub
  "Kurs resmi BI (JISDOR), bukan screenshot." Headline 0 kata
  bersama judul ✓. Uji 120px lolos keduanya.
- Caption FB 492 karakter (450-550 ✓), "screenshot" + "Rp18.800"
  di baris 1. Kalimat "Rupiah memang lagi di rekor terlemahnya"
  WAJIB dicek ulang Senin pagi (lihat Materi) — caption + lapis 1
  YT ikut berubah kalau fakta bergerak.
- Chapters 7, semua ≥10 dtk (42/29/19/23/17/13/11), terakhir
  berakhir tepat di 2:33. Teaser 5/5 di 20-55 dtk — TAPI 3 dari 5
  awalnya <20 dtk pada timing asli (anomali 18,5 dtk, tiga langkah
  15,9 dtk, kronologi 14,2 dtk) dan harus diperpanjang ke kalimat
  berikutnya yang masih satu alur (22 dtk semua). Ini pola baru:
  beat <20 dtk tidak bisa jadi teaser sendiri.

### Materi
- Ledger R1-R7 dipatuhi: bantahan BI + kutipan Erwin Gunawan Hutapea
  (R1); anomali Google 23.30 → 00.30 WIB, balik Rp18.413 (R2);
  rekor + penutupan Refinitiv Rp18.405 ditulis aman "sekitar
  Rp18.400-an" (R3); penutupan Jumat Rp18.420, menguat 13 poin (R4);
  rekor 3 hari Rp18.390 / Rp18.412 (R5); stabilisasi BI: intervensi
  + pembelian SBN (R6); pemicu menurut CNBC Indonesia, dengan
  atribusi (R7). R8-R12 TIDAK dipakai. Bukan saran investasi — tanpa
  ajakan beli/jual, tanpa prediksi kurs, tanpa "krisis"/"kolaps".
- WATCH ITEM (bukan blocker, tugas Senin pagi): angka Jumat Rp18.420
  sudah basi saat video tayang. Bima wajib cek kurs pembukaan +
  JISDOR Senin 7 Des pagi; kalau rupiah menguat di bawah rekor,
  kalimat "Rupiah memang lagi di rekor terlemahnya" (caption FB +
  lapis 1 YT) WAJIB diubah; cek klarifikasi/intervensi BI lanjutan
  + angka Rp18.800 baru; rapat The Fed 8-9 Des BELUM terjadi — jangan
  tambah hasilnya. Eskalasi besar = Video 1 DITAHAN.
- Panel tangga 3 hari (SEL/RAB/KAM + nilai) dicek lawan ledger R5/R3
  ✓ (R8.10). Panel "3 HARI BERUNTUN" (sub BEAT 1) adalah klaim R5 ✓.

### Audio
- Bed "Classical 4" (Jonny S., Mixkit 711), jangkar ~89,1-92,3 BPM,
  189,3 dtk — lebih panjang dari video (153 dtk), TANPA loop.
  Belum pernah dipakai ✓. BPM diukur sendiri (Mixkit tidak
  mencantumkan BPM); kontrol Secret Garden 99,4 + Classical vibes 2
  92,3 cocok dengan log 3 Des — alat terkalibrasi.
- F0 median 222,9 Hz (perempuan ✓). Loudnorm −14,11 LUFS /
  TP −1,09 dBTP / LRA 1,80 (tanpa kompensasi). SFX: 4 whoosh + 3 pop
  + 1 chime.
- Listening test (untuk Reisy): "Refinitiv", "JISDOR", "SBN" +
  tempo ~146 wpm. Catatan: "NDF" ada di daftar listening test paket
  revisi, tapi kata itu TIDAK ada di naskah VO — jangan dicari.

## V2 — Die With Zero (Bill Perkins)

### Naskah
- 422 kata, VO 161,69 dtk → ~157 wpm. TERCEPAT di seri ini (Papua
  ~156 wpm) — dan topiknya reflektif, bukan duka. Video terpanjang
  di seri (163,2 dtk; Black Box sebelumnya 138,5 dtk). Listening
  test harus menilai apakah tempo ini terasa terburu-buru untuk
  materi yang butuh jeda mikir — ini pertanyaan listening test
  PALING PENTING untuk video ini, bukan pengucapan.
- Kira 46 + Sinta 47 LOLOS; enumerasi hanya di counter layar
  ("1/3"-"3/3" di tiga ide); "Ada tiga ide..." dipertahankan sebagai
  hitungan preview (bukan ordinal).
- Beat D14 (BEAT 6) pakai kata-kata Bima VERBATIM + kalimat penjaga
  (atribusi "menurut Perkins", kata "sebaiknya", nuansa tanggal +
  geser menurut kesehatan) — terverifikasi di naskah sebelum render.
  Panel sub "SARAN PERKINS, BUKAN FAKTA" memperkuat penjaga di layar.
  Penyeimbang anti-boros utuh (PAYOFF + dana darurat mengikuti
  langsung di paragraf berikutnya).
- Hookscore 39/100 WEAK (Sinta, bukan pemblokir — alasan sama
  seperti V1: tool Inggris, "lo" tidak dihitung).

### Gambar
- 9 beat; buku = buku yang dibahas (DIE WITH ZERO, 2020, BILL
  PERKINS) tampil sebagai prop buku terbuka sejak HOOK — parameterisasi
  buku (bookTitle/bookYear/bookAuthor per beat) bekerja; terverifikasi
  di still f60.
- Prop baru: 3 ember (BEAT 4: 30-an penuh foto/tiket, 40-an setengah,
  60-an kosong + label) + jam pasir (BEAT 6). Keduanya tampil dan
  terbaca di stills (f1800, f2900).
- 0 fix video. 2 fix COVER (lihat Copywriting).
- Caption "Menurut Perkins, kekayaan" membungkus jadi 2 baris di
  pita caption (f2900) — terbaca, bukan cacat menurut aturan (R8.5
  mengatur panel, bukan caption) — TAPI caption 2 baris inilah yang
  menyebabkan bocor ke crop cover (lihat bawah). Pelajaran: unit
  caption 3 kata yang lebar ("Menurut Perkins, kekayaan", 24 karakter)
  bisa membungkus; kalau unitnya jadi sumber frame cover, pilih unit
  1 baris.
- Daun Tunas bersih di semua 7 still (R8.3 lolos). Punch di awal
  BEAT 5 (f2425, 50,0% — "tiga musim hidup") — frame puncaknya
  adalah frame transisi (sama seperti V1, bukan cacat). Keyword slam
  "banyak." (f1103), "kedaluwarsanya." (f2381), "basi." (f4459)
  mengubah caption jadi kuning ✓. End card "DIE WITH ZERO •
  NABUNG BUAT HIDUP" membungkus 2 baris — rapi, diterima.
- Pita lantai bawah ~30% masih kosong; ember + jam pasir mengisi
  sebagian di BEAT 4 dan BEAT 6.

### Copywriting
- Judul 46 karakter, DNA ✓, "lo" kata pertama. title.py: 84/100
  paired dengan KEDUA cover.
- Cover V1 "JAM HIDUP BERHARGA" (utama, rekomendasi Sinta) + sub
  "Die With Zero — Bill Perkins (2020)." V2 "EMBER WAKTU" + sub
  "30-an penuh, 60-an kosong." Headline 0 kata bersama judul ✓;
  TIDAK ada kata "nabung"/"nggak" di cover mana pun ✓. Uji 120px
  lolos keduanya.
- FIX COVER 1 (ditemukan di QA cover, ditutup): frame sumber V1
  f2900 caption-nya "Menurut Perkins, kekayaan" (2 baris) — baris
  pertamanya bocor ke crop standar (y1250 < 1270) sebagai fragmen
  "Menurut Perkins," di tepi bawah ilustrasi. Perbaikan: ganti frame
  sumber ke f2990 (caption "45 sampai 60," 1 baris, tengah ~1330,
  di bawah crop). Rebuild + verifikasi visual — ilustrasi bersih.
  ATURAN BARU (lihat pola lintas video no. 3).
- FIX COVER 2 (ditemukan di QA cover, ditutup): headline "EMBER
  WAKTU" di font 210 mendorong sub "30-an penuh, 60-an kosong."
  sampai menempel garis divider (y614), dan ember vektor 150px
  terlalu kecil + labelnya nyaris tak terbaca. Perbaikan: cap font
  headline cover 210→160; slot ember 150px→210px (x900) dengan
  label 18px. Rebuild + verifikasi visual — sub punya ruang, ember
  + label terbaca.
- Caption FB 470 karakter (450-550 ✓), "Die With Zero" di baris 1,
  penyeimbang anti-boros di caption ("bukan ajakan boros: dana
  darurat tetap jalan").
- Chapters 8 (bukan 9 seperti paket): beat "Tujuannya" (seg03) hanya
  8,5 dtk di VO asli — di bawah minimum chapter 10 dtk — jadi
  digabung ke chapter sebelumnya ("Uang itu life energy — dan
  tujuannya", 0:17-0:41, 24 dtk). Hasil akhir semua ≥10 dtk
  (17/24/17/23/14/20/26/22), terakhir berakhir tepat di 2:43. Label
  Penutup mengikuti catatan Kira no. 1: "Penutup: nabung tanpa hidup
  itu basi" (bukan "Penutup" saja). Teaser 5/5 di 20-55 dtk — TAPI
  2 dari 5 awalnya <20 dtk (T2 17 dtk, T4 19,7 dtk) dan harus
  diperpanjang ke kalimat berikutnya (24 dtk dan 22 dtk).

### Materi
- Ledger D1-D7, D11, D13, D14 dipatuhi: buku 2020, WSJ bestseller;
  "life energy" sebagai framing buku; memory dividend; time
  bucketing; tiga musim hidup sebagai parafrase setia "The 3 Life
  Buckets" (tanpa angka umur ember); Perkins manajer hedge fund +
  kritik kekayaan sebagai penyeimbang wajib; "mati dengan nol"
  adalah arah, bukan target harfiah. TIDAK dipakai: D8 (Raditya
  Dika — nama tidak disebut), D9 (halaman/harga/kekayaan Perkins),
  D10 (edisi Indonesia — jangan klaim ada/tidak ada), D12 (kutipan
  kesehatan — hanya parafrase). Tanpa angka persen proporsi
  pengalaman (hanya "sebagian kecil"). "40 tahun" di hook adalah
  ilustrasi retoris, BUKAN angka dari buku — jangan ditulis sebagai
  data buku di mana pun.
- Tidak ada fakta harian yang berubah (buku 2020) — tidak perlu cek
  ulang Senin pagi.

### Audio
- Bed "Miss You" (Eugenio Mininni, Mixkit 592), jangkar 89,1 BPM
  stabil di 3 window (0,761/0,788/0,786), 237,9 dtk — jauh lebih
  panjang dari video (163 dtk), TANPA loop. Belum pernah dipakai ✓.
- F0 median 217,3 Hz (perempuan ✓). Loudnorm −14,16 LUFS /
  TP −1,18 dBTP / LRA 2,00 (tanpa kompensasi). SFX: 6 whoosh + 3 pop
  + 1 chime.
- Listening test (untuk Reisy): "Perkins", "memory dividend", "time
  bucketing" + TEMPO ~157 wpm (tercepat di seri — nilai apakah
  terasa terburu-buru di materi reflektif).

## Pola lintas video (untuk video berikutnya)
1. **Estimasi durasi: pakai 150 wpm, bukan 124.** f33 speed 115
   jalan 146-157 wpm di kedua video ini (V1 146, V2 157). Estimasi
   paket @124 wpm meleset ~25% (V1 2:59 → 2:33; V2 3:24 → 2:43).
   Aturan "pakai 150 wpm" dari evaluasi Papua/Scout TERVALIDASI
   lagi. Chapters + teaser WAJIB dikunci ulang dari words-f33.json
   (sudah dilakukan di kedua packaging).
2. **Beat pendek tidak bisa jadi chapter/teaser sendiri.** Beat
   <10 dtk (V2 "Tujuannya" 8,5 dtk) harus digabung ke chapter
   sebelumnya; teaser <20 dtk (V1 tiga beat, V2 dua beat) harus
   diperpanjang ke kalimat berikutnya yang masih satu alur. Tambahkan
   gate pra-packaging: flag semua beat <10 dtk dan <20 dtk sebelum
   menulis chapters/teaser.
3. **Cover vs pita caption — ATURAN BARU.** Crop standar y470-1270
   aman HANYA kalau caption di frame sumber 1 baris (tengah ~1330,
   rentang ~1287-1373, di bawah crop). Caption 2 baris ("Menurut
   Perkins, kekayaan") baris pertamanya naik ke ~y1250 dan BOCOR ke
   crop sebagai fragmen kalimat. Aturan: sebelum ekstrak frame cover,
   cek unit caption di frame itu — pakai frame dengan unit caption
   1 baris (pendek, <20 karakter). Aturan lama (jangan lebarkan crop)
   tetap berlaku.
4. **Teks di prop tombol WAJIB diukur sebelum render.** "CEK DULU"
   font 22 (~104px) tidak muat di tombol 102px — terpotong jadi
   "CEK DUL". Gate pra-render: ukur lebar teks tombol prop (PIL,
   font aktual) — tolak kalau lebar > lebar tombol - 8px.
5. **Cap font headline cover di 160px.** fit_font dari 210px membuat
   headline pendek ("EMBER WAKTU") membalon dan mendorong sub sampai
   menempel divider. Cap 160px memberi sub ruang bernapas; headline
   panjang tetap mengecil sendiri lewat fit_font.
6. **Tag log mix SUDAH diperbaiki.** Kedua skrip mix baru mencetak
   tag video yang benar ([fb-pro-rupiah], [fb-pro-die-with-zero]) —
   item kosmetik no. 9 dari evaluasi Papua/Scout DITUTUP.
7. **Restart runtime bisa membunuh render tanpa jejak.** Re-render
   Rupiah pertama terpotong restart runtime (sesi tanpa hasil akhir
   terkonfirmasi; file render di disk masih v1). Pemulihan: backup
   v1, render ulang dari awal (selesai 4596/4596). Pelajaran: setelah
   interupsi apa pun, verifikasi mtime + ukuran file output sebelum
   menganggap render selesai; jangan pernah percaya sesi tanpa hasil
   akhir terkonfirmasi.
8. **Rotasi bed bekerja.** Dua bed baru (Classical 4, Miss You),
   dua-duanya 88-96 BPM, dua-duanya lebih panjang dari videonya
   (tanpa loop). "Secret Garden" tetap tidak dipakai.
9. **NW alignment andal.** V1 95,0% exact (342/360), V2 96,6%
   (398/412) — miss hanya salah-dengar whisper yang ditangani
   alias/merge + em-dash by design. Tidak ada kata konten hilang.
10. **Pita lantai bawah masih kosong ~30%.** Prop (HP/tangga/ember/
    jam pasir) kini mengisi sebagian di 4 dari 16 beat — lebih baik
    dari Papua/Scout, tapi ruang kosong terbesar di frame tetap di
    sana.

## Yang TIDAK boleh rusak (kekuatan yang terverifikasi)
- Caption sync via Needleman-Wunsch: 95,0%/96,6% exact match.
- Loudnorm identik di kedua video (−14,11 / −14,16 LUFS, TP ≤ −1).
- Slam 4 frame sebelum kata, 3x per video; pop panel di slam.
- Disiplin fact ledger: V1 angka layar R1-R7 terverifikasi; V2 D14
  verbatim + kalimat penjaga + panel sub penjaga.
- Cover + judul 0 kata bersama (title.py 98/98/84/84).
- Bed 88-96 BPM, rotasi, tanpa loop.
- Camera punch SATU kali per video di ~50% (V1 f2129 ~47%, V2 f2425
  50,0%).

## Perbaikan untuk video berikutnya
- [ ] Estimasi durasi pakai 150 wpm (bukan 124 wpm paket kantor).
- [ ] Gate pra-packaging: flag beat <10 dtk (chapter) dan <20 dtk
      (teaser) sebelum menulis chapters/teaser.
- [ ] Gate pra-render: ukur lebar teks tombol prop (PIL) — tolak
      kalau lebar > lebar tombol - 8px.
- [ ] Gate pra-cover: cek unit caption di frame sumber — pakai frame
      dengan caption 1 baris (<20 karakter); cap font headline cover
      160px.
- [ ] Listening test: tempo V2 (~157 wpm, tercepat di seri) + "Perkins"
      / "memory dividend" / "time bucketing"; tempo V1 + "Refinitiv" /
      "JISDOR" / "SBN".
- [ ] Senin pagi 7 Des: Bima cek kurs/JISDOR sebelum posting V1
      (kalimat "rekor terlemahnya" di caption + lapis 1 YT ikut berubah
      kalau fakta bergerak).
- [ ] Prop dekat tangan kalau brief cover bilang "memegang" (utang lama).
