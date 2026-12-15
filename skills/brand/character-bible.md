# Character Bible — AksaraPikir (Maskot Tunas + Blazer B)

**Dibuat:** 15 Desember 2026 (upgrade U3, audit skill 15 Des 2026) · **Status:** draf resmi pertama — bagian bertanda **[PERSETUJUAN REISY]** butuh disetujui final sekali oleh Reisy, sesudah itu terkunci.
**Brand:** AksaraPikir — tagline "BUKU • PIKIR • CERITA". Nama brand TIDAK BOLEH mengandung "Reisy" (keputusan Reisy, 5 Nov 2026).
**Token warna:** `~/workspace/brand/design-tokens.json` (terkunci 6 Des 2026).

---

## 1. Palet brand (mengikat untuk semua karakter, cover, scene)

| Nama | Hex | Pakai untuk |
|---|---|---|
| Navy | `#1F2A44` | Background utama video |
| Navy-deep | `#10233f` | Papan/board, teks di atas amber |
| Amber | `#E8A82C` | Buku Tunas, aksen, highlight kata kunci, progress bar. (File lama kadang menulis `#e9a13b` — samakan ke `#E8A82C`.) |
| Sage | `#8FAE8B` | Daun Tunas, blazer Blazer B |
| Cream | `#F1E8D7` | Permukaan terang, teks cover (disampling dari cover asli; BUKAN `#F4F1EA`) |
| Putih | `#FFFFFF` | Teks di atas navy |

Kontras terverifikasi: amber vs navy-deep 7,55:1, amber vs navy 6,84:1 — lolos WCAG AA. Putih/navy 14,3:1. Chip teks amber di atas bar semi-transparan MELEMAH di grayscale (Same as Ever Q-13) — atribusi/chip kecil wajib teks putih solid + lolos tes grayscale + 120px (R8.12).

---

## 2. Maskot Tunas — karakter video utama

### 2.1 Identitas
Tunas hijau kecil yang tumbuh dari buku terbuka berwarna amber, di atas latar navy. Logo resmi: `~/workspace/brand/logo-aksara-v2-tunas-icon.png` (+ `-lengkap.png` dengan wordmark). Di video, Tunas adalah narator/aktor di panggung Remotion (rig SVG), memegang pensil navy di tangan kanan.

### 2.2 Descriptor verbatim — copy persis tiap prompt/generate **[PERSETUJUAN REISY]**

> Maskot Tunas AksaraPikir: tunas hijau sage dua daun yang tumbuh dari buku terbuka berwarna amber di atas latar navy gelap, gaya flat editorial bersih, outline navy tegas, tanpa gradien fotorealistik, memegang pensil navy besar di tangan kanan, ekspresi wajah sederhana dan terbaca dari jauh, palet navy #1F2A44, amber #E8A82C, sage #8FAE8B, cream #F1E8D7.

Versi Inggris (untuk image-gen yang lebih nurut bahasa Inggris):

> AksaraPikir Tunas mascot: a small sage-green two-leaf sprout growing out of an open amber book on a dark navy background, clean flat editorial style, bold navy outlines, no photorealistic gradients, holding a large navy pencil in its right hand, simple readable facial expression, palette navy #1F2A44, amber #E8A82C, sage #8FAE8B, cream #F1E8D7.

Aturan pakai: descriptor ditempel **verbatim** di tiap prompt; yang boleh berubah hanya scene block sesudahnya (pose, prop, background, teks). Jangan parafrase descriptor — parafrase adalah sumber drift konsistensi (pelajaran referensi AI-video @Cupang1997: teks/karakter berubah antar shot = kelemahan yang dilarang ikut).

### 2.3 Batas rig (fakta teknis — draf TIDAK boleh menjanjikan di luar ini)

- **7 ekspresi saja:** neutral, happy, curious, thinking, surprised, worried, proud.
- **Tangan lingkaran (r9) tanpa jari, tanpa telapak.** "Menghitung pakai jari" dan "garuk kepala" tidak bisa literal — penggantinya gestur lengan (arm pump, angguk, bob, headTilt). Contoh nyata: Kopi Harford S5 "gue hitung" = arm pump; CPNS S4 "garuk kepala" = gestur lengan.
- **Tangan kanan selalu memegang pensil 150px.** Gestur dua tangan menunjuk dua benda sekaligus TIDAK bisa (Alchemy Q-13 gagal persis di sini).
- **Reach lengan maks 76px;** bahu-ke-mulut ±95px. Menunjuk nama penulis + angka sekaligus, mengetuk pelipis, menunjuk ke bawah layar — semua di luar rig (Same as Ever Q-10/Q-11 tidak terjadi di render).
- **Kepala tidak punya layer terpisah** — tidak ada yaw 2.5D, tidak ada blink profil bertahap (blink biner ±120ms; blink paksa 4 frame tiap putar kepala).
- **Buku amber panggung statis, tidak bisa ditutup.** Buku prop terpisah boleh buka/tutup, tapi perubahan state harus terlihat di layar — jangan berubah off-screen (Same as Ever Q-12: buku tertutup Beat 4, terbuka lagi di Payoff tanpa aksi buka).
- **Daun tidak boleh nempel/menembus panel** — celah daun–panel ≥30px, dicek PER SCENE berpanel (terutama panel 2 baris/full-width), bukan satu still per video. Ini cacat paling berulang: karhutla, Alchemy Q-02, Same as Ever Q-03, Black Box hook, Sunpride Part 1 B4+B11.
- **Props di zona aman kamera lokal ±280** (Part 1 terbukti aman di ±260). Di luar itu prop terpotong tepi kanan (Sunpride Part 2 v1: 6 cacat prop terpotong, satu render terbuang).
- **Tunas tidak boleh membeku setelah pose settle:** flow layer (bob, blink, daun trailing headTilt tertunda ±110ms) jalan terus di semua shot + satu motion kontinu kecil sampai ujung scene. Pose present/read statis = mata beku (penyakit video lama sebelum rossark).
- **Celebrate = SATU hop lalu settle,** bukan loop (terverifikasi Sunpride Part 1 B12). Celebrate hanya di penutup/payoff; scene duka/sensitif tanpa celebrate (Black Box scene Bromiley: redup + sit).
- **Berat badan pindah (weight shift)** minimal 2× per video; mata mengikuti prop yang muncul (glance), tidak menatap kamera terus.

### 2.4 Pose/expression library — contoh terbukti dari video jadi

| Pose/ekspresi | Contoh video + beat | Catatan |
|---|---|---|
| Worried di hook | Sunpride Part 1 B1 (rak + potongan) | Hook masalah sehari-hari |
| Curious + present | Sunpride Part 1 B5/B8 (aproksimasi "tahan dulu"/"cicip") | Gestur literal tidak ada; makna dibawa VO + dip |
| Happy + glance-down | Sunpride Part 1 B8 | |
| Proud/celebrate 1 hop | Sunpride Part 1 B12; Black Box penutup saja | Jangan loop, jangan di scene duka |
| Sit + redup (tanpa celebrate) | Black Box seg04 Bromiley | Nada sensitif |
| Thinking + emote "?" | Sunpride Part 1 B13, emote di (880,420) bebas tabrakan panel | Cek posisi emote vs panel |
| Arm pump "menghitung" | Kopi Harford S5 | Pengganti hitung jari |
| Glance ke prop | Kopi Harford S1 (struk), S9 (kartu); CPNS S4/S5 (kartu), S12 (lingkaran) | Mata mengikuti prop |
| Weight shift kanan→kiri | Kopi Harford S3→S6; CPNS S4→S8 | Minimal 2× per video |
| Dip-to-black 1× | Kopi Harford f1514; CPNS f1102; Sunpride Part 1 B5 f1511; Part 2 f525 | Jeda disengaja, bed duck −12 dB |
| Slam caption/panel | 3× per video, 4 frame sebelum kata kunci | Kata yang di-slam ditaruh pertama di kalimatnya (Part 2 R8.1) |

**[PERSETUJUAN REISY]** — apakah pose library ini cukup, atau ada pose khas yang mau ditambah/dikunci sebagai ciri Tunas (mis. pose penutup tetap untuk semua video)?

### 2.5 Larangan Tunas
- Daun nempel/menembus panel atau teks (lihat 2.3).
- Gestur di luar rig ditulis di draf/brief/gerbang — tambah pose di rig DULU, baru boleh dijanjikan.
- Drift identitas antar shot: jumlah daun (2), warna buku (amber), pensil (navy, tangan kanan) tidak berubah.
- Fotorealisme permukaan AI (bulu/kain/lip-sync) — bukan arah Tunas.
- Label merek pihak lain menempel di prop yang salah (aturan umum: mis. label Sunpride dilarang di daging/susu — daging Bonanza Beef, susu Hometown Dairy, Sunpride = merek buah).

---

## 3. Blazer B "fresh" — karakter UGC/foto + cover close-up

### 3.1 Identitas (terkunci Reisy, 5 Nov 2026)
Perempuan Indonesia akhir 20-an, wajah fresh, mata cerah, senyum lembut, rambut diikat **low ponytail**, blazer sage, kaos putih, jeans biru, sneakers putih. **Karakter asli — bukan kemiripan orang nyata.** Suara video wajib perempuan (f33 terkunci) karena karakter ini perempuan.

### 3.2 Aset master (reference sheet yang sudah ada)
- Master: `~/workspace/imagine_media/media-generation-ugc-v4-blazer-v2-fresh-0-a9878bfb-0fee-4d56-b16c-6071de1b556f.webp`
- Multi-view: `media-generation-ugc-v4-blazer-b-samping-*.webp`, `-tigaperempat-*.webp`, `-fullbody-*.webp` (folder yang sama)
- Kandidat lain di folder yang sama (radiant, candidate) = BUKAN master; jangan dipakai tanpa keputusan Reisy.

### 3.3 Descriptor verbatim — copy persis tiap prompt/generate **[PERSETUJUAN REISY]**

> Perempuan Indonesia akhir 20-an, wajah fresh, mata cerah, senyum lembut, rambut hitam diikat low ponytail rapi, memakai blazer sage, kaos putih polos, jeans biru, dan sneakers putih, karakter asli bukan kemiripan orang nyata, foto realistis autentik, cahaya natural lembut.

Versi Inggris:

> Indonesian woman in her late 20s, fresh face, bright eyes, soft smile, black hair in a neat low ponytail, wearing a sage blazer, plain white t-shirt, blue jeans and white sneakers, an original character not resembling any real person, realistic authentic photo, soft natural light.

Aturan pakai sama seperti Tunas: descriptor verbatim, scene block sesudahnya yang berubah. Identity block dan scene block tidak dicampur.

### 3.4 Aturan tampil Blazer B
- **Rambut selalu low ponytail.** Rambut terurai hanya untuk shot yang memang soal rambut (deviasi tercatat di video shampoo 23 Nov: 2 shot terurai untuk shot rambut berkilau) — deviasi harus disengaja + dicatat, bukan drift.
- **Produk asli tetap identik:** produk yang dipegang/ditampilkan tidak berubah desainnya; dekorasi adalah properti di sekitar produk, bukan bagian desain produk; sifat produk langsung kelihatan (produk mawar harus kelihatan mawarnya); render logis secara fisik (tidak ada mist semprot saat tutup terpasang). (Aturan Reisy 15–16 Okt 2026.)
- **Harga jangan dibake ke VO/layar/cover** — harga hanya di caption (pelajaran shampoo: Rp59.780 menempel di 3 tempat, harga berubah = 3 tempat harus dibenerin).
- Persona narator ≠ testimoni Reisy: kalimat "gue juga dulu gitu" adalah persona karakter, jangan ditulis seolah pengalaman Reisy.

### 3.5 Larangan Blazer B
- **Karakter v3 hijab SUDAH PENSIUN** (ditolak Reisy 5 Nov 2026, dinilai jelek) — jangan dipakai lagi di video/cover baru. Cover/video lama yang masih menampilkan wajah lama adalah arsip, bukan template.
- Wajah berkacamata v4 awal juga sudah diganti Blazer B fresh di hari yang sama — jangan dihidupkan lagi tanpa keputusan Reisy.
- Mengubah wajah/rambut/outfit inti antar shot dalam satu video (drift).
- Kemiripan dengan orang nyata.

---

## 4. Aturan cover (Tunas vs Blazer B)

Dua jalur cover yang sah — pilih per video, catat pilihannya di packaging:

1. **Frame-Tunas** (yang selama ini terpakai di 5+ video terakhir): frame dari video + headline besar. Syarat: frame sumber caption-nya 1 baris pendek (<20 karakter) supaya caption tidak bocor ke crop (crop standar y470–1270; caption 2 baris puncaknya ~y1240–1250 dan bocor — Rupiah/Die With Zero + CPNS frame 30). Prop di bawah crop dikomposit sebagai vektor, jangan lebarkan crop.
2. **Close-up Blazer B** (brief paket berkali-kali memintanya, belum pernah terwujud — tugas image-generation terpisah): wajah Blazer B besar + headline. **[PERSETUJUAN REISY]** — apakah close-up Blazer B jadi standar cover mulai video berikutnya, atau frame-Tunas tetap standar dan Blazer B hanya untuk affiliate/UGC?

Aturan bersama:
- **Teks cover maks ±4 kata besar** + sub yang membawa **jangkar konteks sendiri**: orang asing yang belum nonton harus tahu ini video tentang apa (Sunpride Part 2 V2 "LEMBUT DARI PAKAN" gagal stranger test; V1 "ENAKNYA DARI PAKAN" lolos). Badge seri (mis. "PART 1") di luar hitungan kata; sub jangan mengulang badge.
- **Headline cover 0 kata sama dengan judul** (pola terverifikasi, title.py paired tinggi). Pasangan judul+cover dikunci BERSAMA pilihannya (pelajaran Alchemy V1/V2 sempat tertukar rekomendasi).
- **Lolos tes thumbnail 120px** — dan hasil tes ikut menentukan rekomendasi utama, bukan cuma lolos/gagal (pola "penantang V2 lebih kuat di 120px" berulang: Alchemy, Bullying).
- **Cap font headline 160px** (fit_font dari 210px membuat headline pendek membalon + sub menempel divider — Die With Zero "EMBER WAKTU").
- Background cover ikut meriah berlapis (Format upgrade v2 poin 9), kontras terukur, satu highlight box bila perlu (teks navy-deep di atas box amber, bukan teks amber polos).
- Cover tidak boleh mengklaim foto produk kalau visualnya ilustrasi/diagram.

---

## 5. Ringkasan yang butuh persetujuan final Reisy (sekali, lalu terkunci)

1. Descriptor verbatim Tunas (§2.2) + Blazer B (§3.3) — redaksi finalnya.
2. Pose library Tunas (§2.4) — cukup, atau tambah pose ciri khas (mis. pose penutup tetap)?
3. Standar cover (§4): close-up Blazer B jadi standar, atau frame-Tunas tetap standar?
4. Reference sheet: master + 3 multi-view Blazer B yang ada cukup, atau perlu generate sheet ekspresi/pose tambahan sekali untuk dikunci?
