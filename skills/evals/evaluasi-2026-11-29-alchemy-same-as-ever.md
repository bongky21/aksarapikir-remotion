# Evaluasi Konten — Alchemy + Same as Ever (29 Nov 2026)

**Tanggal evaluasi:** 3 Desember 2026
**Dievaluasi:** video Alchemy (73,2 dtk) + Same as Ever Bab 3 (77,6 dtk) — dua video terbaru, keduanya v2 final
**Sumber:** `qa-log-alchemy.md` + `reqa-log-alchemy.md` (Q-01 tertutup, 0 temuan baru) dan `qa-log-same-as-ever.md` + `reqa-log-same-as-ever.md` (Q-01 tertutup, 0 temuan baru), plus catatan tercatat dari video sebelumnya (karhutla, maskot, shampoo)
**Aturan baru (permintaan Reisy, 3 Des 2026):** evaluasi 4 dimensi ini ditulis tiap kali konten selesai dibuat — naskah, gambar, copywriting, materi — supaya video berikutnya lebih baik. Aturannya dikunci di skill sebagai R8.1–R8.12.

## Ringkasan satu paragraf

Dua-duanya layak tayang (0 blokir rilis, 2 temuan Fix sudah ditutup di v2, sync caption 100%, loudnorm tepat sasaran). Yang bikin evaluasi ini penting bukan cacat besarnya — tapi **utang kecil yang sama muncul berulang di tiap video**: daun Tunas nempel panel, gestur draf yang rig-nya nggak bisa, audio yang cuma diukur angkanya tanpa pernah didengar manusia, dan panel yang kepanjangan sampai wrap. Selama utang-utang ini diterima satu-satu sebagai "catatan", template-nya nggak pernah diperbaiki. Evaluasi ini mengubahnya jadi aturan.

---

## 1. Naskah

### Yang udah bagus
- Struktur Hook → Primer → Friksi → Shift → Takeaway + CTA jalan di dua video; 2 WOW mekanisme berbeda hadir di masing-masing.
- Durasi Same as Ever 77,6 dtk masuk jendela draf 70–90 dtk; Alchemy 73,2 dtk di atas minimum FB Pro 60 dtk.
- Slam 4 frame sebelum kata, 3× di tiap video — konsisten dan terukur tepat.
- Mute test lolos di dua video: cerita terbaca tanpa suara.

### Kekurangan
1. **Alchemy di bawah jendela target draf (75–90 dtk).** 73,2 dtk diterima tanpa padding (D7) — benar, padding buatan lebih buruk. Tapi artinya drafnya sendiri kependekan ~2 dtk dari target bawah; lain kali target kata draf dihitung dari laju ucap nyata (138 wpm), bukan perkiraan.
2. **Gestur draf ≠ gestur render — berulang di dua video.** Alchemy Q-13: draf minta tangan kiri menunjuk botol besar + tangan kanan menunjuk kaleng kecil; render: tangan kiri di pinggul, tangan kanan pegang pensil menunjuk ke atas. Same as Ever Q-10 (hook: menunjuk ke bawah layar di kata "laut") dan Q-11 (Beat 1: menunjuk nama penulis + angka; Beat 4: mengetuk pelipis) — semuanya tidak terjadi di render. Makna tidak hilang karena panel yang membawa, tapi draf terus menulis staging yang rig-nya nggak bisa. Ini cacat proses, bukan cacat satu video.
3. **Beat 1 Same as Ever 20,10 dtk — scene terpanjang.** Tetap hidup karena 5 baris layar muncul progresif + caption berganti tiap ~1–2 dtk + maskot bergerak. Bukan masalah, tapi batas atas: kalau ada scene 20 dtk lagi, harus ada perubahan visual di tengahnya (sudah ada di sini — jadikan pola, bukan kebetulan).
4. **Jeda eksplisit 0,12–0,18 dtk lebih panjang dari nominal draf** (Same as Ever Q-09). Kecil, searah, konsisten dengan batas kata transkripsi — bukan kesalahan, tapi draf harus menulis jeda dengan toleransi ±0,2 dtk, bukan angka mutlak.
5. **Audio tidak pernah listening test.** Lihat §5 — ini kekurangan naskah juga: pengucapan "psycho-logic" (Alchemy), "Victor Prather" (~2,5 dtk), "Nassim Taleb" (~43 dtk), "Malcolm Ross" (Same as Ever) belum pernah dicek telinga manusia.

---

## 2. Gambar

### Yang udah bagus
- Tes mata segar (thumbnail 10% → siluet → flip → grayscale → zoom 100%) lolos di dua video; siluet Tunas + buku terbaca; tidak ada cacat anatomi di hero.
- Identitas Tunas konsisten di 7 scene (Alchemy) dan 9 scene (Same as Ever) — 2 daun, buku amber, pensil navy.
- Animasi state bekerja: papan countdown berdetak 07:00 → 06:50, daftar ketakutan dicoret satu-satu, koin mendarat di slot celengan, buku menutup.
- Kontras terukur lolos (putih/navy 14,3:1, amber/navy 6,8:1).

### Kekurangan
1. **Duplikasi label beat — Alchemy Q-01 (SUDAH DIPERBAIKI di v2).** Chip beat mengulang kata-per-kata baris pertama panel di 4 dari 7 scene; Beat 3 paling parah ("PSYCHO-LOGIC" 3× dalam satu frame). Akar masalah: chip dan panel sama-sama membawa info yang sama. Perbaikan (hapus chip, panel yang membawa) terverifikasi bersih di re-QA. Tapi aturan anti-duplikasi di handoff-3 cuma diterapkan ke label-vs-counter, bukan label-vs-panel — celahnya di situ.
2. **Daun Tunas menyentuh tepi panel — BERULANG di dua video + karhutla.** Alchemy Q-02 (daun kiri sentuh panel Goodreads), Same as Ever Q-03 (daun melintasi bar "REKOR BALON", "MALCOLM ROSS", bar atribusi, chip "UANG • WAKTU • TENAGA"). Huruf tidak pernah tertutup — tapi ini utang template yang sama diterima 3 video berturut-turut tanpa pernah digeser anchor-nya.
3. **1 frame navy di tiap pergantian scene (33 ms).** Ada di dua video, plus karhutla + maskot. Tidak terlihat saat playback normal — tapi ini artefak transisi yang sama di semua video; layak diperbaiki sekali di template, bukan diterima per video.
4. **Panel wrap 2 baris.** Alchemy Q-11 ("ALCHEMY • RORY SUTHERLAND • MEI 2019" patah, "2019" sendiri di baris 2); Same as Ever Beat 3 "PHK • SAKIT • SELINGKUH • HP HILANG" wrap 2 baris. Terbaca penuh — tapi panel idealnya 1 baris; tidak ada batas karakter per baris yang dicek sebelum render.
5. **Paruh bawah frame lapang (~35% navy kosong).** Ada di semua scene dua video + karhutla + maskot. Ini zona UI FB (bukan cacat), tapi komposisi jadi "berat atas" — maskot + panel numpuk di ⅔ atas, bawah kosong. Layak diuji satu varian komposisi (maskot lebih besar / lebih rendah) di video berikutnya.
6. **Gear change ~50% bukan camera punch.** Di dua video, yang mendarat di titik tengah adalah klimaks konten (slam ke-3 / rangkaian pop), bukan gerakan kamera. Sah secara konten — tapi resep meminta gear change yang terasa; satu punch kamera di 50% akan bikin pergantian gear kerasa.
7. **Chip "UANG • WAKTU • TENAGA" melemah di grayscale** (Same as Ever Q-13). Teks amber di atas bar semi-transparan — kontrasnya turun saat warna dicabut. Di scene blob sage, tubuh Tunas (sage juga) cuma dipisah outline navy. Aturan kontras perlu tes grayscale, bukan cuma rasio angka.
8. **Motion blur di-skip di dua video** (R7.22, package belum terpasang). Tidak ada whip-pan jadi tidak ada artefak yang terlihat — tapi tetap utang yang belum pernah diuji; biaya rendernya juga belum di-benchmark.
9. **Kontinuitas state buku — Same as Ever Q-12.** Buku prop tertutup di Beat 4, lalu terbuka lagi di Payoff tanpa aksi buka di layar (perubahan terjadi off-screen selama Beat 5–6). Di dalam Payoff sendiri kontinuitasnya benar — tapi penonton yang memperhatikan akan sadar. Satu aksi buka/tutup yang terlihat menyelesaikan ini.
10. **Kredit end-card redup mid-fade-in** (Alchemy f2101, Same as Ever sama). Opacity penuh baru di frame akhir — bukan cacat, tapi fade-in kredit bisa mulai 6 frame lebih awal.

---

## 3. Copywriting (judul, cover, caption)

### Yang udah bagus
- Judul Same as Ever 94/100 solo, 98/100 paired — skor tertinggi sejauh ini.
- Caption FB dua video 545 + 550 karakter, sesuai spek (topik di baris 1, maks 5 hashtag, 1 pertanyaan penutup + CTA biner).
- Cover V2 Alchemy "RASA YAKIN" paling kuat di 120px; dua cover Same as Ever lolos 120px.
- Triple Word Score "Red Bull" 4/4 (Alchemy).

### Kekurangan
1. **Judul final Alchemy 55 karakter — di luar DNA 43–50.** Pilihan Reisy sendiri (B), jadi bukan kesalahan tim — tapi konsekuensinya nyata: di mobile kepotong jadi "Lo Beli Minuman Mahal yang Rasanya...". Pelajaran buat opsi berikutnya: kandidat yang ditawarkan harus sudah di dalam DNA, atau kepotongannya ditulis jujur di samping skor.
2. **Judul Same as Ever tanpa "lo".** "Lo"-nya hidup di cover V1 + hook VO, bukan di judul. Skor 94/100 menunjukkan judul tanpa "lo" bisa menang — tapi DNA "lo di 3 kata pertama" tetap aturan default; pengecualian harus dicatat sebagai pengecualian, bukan jadi preseden diam-diam.
3. **Drift draf-vs-render di copy layar.** Alchemy Q-10: chip hook "KENAPA BELI LAGI?" tidak ada di daftar hook stack draf — muncul di render sebagai pengulangan kalimat penutup. Efeknya memperkuat hook (bukan pelanggaran), tapi draf dan render tidak boleh beda diam-diam; chip tambahan harus masuk draf atau dicatat sebagai deviasi.
4. **Atribusi kecil hilang di thumbnail 10%.** "SUTHERLAND, TED — PARAFRASA" (Alchemy) dan atribusi Taleb/Richards (Same as Ever) tidak terbaca di ukuran kecil. Bukan elemen load-bearing — tapi atribusi adalah bukti, bukan hiasan; kalau tidak terbaca di feed, fungsinya hilang.
5. **Cover Alchemy V1 vs V2 sempat tertukar rekomendasi.** Judul tim (#4) pasang dengan V1, judul pilihan Reisy (B) pasang dengan V2 — pasangannya dibalik setelah pilihan. Lain kali: pasangan judul+cover dikunci BERSAMA pilihannya, bukan judul dulu baru cover menyusul.

---

## 4. Materi (fakta, kutipan, angka)

### Yang udah bagus
- 0 klaim `unverified` di naskah dua video; 0 klaim yang dibuang pemeriksa fakta muncul di video (grep bersih: "Periplus", "Eurostar", "terbukti", "astronaut", "NASA", "tidak ada edisi", "113.740" = 0 temuan).
- Framing hedge dipakai konsisten ("menurut Sutherland", "menurut Housel/Bab 3") — tidak pernah "terbukti ilmiah".
- Discrepancy angka dijelaskan, bukan disembunyikan (113.720 Wikipedia vs 113.740 Guinness).
- Koreksi edisi Indonesia Same as Ever (Penerbit BACA) sudah masuk deskripsi YouTube, bukan dihapus diam-diam.

### Kekurangan
1. **Klaim "sebagian" naik ke layar — Alchemy f-0008 (Q-09).** "EDISI DI INDONESIA: BAHASA INGGRIS" bersandar pada verifikasi file demo, bukan sumber primer yang dibuka ulang hari itu. Bagian paling berisiko ("(PERIPLUS)") sudah dibuang (D1, terverifikasi di frame) — tapi sisa klaimnya tetap kepercayaan 1. Aturan: klaim "sebagian" tidak naik ke layar tanpa cek ulang sumber primer di hari yang sama; kalau tidak sempat dicek, hapus baris layarnya (VO tidak terpengaruh).
2. **Verbatim Richards hilang dari layar — Same as Ever Q-01 (SUDAH DIPERBAIKI di v2).** Ledger f-0009 + keputusan D4 menjanjikan verbatim Inggris di layar; draf §PAYOFF sendiri cuma menulis headline Indonesia + atribusi. Kontradiksi internal draf — render mengikuti draf, ledger-nya yang dilanggar. Perbaikan (tambah 1 baris verbatim) terverifikasi bersih di re-QA. Pelajaran: daftar teks layar harus dicek terhadap ledger, bukan cuma terhadap draf; draf dan ledger tidak boleh bertentangan diam-diam.
3. **Google Books preview Bab 3 belum dibuka langsung** (Same as Ever f-0009/f-0010, D4 diterima). VO cuma parafrasa jadi risikonya kecil — tapi dua kutipan kunci video (Taleb + Richards) bersandar pada verifikasi tidak langsung. Lain kali: kutipan payoff WAJIB sumber primer dibuka langsung; kalau tidak bisa, turunkan ke parafrasa tanpa klaim verbatim.
4. **Angka hidup tanpa tanggal akses di layar.** Goodreads 4,20 + "sekitar 10 ribu rating" ditulis dengan "DIAKSES 29 NOV 2026" — bagus. Tapi angka 113.720 kaki tidak punya tanggal akses di layar (ada di ledger). Konsistenkan: tiap angka hidup di layar bawa tanggal aksesnya, atau jangan tampilkan angka persisnya.

---

## 5. Pola lintas video (yang paling penting buat video berikutnya)

| # | Pola | Muncul di | Akar | Aturan baru |
|---|------|-----------|------|-------------|
| 1 | Daun Tunas nempel panel | Alchemy, Same as Ever, karhutla | Anchor maskot vs zona panel tidak punya margin | R8.3 |
| 2 | Gestur draf ≠ rig | Alchemy, Same as Ever | Draf menulis gestur di luar pose rig | R8.4 |
| 3 | Audio cuma diukur, tidak didengar | Semua video | QA audio = loudnorm/F0/onset, tanpa listening test | R8.6 |
| 4 | Info ganda di satu frame | Alchemy Q-01 | Chip + panel bawa info sama | R8.2 |
| 5 | Panel wrap 2 baris | Alchemy, Same as Ever | Tidak ada batas karakter/baris sebelum render | R8.5 |
| 6 | Bed yang sama dipakai ulang | karhutla → Alchemy → Same as Ever ("Secret Garden", ~99 BPM, di luar 88–96) | Tidak ada rotasi bed | R8.8 |
| 7 | Klaim "sebagian" / kontradiksi draf-vs-ledger | Alchemy f-0008, Same as Ever Q-01 | Teks layar dicek ke draf, bukan ke ledger | R8.10 |

## 6. Catatan dari video sebelumnya (tercatat, bukan dievaluasi ulang)

- **Shampoo Citra Ayu Bali (23 Nov):** rambut Blazer B terurai di 2 shot (bukan low ponytail yang dikunci — sengaja buat shot rambut berkilau, tapi tetap deviasi dari karakter); kalimat "Gue juga dulu gitu" adalah persona narator, bukan testimoni Reisy; harga Rp59.780 nempel di 3 tempat (VO, layar, cover) — pelajaran: harga jangan pernah dibake ke VO/layar, taruh di caption saja.
- **Karhutla × Ostrom (21 Nov):** angka MPA "26.304" sempat diklaim terverifikasi padahal tidak ada di disk; metrik BNPB ("lahan dalam penanganan") vs satelit (burned-area) tidak boleh dicampur dalam satu kalimat. Pelajaran: angka yang tidak ada di ledger = tidak ada di video.
- **Maskot sejarah komputer (21 Nov):** cover V1–V3 masih menunggu pilihan Reisy; verdict template mascot masih pending formal — tapi 4 video sudah pakai Tunas, jadi template-nya de facto jalan.

## 7. Yang jangan dirusak (tetap dipertahankan)

- Caption sync 100% (165/165 Alchemy, 178/178 Same as Ever) via Needleman-Wunsch — jangan ganti pipeline.
- Loudnorm −14 LUFS / TP ≤ −1 dBTP terukur identik di QA ulang (selisih 0,00) — resep audio jalan.
- Slam 4 frame sebelum kata, 3× per video — timing sudah presisi.
- Fact ledger + pemeriksa fakta yang membuang klaim (2 klaim Alchemy dibuang sebelum masuk naskah) — proses ini yang bikin 0 klaim salah lolos.
- Tes mata segar 4 langkah + 5-scan Kira — sudah menangkap Q-01 di dua video sebelum rilis.
- Enumerasi cuma di counter layar, tidak di VO — tetap.
