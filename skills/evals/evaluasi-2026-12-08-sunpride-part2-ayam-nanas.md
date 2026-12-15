# Evaluasi — FB Pro Part 2 Sunpride: Ayam Nanas

**Video:** `~/workspace/fb-pro-sunpride/part2/video-ayam-nanas-final.mp4` — 133,87 dtk, 1152×2048, 30 fps
**Judul:** "Lo Beli Ayam Nanas Part 2, yang Bukan Nanasnya" (46 kar) · **Buku:** Salt, Fat, Acid, Heat — Samin Nosrat (2017)
**Tanggal:** 8 Des 2026 · **Paket:** tugas 98 (SIAP RENDER) · **Render:** v2 (re-render setelah perbaikan QA)
**Evaluasi wajib pasca-konten (R8.1–R8.12) + temuan QA render sendiri.**

## Ringkasan vonis

Video LOLOS semua QA terukur (loudnorm −14,14 LUFS / TP −1,25 dBTP, freezedetect 0 flag, sync NW 90,0%, alive tanpa interval nyaris-nol). Tapi v1 GAGAL QA visual dan harus re-render: 6 cacat prop + 1 cacat struktural (hold akhir kosong). Semuanya diperbaiki di v2 dan terverifikasi lewat stills. Di bawah ini yang masih lemah — untuk video berikutnya, bukan alasan menahan video ini.

## R8.1 — Beat 3: 'sarinya' terdengar sebelum 'ekstrak nanas'

Naskah Beat 3: "…lebih spesifik, sarinya, ekstrak nanas…" — kata kunci yang di-slam (`ekstrak nanas`, frame 681) baru muncul setelah kata samar 'sarinya'. Slam-nya tepat waktu, tapi pendengar mendengar kata kabur dulu sebelum istilah kuncinya mendarat. **Berikutnya:** kata yang di-slam ditaruh pertama di kalimatnya, bukan sesudah anak kalimat.

## R8.2 — Beat 6 menumpuk 3 klaim + disclaimer dalam 34 kata

Beat 6 memuat klaim Sreeya + klaim pelanggan + disclaimer "BELUM DITEMUKAN UJI INDEPENDEN" dalam 34 kata. Di render, ketiga kartu kutipan muat dan terbaca (stagger 2 frame, kartu 3 ber-border putus-putus + label 06 di Beat 6, §8 U2 ✓). Tapi tiap kartu hanya dapat ~5 dtk sementara VO terus jalan — penonton yang membaca lambat akan ketinggalan kartu 3. **Berikutnya:** klaim + disclaimer dipisah jadi 2 beat, atau kartu 3 diberi jeda tampil lebih lama.

## R8.3 — Beat 8: wording 'enzim bukan asam' menghindar

Naskah Beat 8 mengelilingi perbedaan bromelain (enzim) vs asam tanpa mengatakannya lugas. Visualnya tegas — kartu ASAM menyala amber, caption 'garam, lemak, asam,' kuning (slam frame 2782) — tapi kalimatnya menghindar. **Berikutnya:** katakan langsung "bromelain itu enzim, bukan asam" satu kalimat, lalu lanjut.

## R8.4 — Cover V2 gagal stranger test, ketahuan cuma di QA

V2 "LEMBUT DARI PAKAN" + sub "Kata pelanggan, Jan 2026" — orang asing yang belum nonton tidak tahu "lembut dari pakan" itu soal apa. V1 "ENAKNYA DARI PAKAN" membawa jangkar konteks sendiri (enak + pakan = soal rasa ayam). **Keputusan:** V1 rekomendasi, V2 tetap sebagai penantang. **Berikutnya:** sub cover harus menjawab "ini video tentang apa" tanpa perlu nonton dulu.

## R8.5 — Visual Beat 5 harus diganti di QA

Mekanisme 3 fase (rantai → label 01–05 → usus + gunting) adalah hasil koreksi K2 — versi awalnya tumpang tindih. Di v2 final, fasenya berurutan dan terbaca (label hilang di frame 115–130 sebelum usus muncul di 110–125; gunting motong pita di 150+). Satu sisa: label "NUTRISI TERSERAP" di v1 terpotong tepi kanan — diperbaiki di v2 (pindah ke x=170, ujung tabung dipendekkan ke 220). **Berikutnya:** diagram usus dirancang dari awal dengan ujung di dalam frame, bukan digeser belakangan.

## R8.6 — Tidak ada foto produk: semua visual diagram/ilustrasi

Ayam, kaleng, etalase, sapi — semuanya SVG datar, bukan foto. Ini gaya seri, dan tidak ada foto produk Ayam Nanas yang tersedia (tidak diminta ke Reisy). Konsekuensinya: penonton tidak pernah melihat kemasan aslinya — varian "Potong 8 / Potong 9 / Fillet / Dada Boneless / Katsu" hanya berupa chip teks. **Berikutnya:** kalau Reisy bisa kirim foto kemasan Ayam Nanas, satu beat (B10 etalase) bisa diganti foto asli; kalau tidak, tetap ilustrasi dan jangan pura-pura itu foto.

## R8.7 — Pola judul serial tidak dikunci di brief

"Lo Beli Ayam Nanas Part 2, yang Bukan Nanasnya" — "Part 2" duduk di tengah judul. Part 1: "Lo Beli Nanas Kaleng, yang Lo Beli Bukan Nanasnya". Polanya konsisten ("Lo Beli X, yang … Nanasnya"), tapi posisi "Part N" belum dikunci sebagai aturan. **Berikutnya (Part 3):** kunci satu pola — mis. "Lo Beli Sapi Bonanza Part 3, yang Bukan Sapinya" — dan pakai pola yang sama di semua part, jangan improvisasi per part.

## R8.8 — Caption di batas atas rentang seri (538–620)

Caption 617 karakter — hampir mentok. Isinya lengkap (cerita + atribusi + teaser Part 3 + CTA), tapi padat. **Berikutnya:** target 560–590 karakter; potong satu kalimat jembatan (mis. kalimat "Trik nanas parut…" bisa dipersingkat).

## R8.9 — CTA 'Komen 1 / komen 2' menuntut penonton menghafal pemetaan

Penutup: "Komen 1 kalau ekstrak nanasnya, komen 2 kalau sapinya" — penonton harus ingat angka → topik. Panel layar cuma tulis "KOMEN 1 ATAU 2" tanpa pemetaan. Caption mengulang pemetaannya, tapi penonton FB sering tidak buka caption. **Berikutnya:** tambah legenda kecil di layar saat CTA ("1 = ekstrak • 2 = sapi") atau sederhanakan jadi satu pilihan ("Komen EKSTRAK atau SAPI").

## R8.10 — Teaser mengandalkan ledger Part 3 yang tidak terlampir di brief QA

Teaser Part 3 ("Besok Part 3, sapi Bonanza Beef", "1984") diverifikasi dari kutipan ledger di paket (V-24/V-18), bukan dari file ledger tugas 91 yang tidak terlampir di brief QA. Angka 1984 (penggemukan sapi uji coba; ekspor kaleng juga 1984 — dua fakta beda yang gampang tertukar) dan nama merek Bonanza Beef sudah dicek ulang terhadap ringkasan Bima di paket. **Berikutnya:** ledger tugas 91 dilampirkan utuh sebelum render Part 3; jangan render teaser dari kutipan.

## R8.11 — Dua SFX tanpa sumber CC0 tertulis

Dua SFX (pop Beat 1, THWACK Beat 3) dihapus per §8 U1 — jadi tidak ada di final. SFX yang tersisa (whoosh, pop, chime) berasal dari library alchemy (chime = Kenney confirmation 002, CC0; whoosh/pop = file v2 hasil sintesis internal, bukan sampel library — tidak ada masalah atribusi). Catatan ini ditutup: tidak ada SFX tanpa sumber di video final. **Berikutnya:** tiap SFX baru dicatat sumbernya di paket sebelum render, bukan sesudah.

## R8.12 — Lampiran terpotong memblokir audit QA penuh

Masalah ini milik Part 1 (tugas 105: teks pengganti P1 tidak sampai ke Sinta). Untuk Part 2, semua input render adalah file lokal yang lengkap (paket, words-f33.json, cues, computed) — tidak ada lampiran terpotong yang memengaruhi QA render ini. Dicatat supaya tidak terulang di Part 3: brief QA harus berisi file utuh, bukan ringkasan.

## Temuan QA render sendiri (v1 → v2)

Inspeksi 22 stills v1 menemukan 7 cacat — **semua diperbaiki di v2 dan terverifikasi**:

| # | Cacat v1 | Perbaikan v2 | Bukti |
|---|---|---|---|
| 1 | Split screen B7 terpotong kanan ("DI PETE…") | Panel 520 → 250 lebar, di ±135 (rentang ±260) | stills2/f2350: kedua panel utuh |
| 2 | Kartu PANAS (B8) keluar frame | 4 kartu 130 lebar di cx −210/−70/70/210 | stills2/f2782: GARAM–PANAS utuh |
| 3 | Node AYAM (B4) terpotong ("AYA…") | Node 120 lebar di cx −210/−70/70/210; sub 'tetes bromelain' → 'bromelain'; pil → 'KATA SREEYA' | stills2/f900: 4 node + badge utuh |
| 4 | Label "NUTRISI TERSERAP" (B5) terpotong | Label pindah x 260→170; ujung tabung 260→220 | stills2/f1350: label utuh |
| 5 | Sapi B11 tak terbaca (blob abu-abu di balik pintu, fade-in baru di 1 dtk terakhir) | Sapi pindah ke kiri pintu (−190), badan krem + bercak gelap, fade-in mulai frame 100 | stills2/f3650: sapi jelas |
| 6 | Wajan B1 nyaris tak terlihat (navy di atas navy) | Isi wajan → abu-abu baja #9AA3B2 | stills2/f60: wajan jelas |
| 7 | **Struktural:** 1,5 dtk hold akhir kosong (layar navy polos) — freezedetect 1 flag | Beat terakhir B12 diperpanjang ke TOTAL (133,86 dtk, seperti Kopi 7 Des) | stills2/f3990: maskot + endcard tampil; freezedetect 0 flag |

**Akar masalah:** prop dirancang lebih lebar dari zona aman kamera. Kamera memetakan titik asal prop (x=261) ke layar ~836, jadi sisi kanan hanya mentolerir ~+300 unit lokal, sementara sisi kiri lapang sampai −800. Aturan untuk Part 3: **semua prop dalam rentang lokal ±280**, dan stills diperiksa SEBELUM mix (bukan sesudah) — v1 menghabiskan satu render + satu mix sia-sia.

## Hal lain yang dicatat (bukan cacat, tapi untuk berikutnya)

- **Durasi aktual vs provisional:** 133,87 dtk vs 125,4 dtk di paket — VO f33 jalan ~141 wpm, lebih lambat dari estimasi 150 wpm. Estimasi durasi paket berikutnya pakai 140 wpm, bukan 150.
- **BPM bed:** mixkit-595 terukur 95,7 BPM; estimator ini membaca ~2–3 BPM rendah (kontrol: mixkit-871 terbaca 89,1 vs 92,3 pengukuran 7 Des) — BPM asli kemungkinan ~96–99, sedikit di atas band 88–96. Di telinga tidak ada bentrok dengan VO; tidak perlu re-mix. Berikutnya: ukur BPM dengan dua metode sebelum memilih bed.
- **Jeda kunci (77,97–78,98 dtk):** sesuai paket — caption "sama, jalurnya beda." menahan, bed turun (gaussian jeda di mix), visual nyaris diam tapi hidup (alive diff 5,25 di jendela jeda, bukan nol). ✓
- **B12:** bawah layar kosong ~6,7 dtk pertama (panel penutup muncul di local 200) — pola yang sama dengan beat penutup video 7 Des; maskot + caption yang menggendong. Bisa ditambah elemen kecil di Part 3, bukan keharusan.
- **B9:** tunas kecil sesuai tema ("unsur kecil") — terbaca, tapi minimal. Beat ini bebannya di kata-kata.
- **Cover:** frame-Tunas, bukan close-up Blazer B seperti brief (sama seperti video 7 Des) — tugas image-generation terpisah, bukan kekurangan render ini.
- **Endcard:** panel "BERSAMBUNG" menempel tepat di bawah panel header — terbaca sebagai satu blok, dapat diterima.

## Angka QA final (v2)

- Loudnorm −14,14 LUFS (target −14 ±0,5) · TP −1,25 dBTP (≤ −1) · tanpa kompensasi
- Freezedetect 0 flag · Sync NW 306/311 kata, mean |dStart| 0,037 dtk, 90,0% dalam ±0,15 dtk (5 kata terburuk: 'dada', 'tulang,', 'nanas', 'ke', 'gampang' — selisih 0,32–0,62 dtk, noise Whisper pada kata pendek di audio campuran, bukan drift; caption dibangun dari Whisper VO bersih jadi sinkron by construction)
- Alive: tidak ada interval nyaris-nol (<0,05); paling diam 4,99 (t=122 dtk); median 7,88
- Dip-to-black frame 525 hitam penuh · 3 slam di frame 681/1176/2782 terverifikasi di stills
