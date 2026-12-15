# Evaluasi — Sunpride Part 1: Nanas Kaleng (2026-12-10)

Video LOLOS render + QA terukur (loudnorm −14,17 LUFS / TP −1,21 dBTP, alive tanpa interval nyaris-nol, sync NW mean |dStart| 0,022 dtk, dip hitam penuh, endcard tampil sampai TOTAL). **Tidak perlu v2** — satu-satunya render penuh langsung jadi; 3 cacat stills ditemukan dan diperbaiki SEBELUM render penuh (bukan sesudah, seperti Part 2 v1). Di bawah ini yang masih lemah — untuk video berikutnya, bukan alasan menahan video ini.

## 1. Naskah

| # | Temuan | Bukti | Perbaikan berikutnya |
|---|---|---|---|
| 1 | **VO tercepat di seri Sunpride: ~158 wpm** (Part 2 ~141 wpm, estimasi paket 150 wpm). Durasi akhir 143,36 dtk vs estimasi 149,2 dtk. Risiko: kata rapat ("bermereknya", "dikaleng", "Heath") kurang jelas | `assembly-part1.json`: total_vo 141,86 dtk / 373 kata | Listening test WAJIB sebelum posting; kalau ada kata yang ketelan, segmen itu direkam ulang (bukan seluruh VO) |
| 2 | **Skor hook 57 WORKABLE — bukan kuat.** Angka lama 71 sudah dikoreksi dan GUGUR, tapi 57 tetap artinya hook-nya fungsional, bukan penarik keras | Sinta tugas 119 re-run dua scorer | Part 3: uji hook lebih awal (di tahap Rara, bukan pasca-render); target ≥65 |
| 3 | B10 ("RIBET vs TENANG") tipis — kontras segar-vs-kaleng jelas di VO tapi visualnya cuma dua keranjang kecil | still f3050 | Beat perbandingan butuh satu detail sensorik yang kelihatan (mis. nanas segar yang sudah cokelat vs potongan kaleng yang mengilap) |
| 4 | B4 memadatkan 3 fase (kebun → potong → kaleng → ritel) dalam ~16 dtk; fase ketiga (nanas samping, opacity 0,4) nyaris tak terlihat | still f1400 | Satu fase = satu panel yang benar-benar terbaca; jangan pakai opacity 0,4 buat elemen yang harus dibaca |
| 5 | CTA "Komen 1 / komen 2" memaksa penonton menghafal mapping (catatan yang sama dari evaluasi Part 2, belum diperbaiki) | caption baris 9 | Berikutnya: legenda kecil di layar ("1 = segar • 2 = kaleng") atau satu pilihan saja |

Yang benar di naskah: hook sehari-hari ("Lo pernah beli nanas…"), 3 prinsip SUCCESs terpetakan bersih (Simple–Concrete–Credible), B11 jembatan ke Part 2 jalan ("Cerita lengkapnya, di Part 2"), tanpa frasa "Sekali lo paham ini…", enumerasi NOL di VO, fakta R2/R4 terverifikasi (lihat §4).

## 2. Gambar

| # | Temuan | Bukti | Status |
|---|---|---|---|
| 1 | **Panel ketiga B4 + B11 tabrakan daun Tunas** — bar full-width di top 450 memotong ujung daun; daun kelihatan menembus teks ("RITEL 2023", "PART 2 • CERITA LENGKAPNYA") | stills f1400, f3600 (v1) | DIPERBAIKI SEBELUM RENDER: B4 pakai `subSwapAt` ("RITEL 2023" jadi sub baris 2); B11 panel 3 dihapus (kartu prop 11c sudah membawa pesannya). Terverifikasi di f1400-v2 |
| 2 | **Tutup kaleng B8 melayang seperti debris** — setelah pop-off, tutup bertahan opacity 0,5 di kanan atas sampai akhir beat | still f2400 (v1) | DIPERBAIKI SEBELUM RENDER: fade-out frame 133–152. Terverifikasi di f2400-v2 |
| 3 | **B5 "tahan dulu" + B8 "cicip" adalah aproksimasi, bukan gestur paket.** Rig tidak punya pose lengan-ke-samping-kepala maupun switch pose tengah scene. Yang tampil: present + curious + dip-to-black (B5); glance-down + happy (B8). Makna kebawa VO + dip, tapi visualnya tidak literal | `MOTION.md`; stills f1560, f2400-v2 | Dicatat jujur. Kalau gerbang S11 berikutnya menuntut gestur literal, rig harus ditambah pose-nya DULU — jangan janji gestur yang rig tidak punya |
| 4 | B10 keranjang kecil/renggang; sudut buku B6 menyentuh tepi buku amber panggung | stills f3050, f1800 | Minor — dicatat, bukan alasan re-render |
| 5 | Cover frame-Tunas, bukan Blazer B close-up seperti brief (sama seperti 5 video terakhir) | `cover-nanas-kaleng-v1.png` | Tugas image-generation terpisah kalau Reisy mau; jangan klaim cover ini Blazer B |
| 6 | Tidak ada foto produk — semua visual diagram flat SVG | semua stills | Jangan tulis "foto" di caption/deskripsi |

Yang benar di gambar: B1 rak + potongan + worried terbaca; B2 VS pucat-vs-emas jelas; B6 buku "MADE TO STICK / 2007 / CHIP & DAN HEATH" render benar; slam B7 jalan (caption kuning + scale di frame 2196); B12 celebrate SATU hop lalu settle (terverifikasi di still — bukan loop); emote "?" B13 bersih di (880, 420), tidak tabrakan panel; endcard tampil di hold akhir; semua prop dalam lokal ±260 (zona aman ±280 — pelajaran Part 2 diterapkan); beat terakhir sampai TOTAL 143,36 dtk (pelajaran Part 2: hold akhir kosong).

## 3. Copywriting

- **Judul** 49 karakter, "Lo" di awal, curiosity gap jelas ("yang Lo beli bukan nanasnya") ✓
- **Cover V1** "BUAH BIASA, RASA PASTI": 0 kata sama dengan judul; baris 2 navy-deep di atas box amber (sesuai brief — satu highlight box, bukan teks amber); badge PART 1 di luar hitungan kata; kontras cream/navy 11,7:1, navy-deep/amber 7,5:1; thumbnail 120 px terbaca ✓
- **Caption** 577 karakter — masuk band seri (538–620) dan masuk target 560–590 dari evaluasi Part 2 ✓. Baris 8 final ("dicampur ke pakan ayam", 89 karakter) lebih presisi dari draf lama ("jadi pakan" — salah, ekstrak dicampur ke pakan, bukan pakannya sendiri) ✓
- **Kelemahan:** CTA Komen 1/2 tanpa legenda (§1.5); sub cover V2 "Part 1 • Nanas Kaleng" mengulang badge PART 1 — redundan kecil, tidak fatal.

## 4. Materi (fakta)

- **Terverifikasi dan dipakai dengan benar:** nanas kaleng diekspor GGP sejak pertengahan 1980-an (bukan baru); yang baru = lini ritel bermerek Sunpride 2023; Sreeya anak perusahaan GGP (3 sumber primer: situs resmi Sreeya, situs resmi Gunung Sewu, laporan keuangan konsolidasian IDX 30 Sep 2026 — GGP 50,11% sejak 2015, 90,78% per Nov 2026); pakan ayam = ekstrak nanas/bromelain, BUKAN limbah mentah; "1 dari 4 nanas kaleng dunia" dengan atribusi "Menurut GGF" ✓
- **Framing "baru" yang jujur tapi tipis:** video menyandarkan angle "baru" pada lini ritel 2023 — bukan peluncuran 2025/2026. Tidak ada klaim tanggal peluncuran yang diinventarisir, tapi penonton yang mengecek bisa merasa "2023 itu bukan baru". Kalau Reisy ditanya, jawabannya: yang baru itu lini ritel bermerek Sunpride-nya, bukan nanas kalengnya.
- **Tidak ada harga, varian, atau klaim yang diinventarisir** ✓. Skor hook 57 (bukan 71) dipakai konsisten di paket, video, dan caption ✓.

## 5. QA terukur (final video, 10 Des 2026)

| Cek | Hasil | Vonis |
|---|---|---|
| Loudnorm | −14,17 LUFS | LOLOS (−14 ±0,5) |
| True peak | −1,21 dBTP | LOLOS (≤ −1) |
| Freezedetect | 33 flag @ noise=0,003/d=0,5 — diselidiki, BUKAN freeze beneran; 0 flag @ d=1,0 | LOLOS dengan catatan (lihat bawah) |
| Caption sync (Whisper re-run + NW) | 326/373 kata, mean \|dStart\| 0,022 dtk, max 0,58 dtk, 85,3% dalam ±0,15 dtk | LOLOS (tanpa drift) |
| Alive / dead-air | tidak ada interval nyaris-nol; paling diam 4,21; median 7,13 | LOLOS |
| Dip-to-black B5 | frame 1511 hitam penuh (mean brightness 0,0) | LOLOS |
| Stills | 15 frame diperiksa | LOLOS |
| ffprobe | 1152×2048, 30 fps, 143,37 dtk | LOLOS |

**Catatan freezedetect (lengkap, jangan dipangkas):** pada parameter ketat ada 33 flag 0,50–0,57 dtk tersebar di semua beat. Diselidiki dengan perbandingan piksel antar frame di 4 span (8,8 dtk B2; 65,1 dtk B7; 125,4 dtk B12; 141,2 dtk endcard): **15.000–26.000 piksel berubah per 0,17 dtk** — motion nyata (blink + daun + caption), cuma halus, di bawah ambang agregat filter. Standar bukti yang sama membersihkan 1 flag video CPNS 7 Des. Kontrol: Part 2 yang sudah dinyatakan lolos pun memberi **21 flag** pada parameter ketat yang sama — jadi parameter ini lebih keras dari gate yang selama ini dipakai. Pada durasi 1,0 dtk, Part 1 = 0 flag, sama dengan Part 2. Span terpanjang 0,57 dtk; tidak ada yang mencapai 1 dtk. **Pelajaran buat Part 3:** beat dengan prop statis + Tunas settle hanya digerakkan blink + daun → span sepi sub-ambang. Kopi Harford (0 flag di parameter ketat) membuktikan tiap beat butuh satu motion kontinu kecil sampai ujung scene.

**Catatan sync:** 85,3% di bawah Part 2 (90,0%) karena Whisper pada audio campuran salah dengar lebih banyak kata (angka "2023", "Sunpride", "ditebak") — bukan drift caption. Caption dibangun dari `words-f33.json` (VO bersih) jadi sinkron by construction; mean |dStart| 0,022 dtk (lebih baik dari Part 2: 0,037 dtk) membuktikan tidak ada lag sistematis di mux. Kata terburuk: "Ekstrak" 0,58 dtk (awal B11), "komen" 0,52 dtk (B13) — noise batas beat.

## Ringkasan buat video berikutnya (Part 3)

1. Uji hook di tahap Rara (target ≥65), jangan pasca-render.
2. Tiap beat butuh motion kontinu kecil sampai ujung scene (anti span-sepi freezedetect).
3. Satu fase = satu panel yang benar-benar terbaca; jangan opacity 0,4 buat elemen penting.
4. CTA Komen 1/2 perlu legenda di layar atau disederhanakan jadi satu pilihan.
5. Jangan janji gestur yang rig tidak punya — tambah pose dulu, baru tulis di gerbang.
6. VO f33 Part 1 jalan ~158 wpm: pertimbangkan `--speed` lebih lambat atau pecah segmen panjang (B2 39 kata, B4 40 kata) supaya listening test tidak keteteran.
