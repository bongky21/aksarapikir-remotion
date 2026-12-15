# Evaluasi R8.1 — Tes 2 video wiring 0xsoul (2026-12-07)
# V1 The Undercover Economist + V2 CPNS 2026 — render koordinator, 7 Des 2026
# Aturan R8.1: evaluasi 4 dimensi per video + pola lintas video + vonis JUJUR
# apakah mekanik 0xsoul bikin video lebih baik (apa yang berubah, apa yang tidak).

## Ringkas hasil
- V1 Kopi Harford: 117,7 dtk, loudnorm −14,16 LUFS / TP −1,22 dBTP, freezedetect NOL flag, silencedetect NOL, sync xcorr lag 4,9 ms konstan.
- V2 CPNS 2026: 93,97 dtk, loudnorm −14,24 LUFS / TP −1,21 dBTP, freezedetect 1 flag (diselidiki: BUKAN freeze), silencedetect NOL, sync xcorr lag 4,9 ms konstan.
- Keduanya LOLOS QA + packaging. Menunggu Reisy: listening test + pilih cover.

---

## VIDEO 1 — The Undercover Economist ("Lo Bayar Kopi Mahal, yang Lo Beli Bukan Kopinya")

### 1. Naskah (skor: baik)
- Hook "Lo bayar kopi mahal tiap pagi. Tapi yang lo beli itu bukan kopinya." — twist-first, audit 4 pembunuh lolos (paket). Hookscore alat 50 WEAK tapi keputusan paket: JANGAN ganti demi skor alat (pola twist-first yang sah).
- Arah kausal Harford BENAR setelah W1-01: "kemauan bayar → sewa" (dua kalimat baru S6/S7, +21 kata). Tanpa W1-01 penonton bisa pulang dengan arah salah. Ini perbaikan naskah terpenting di video ini.
- "Sekali lo paham ini..." dipakai juga di V2 — diterima sebagai suara seri, JANGAN dipakai di video ketiga berturut-turut.
- Kelemahan: S4 shot terpanjang (14,8 dtk, 6 label) — padat tapi lolos freezedetect; S5 "gue hitung" mengandalkan arm pump (bukan hitung jari beneran — rig limit, lihat bawah).

### 2. Gambar (skor: baik, 1 cacat ketangkap + diperbaiki)
- **Cacat ketangkap di prove-the-look:** judul buku "THE UNDERCOVER" meluber keluar halaman kiri di font 30px (still k-s1, k-s4, k-s11) — bertabrakan dengan tahun "2005". Diperbaiki: judul 3 baris + font 24px, terverifikasi still k-s1c. Ini cacat BARU yang dibawa judul panjang — bukan cacat lama.
- Denah flat S3 (bukan isometric 2.5D penuh) — keputusan sadar: gaya flat terkunci, isometric penuh = gaya lain. Terbaca jelas (STASIUN vs GANG + 2 gelas identik).
- Breakdown 6 label S4: rapi, label 02 (SEWA LOKASI) paling menonjol (amber), semua di dalam frame, tidak menumpuk caption.
- Daun Tunas TIDAK menyentuh panel di semua still (R8.3) — cacat yang muncul di 3 video lama, TIDAK muncul di sini.
- Panel 1 baris semua (S10 fontSize 36).
- Cover V1 (frame 30) + V2 (frame 900): headline kebaca di 120px; V2 = varian frame (paket hanya memberi 1 headline). Catatan: cover dari frame Tunas, bukan Blazer B close-up seperti brief paket (pipeline seri; Blazer B = tugas image-gen terpisah).

### 3. Copywriting (skor: baik)
- Judul 47 kar, "Lo" kata ke-1, 0 kata sama dengan cover. Caption FB 490 kar (target 450–550), pertanyaan penutup mengundang komentar. Chapters YT dikunci ulang dari words-f33.json (paket masih pakai estimasi lama: S6 0:49 → benar 0:50, dst).
- Teaser cross-post: baris pertama baru, teks layar 2 dtk pertama beda dari lisan ("STRUKNYA NGGAK STANDAR").

### 4. Materi / fakta (skor: baik)
- Ledger V1-L1–L15 terverifikasi; harga US$2,55 (2005) TIDAK dikonversi ke rupiah; "biasanya" (bukan "selalu") untuk bandara/bioskop/stasiun; tidak ada klaim edisi Indonesia (V1-L12 BELUM).
- "Maria" si barista tidak digambar (tanpa referensi wajah) ✓.

### Rubrik juri 7 dimensi — skor ULANG dari render (draf pra-render Kira: 7,7,6,7,5,6,6 = 6,3)
- style_fidelity 7 | concept_wow 7 | motion_craft 7 | design_typography 7 | finish_texture 5 | sound_sync 7 | technical 6 → **rata-rata 6,6** (naik dari 6,3).
- motion_craft naik 6→7: rossark kelihatan (flow, weight shift, glance, dip). technical 6: perbaikan judul buku butuh satu putaran still ulang; frame dip paket stale (f1465→f1514).
- Look-match (dari stills): Colour 7, Lighting NO DATA, Ink 7, Textures 5, Characters NO DATA (no character bible), Depth 6, Composition 7.
- Alive checklist 9 item (dari render): (1) tidak ada yang beku LOLOS (freezedetect 0 flag); (2) tidak ada momen semua berhenti LOLOS; (3) follow-through LOLOS; (4) kiri-kanan tidak cermin LOLOS; (5) berat pindah 2× LOLOS (S3 kanan, S6 kiri); (6) kepala berputar + blink LOLOS; (7)(8) N/A; (9) prop + mata mengikuti LOLOS (S1 struk, S9 kartu).

---

## VIDEO 2 — CPNS 2026 ("Lo Daftar CPNS Cuma Karena Gajinya, Rugi Nanti")

### 1. Naskah (skor: baik, dengan satu penyelamatan besar)
- **Gate W2-06 menyelamatkan video ini:** klaim inti "10 tahun" SALAH saat render (PermenPANRB 18/2026, diundangkan 20 Nov 2026, memangkas jadi 5 tahun). Kalau gate tidak dijalankan, video tayang dengan aturan yang sudah dicabut 17 hari sebelumnya. Naskah + ledger + caption + deskripsi + teaser dikoreksi SEBELUM render (4× "sepuluh" → "lima"; detail di koreksi-gate-W2-06.md).
- Sisa naskah: hook "tinggal dua minggu lagi" akurat (7 Des → 21 Des = 14 hari); "154.052 formasi" dieja penuh di VO + counter grafis terpisah (caption tidak ganti digit di tengah ejaan) ✓.
- Kelemahan (dicatat paket, dipertahankan): stakes hook LEMAH bila berdiri sendiri (kata "lima tahun"/"rugi" tidak ada di hook; ditopang judul + beat 4). Mekanik yang diuji adalah motion, bukan hook — diterima.
- Analogi "pilih pasangan" = kalimat gaya penutup, BUKAN mekanisme ✓ (tidak ada teks layar yang menguatkannya).

### 2. Gambar (skor: cukup-baik, 2 temuan)
- **Temuan 1 — freezedetect 1 flag (15,67–16,20 dtk, S2, 0,53 dtk):** diselidiki dengan perbandingan piksel — BUKAN freeze beneran (13.660–25.552 px berubah per 0,3 dtk di dalam span itu). Akar: semua motion skrip S2 selesai di lokal 221 (counter berhenti di 154.052), scene jalan sampai lokal 368 hanya dengan flow layer + drift kamera. Ini titik paling sepi di V2. Bukan gagal gate, tapi catatan perbaikan: scene berikut butuh satu motion kontinu kecil sampai ujung scene.
- **Temuan 2 — cover V1 frame 30:** caption 2 baris ("Pendaftaran CPNS tinggal") meluber ke batas bawah crop ilustrasi T3 (terpotong di tengah huruf). Diperbaiki: frame sumber diganti 30 → 60 (caption 1 baris "dua minggu lagi."), terverifikasi bersih.
- Counter 154.052 bekerja: tabular-nums, ease-out, mulai di kata "Seratus" (lokal 142), berhenti di frame 379 — terverifikasi dari words-f33.json.
- "5 TAHUN" (W2-04): mendarat tepat di frame kata "lima" pertama S8 (lokal 84, global 1606); scale lapis 05 hanya setelah "terikat" selesai ✓.
- Timeline 5 tahun draw-on + kalender lingkaran 21 + kartu bertukar + HP scroll — semua prop terbaca di stills; daun tidak sentuh panel; panel 1 baris.
- Cover V1 (frame 60) + V2 (frame 2400): headline kebaca di 120px. Sama seperti V1: cover dari frame Tunas, bukan Blazer B.

### 3. Copywriting (skor: baik)
- Judul 46 kar, "Lo" kata ke-1, 0 kata sama dengan cover. Caption FB 468 kar (SUDAH "lima tahun"). Chapters YT dikunci ulang dari words-f33.json (paket: "0:53 Ikatan 10 tahun" → benar "0:51 Ikatan 5 tahun").
- Peringatan posting: hook + end frame kedaluwarsa kalau posting molor lewat 21 Des 2026 — cek ulang SSCASN di hari posting.

### 4. Materi / fakta (skor: baik)
- 7 klaim tanggal terkonfirmasi 7 Des 2026 (pendaftaran, SKD, SKB, hasil akhir, NIP target, 154.052/24 instansi, 1+1, gratis). V2-L6/L7 ditulis ulang (5 tahun = aturan UMUM, PermenPANRB 18/2026 Pasal 55 ayat 2+4, Pasal 66); V2-L15 baru (5 tahun bukan mutasi otomatis, butuh PPK). Tidak ada angka gaji spesifik / nama instansi / tanggal 15 Des di mana pun ✓.

### Rubrik juri 7 dimensi — skor ULANG dari render (draf pra-render Kira: 7,7,6,7,5,6,5 = 6,1)
- style_fidelity 7 | concept_wow 7 | motion_craft 6 | design_typography 7 | finish_texture 5 | sound_sync 7 | technical 5 → **rata-rata 6,3** (naik dari 6,1).
- motion_craft tetap 6: alive terukur di S7/S12, tapi ekor S2 sepi (flag freezedetect). technical 5: perbaikan frame cover + ekor S2.
- Look-match (dari stills): Colour 7, Lighting NO DATA, Ink 7, Textures 5, Characters NO DATA, Depth 6, Composition 7.
- Alive checklist 9 item (dari render): (1) tidak ada yang beku SEBAGIAN (1 flag, diselidiki bukan freeze); (2) tidak ada momen semua berhenti SEBAGIAN (ekor S2 paling sepi); (3) follow-through LOLOS; (4) kiri-kanan tidak cermin LOLOS; (5) berat pindah 2× LOLOS (S4 kanan, S8 kiri); (6) kepala berputar + blink LOLOS; (7)(8) N/A; (9) prop + mata mengikuti LOLOS (S4/S5 kartu, S9 kartu naik, S12 lingkaran).

---

## Pola lintas video
1. **Estimasi waktu paket SELALU stale setelah koreksi naskah.** Dip S6 V1: paket f1465 → nyata f1514 (W1-01 +21 kata). Dip S6 V2: paket f1093 → nyata f1102. Chapters paket juga geser. Aturan: render SELALU kunci ulang dari words-f33.json / computed.json, jangan dari angka paket.
2. **"Sekali lo paham ini..." di kedua video** — suara seri, diterima; JANGAN dipakai di video ketiga berturut-turut.
3. **Cover T3 + caption 2 baris = jebakan.** Crop ilustrasi (y470–1270) memotong caption 2 baris yang puncaknya mencapai ~y1240. Cek frame sumber cover: pilih frame dengan caption 1 baris, atau geser crop.
4. **Judul buku panjang = jebakan baru.** "THE UNDERCOVER" (13 kar) meluber di font 30px. Judul buku >10 kar per baris → pecah 3 baris + font 24px.
5. **Bed adalah titik lemah proses, bukan video.** Riset bed subagent tidak sampai dalam bentuk yang bisa dipakai (halaman trek Mixkit tidak bisa dibuka — hasil pencarian hanya kategori). Bed akhirnya dicari koordinator render dari URL Mixkit yang terdokumentasi di hasil pencarian (pola assets.mixkit.co/music/{id}/{id}.mp3 + ID dari dokumen GitHub/skill) lalu diukur sendiri (12 kandidat). V1 80,7 BPM (di bawah band 88–96 — deviasi jujur), V2 92,3 BPM (dalam band). Judul kedua bed TIDAK terverifikasi (file tanpa tag metadata) — dicatat sebagai "Mixkit aset 678/871" di CREDITS.
6. **SFX Edo yang spesifik (dering kasir, detak jam, ketukan jari, tempel stiker) tidak punya file literal di workspace.** Yang dipakai: ding/pop/impact/whoosh/chime dari library CC0 5 file. Ini substitusi, bukan suara yang dideskripsikan Edo — dicatat di packaging + CREDITS, bukan disembunyikan.

---

## VONIS JUJUR: apakah mekanik 0xsoul bikin video lebih baik?

**YA — dengan bukti, bukan klaim. Yang berubah dibanding video lama (Rupiah / Die With Zero / Papua v2 / Scout v2):**

1. **Tunas tidak lagi membeku setelah pose settle — ini perubahan terbesar.** Di video lama, pose present/read di k=1 kehilangan noise idle (bob=0, blink=0): mata beku + badan statis sampai shot berikutnya. Di dua video ini flow layer jalan terus di SEMUA shot. Bukti terukur: V2 S7 (moving hold, pose idle) 3,00% piksel berubah dalam 15 frame (37.872 px zona maskot); S12 4,42% (74.579 px). V1: NOL flag freezedetect di 117,7 dtk penuh — termasuk S4, shot terpanjang (14,8 dtk) yang di paket ditandai "prioritas freezedetect". Di video lama, shot sepanjang itu adalah kandidat beku.
2. **Blink hidup.** Blink kontinu (blinkAt override) + blink paksa 4 frame di tiap putar kepala. Di stills, mata Tunas bervariasi antar frame (bukan tatapan beku yang sama di semua still).
3. **Weight shift kelihatan.** V1 S3 berat ke kanan → S6 berat ke kiri; V2 S4 kanan → S8 kiri. Video lama: berat tidak pernah pindah (pose statis).
4. **Mata mengikuti prop.** V1 S1 melirik struk saat muncul (still frame 30: pupil mengarah ke struk kanan), S9 mengikuti kartu; V2 S4/S5 mengikuti kartu yang dicopot, S12 mengikuti lingkaran draw-on. Video lama: mata menatap kamera terus.
5. **Dip-to-black 1× (baru di seri).** V1 f1514, V2 f1102, bed duck −12 dB di tengah dip. Di still V1 f1520, dip terbaca sebagai jeda yang disengaja, bukan glitch. Video lama tidak punya momen ini.
6. **Daun tidak nempel panel (R8.3).** Cacat yang muncul di 3 video lama (daun nempel panel) TIDAK muncul di satu pun still kedua video ini — trailing daun lewat headTilt tertunda 110 ms bekerja.
7. **Satu motion per shot ditegakkan.** Tiap shot punya tepat 1 motion utama + flow layer; tidak ada shot yang diam total kecuali ekor S2 V2 (temuan di atas).

**Yang TIDAK berubah / TIDAK bisa diterapkan (jujur):**
- **Tekstur & finish tetap flat (rubrik finish_texture 5 di kedua video).** Gaya flat editorial tidak berubah — 0xsoul tidak menambah tekstur, lighting, atau depth. Look-match Textures 5, Lighting NO DATA, Characters NO DATA (character bible tetap kosong).
- **Fable 5.2 tidak dipakai** (bukan video generator; butuh Claude + API berbayar) — hanya pelajarannya (struktur 20 bagian + freezedetect buat QA).
- **Karakter 3D prosedural / exploded view, 32 gaya gambar tangan, 15 gaya motion sebagai image-gen prompt, "kartun 2D di dunia 3D lukis"** — TIDAK dipakai (diputuskan Rara+Bima: format FB Pro Remotion asli dipertahankan).
- **Blink profil bertahap** (tutup ~110 ms + tahan + buka ~190 ms) → rig hanya blink biner 120 ms. Follow-through blink "penuh" tidak tercapai — yang tercapai: blink terjadi di momen yang benar (saat putar kepala, tiap 3–4 dtk).
- **Jari terpisah / langkah kaki / layer kepala terpisah / motion blur / 2.5D yaw** — tetap tidak ada (rig limit). Pengganti: lengan + angguk + bob + headTilt. "Ngitung pakai jari" (S5 V1) dan "garuk kepala" (S4 V2) tetap gestur lengan, bukan jari.
- **Denah isometric 2.5D penuh** (S3 V1) → flat 2 blok. Terbaca, tapi bukan yang ditulis draf.
- **Bed V1 80,7 BPM** di bawah band target; **SFX substitusi** (bukan suara literal Edo); **cover masih frame Tunas** (bukan Blazer B); **ekor S2 V2 paling sepi** (flow layer saja tipis saat semua motion skrip habis).

**Vonis akhir:** mekanik rossark (flow, moving holds, follow-through, weight shift, blink, glance) TERBUKTI bikin Tunas hidup terus — ini satu-satunya perubahan yang bisa diukur dari render (pixel-diff + freezedetect) dan dilihat di stills. Rubrik motion_craft naik di kedua video (V1 6→7, V2 tetap 6 karena ekor S2). Tapi 0xsoul TIDAK mengubah tampilan dasar video (tekstur, lighting, karakter, cover) — video ini tetap terlihat seperti seri Remotion yang sama, hanya dengan akting yang lebih hidup. Untuk lompatan visual berikutnya, yang dibutuhkan bukan skill motion lagi, melainkan character bible (Characters NO DATA), variasi tekstur, dan cover Blazer B — ketiganya di luar tes ini.
