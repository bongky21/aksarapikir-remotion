# Evaluasi Konten — Bullying Malang + Black Box Thinking (3 Des 2026)

**Tanggal evaluasi:** 3 Desember 2026
**Dievaluasi:** Video 1 Bullying Malang (120,8 dtk, final) + Video 2 Black Box Thinking (138,5 dtk, final pasca-perbaikan QA)
**Sumber:** `handoff-3-render-*.md`, `handoff-4-audio-*.md`, `handoff-4-packaging-*.md`, `handoff-5-qa-*.md`, `handoff-6-fix-blackbox.md`, fact ledger kedua video, verifikasi mandiri koordinator (still t=5/8/10, volumedetect jendela halus, loudnorm ukur ulang)
**Aturan:** R8.1 — evaluasi 4 dimensi tiap konten selesai: naskah, gambar, copywriting, materi.

## Ringkasan satu paragraf

Dua-duanya layak tayang setelah 3 perbaikan pasca-QA ditutup dan diverifikasi mandiri koordinator (caption Video 1 +52 karakter kalimat disclaimer; daun Video 2 digeser +45px; loop bed Video 2 dibangun ulang). Yang bikin evaluasi ini penting bukan cacatnya — tapi **dua kegagalan verifikasi lane yang baru**: klaim render "daun bersih" ternyata cuma diukur di satu scene yang salah, dan klaim audio "bed kontinu" ternyata diukur dengan jendela 5 detik yang menyembunyikan lubang 2 detik. Dua-duanya lolos karena QA independen + verifikasi koordinator menangkapnya — tapi pola "klaim tanpa bukti per-scene / per-jendela-halus" harus jadi aturan, bukan keberuntungan. Di luar itu: durasi dua video ini yang terpanjang sejauh ini (120,8 + 138,5 dtk vs norma seri 64–101 dtk), dan utang lama yang sama masih diterima lagi (1 frame navy per transisi, floor band ~30% kosong, audio belum pernah didengar manusia).

---

## 1. Naskah

### Yang udah bagus
- Struktur Hook → Konteks → Frame → 4 Poin → Darurat → Penutup + CTA (V1) dan Hook → UA173 → CRM → Bromiley → Martin → Budaya menyalahkan → Pelajaran (V2) jalan penuh; masing-masing ≥60 dtk dengan margin besar.
- Aturan Kira bekerja penuh di V1: disclaimer jadi segmen VO pembuka (Kira B1), "Kalau kamu yang jadi korban, ini bukan salahmu." ditambahkan (Kira B2), tanpa nama/inisial/sekolah/alamat/foto anak di mana pun (grep NOL di naskah/words/packaging/CREDITS), tanpa detail grafis, tanpa klaim motif/kronologi/forensik yang belum final.
- Fakta kunci V2 dikoreksi sebelum masuk naskah: "179 orang selamat" (bukan ">150"), CRM "salah satu pemicu" (bukan "Lahirlah"), judul/hook "Pilot Salah Malah Dipuji" DIBUANG karena "dipuji" tidak terverifikasi, edisi Indonesia diakui ada (Renebook Jan 2026).
- Slam 4 frame sebelum kata, keyword terukur tepat (V1: LUKA f1311, DARURAT f2521, BERANI f3187; V2: BERHENTI f3415, DATA f3713, ding "179" f795).
- Hook V1 jujur dicatat sebagai ilustrasi hipotetis (f-0011, dibingkai "Bayangin ya"), bukan klaim tentang hari kejadian korban — dan cross-check kedua (file riset pagi vs lane) mengonfirmasi tidak ada pertentangan.

### Kekurangan
1. **Durasi meleset jauh dari estimasi paket kantor.** Estimasi "±80 detik" salah hitung secara aritmetik (naskah asli 328/339 kata ≈ 145–150 dtk pada laju nyata ~138 wpm; versi padat 282/310 kata = 120,8/138,5 dtk). Dua video ini yang terpanjang sejauh ini (norma seri 64–101 dtk). Panjangnya dari konten, bukan TTS lambat (pace ~136–142 wpm, sama dengan Alchemy/karhutla) — tapi estimasi kata→durasi harus pakai laju ucap nyata 138 wpm, bukan perkiraan. Titik potong sudah didokumentasikan (V1 seg08/seg09, V2 seg07/seg05) kalau Reisy mau lebih pendek.
2. **Hook V1 baru mendarat di 9,47 dtk (Sinta item 3).** 3 detik pertama = disclaimer (syarat Kira, diterima) — tapi artinya penonton baru dapat hook di detik ke-9. Di feed FB, itu mahal. Lain kali: disclaimer tetap di 5 detik pertama, tapi hook harus sudah tersirat di kartu disclaimer itu sendiri (bukan menunggu seg02).
3. **Disclaimer V1 5 baris font 40.** Teks lengkap disclaimer tidak muat 3–4 baris yang terbaca; di still, 5 baris menumpuk dan kecil. Isinya wajib (Kira B1) — tapi kalimatnya harus dipadatkan atau dipecah ke 2 beat, bukan dipaksa 5 baris.
4. **Seg04 V2 (Elaine Bromiley) 27,93 dtk — scene terpanjang.** Tetap hidup karena caption berganti + overlay redup + Tunas sit, tapi ini batas atas scene tunggal. Kalau ada scene 28 dtk lagi, harus ada perubahan visual di tengahnya (di sini tidak ada — cuma redup statis).
5. **Seg06 V1 ("tuduhan dan ajakan ketemu") tidak punya claim-id sendiri di ledger.** Isinya pelajaran umum, bukan klaim motif kasus — dan cross-check pagi mengonfirmasi motif fitnah/ajakan ketemu memang versi yang beredar, bukan kesimpulan penyidikan. Tidak ada yang salah faktual, tapi baris naskah yang tidak terikat claim-id adalah celah: lain kali tiap baris VO yang menyentuh fakta kasus harus punya f-id, atau ditandai eksplisit "pelajaran umum".
6. **Audio tidak pernah listening test manusia — masih.** QA melakukan transkripsi faster-whisper (V1 cocok eksak 236/282 = 83,7%, longgar 89,5%; V2 256/310 = 82,6%, longgar 90,6%; drift median 0,00 dtk; tidak ada kata konten hilang/ditambah) + pengukuran level. Itu verifikasi mesin, bukan telinga. Kata yang wajib Reisy dengar sebelum posting sudah dicatat QA (V1: "Malang"/"masuk angin"/"nggak"; V2: "Syed"/"Elaine Bromiley"/"2005").

---

## 2. Gambar

### Yang udah bagus
- Identitas Tunas konsisten; buku prop V1 tertutup→terbuka + balik halaman per poin; kotak hitam V2 tertutup→terbuka di seg03 (terverifikasi terbuka f1250, isi amber menyala, label BLACK BOX), buku kembali seg04 hal. 3.
- Celebrate V2 HANYA di penutup; scene Bromiley redup + Tunas sit tanpa celebrate — nada dijaga.
- Caption width-aware: generator di-upgrade (ukur tiap unit DejaVu Sans Bold 81pt, maks 950px) setelah cap 22 karakter terbukti tidak cukup ("memasang selang napas." 22 karakter = 1137px, nyaris sentuh tepi). Final: V1 113 unit, V2 138 unit, 0 unit >950px, maks 895px.
- Cover V1+V2 kedua video lolos uji 120px; frame sumber cover V2 (f1250/f3900) terverifikasi IDENTIK piksel (MSE 0,0000) setelah re-render perbaikan — cover tidak perlu dibuat ulang.
- Tagline buku V1 yang meluber ("BUKU • PIKIR • CERITA" keluar halaman kanan, font 16) diperbaiki ke font 13 dan terverifikasi muat.

### Kekurangan
1. **Daun Tunas nempel panel — KEEMPAT kalinya beruntun (karhutla, Alchemy, Same as Ever, kini Black Box scene hook).** R8.3 sudah ada sejak evaluasi 29 Nov, tapi render lane mengklaim "panel ~y470, daun ~y540 — bersih" berdasarkan pengukuran di scene yang SALAH (benar untuk scene lain, salah untuk hook). QA independen + koordinator menangkapnya dari still t=5/8/10 (daun kanan nempel tepi bawah panel "RUMAH SAKIT SALAH, DITUTUPIN", celah 0px). Perbaikan (mascotDy 42, anchor +45px, celah baru 48/37/31px di t=5/8/10, terburuk 31px di t=10,5–10,8) terverifikasi. Pelajaran: cek R8.3 harus PER SCENE dengan panel (ukur piksel tiap scene), bukan satu still per video. Aturan baru: still QA wajib mencakup tiap scene yang punya panel 2 baris.
2. **1 frame navy di tiap pergantian scene — kelima kalinya diterima.** Di dua video ini terkonfirmasi sebagai dark-dip (meanY 33–43, std 20+), bukan frame kosong — tapi tetap artefak transisi 18f yang sama di semua video. Layak diperbaiki sekali di template, bukan diterima per video.
3. **Paruh bawah frame lapang (~30% navy kosong).** Ada di semua scene dua video. Zona UI FB (bukan cacat), tapi komposisi "berat atas" makin terasa di video 138 dtk — penonton menatap ruang kosong sepertiga durasi lebih lama dari video 70 dtk. Layak diuji satu varian komposisi (maskot lebih besar/rendah) di video berikutnya.
4. **Motion blur masih di-skip** (R7.22, package belum terpasang) — utang yang sama sejak Alchemy.
5. **Beat label chip dimatikan di dua video (showLabel:false).** Keputusan benar (panel + counter sudah membawa info — pelajaran dari duplikasi label Alchemy Q-01), tapi artinya field label di data tidak lagi dipakai; draf berikutnya jangan lagi menulis label beat sebagai elemen layar.
6. **Kotak hitam menempati slot buku di seg03 V2.** Berdampingan akan tabrakan dengan maskot — keputusan layout yang benar, tapi kontinuitas prop jadi: buku hilang 1 scene lalu kembali. Diterima (buku kembali hal. 3), tapi pola "prop diganti sementara" harus dicatat di render-spec supaya QA tidak mengiranya hilang.

---

## 3. Copywriting (judul, cover, caption)

### Yang udah bagus
- Judul V1 50 karakter (DNA 43–50 ✓), title.py solo 80/100, paired V1/V2 84/100. Judul V2 46 karakter, solo 76/100, paired V2 80/100.
- Caption FB: V1 620 karakter (setelah perbaikan QA), V2 547 karakter; baris 1 bawa kata topik ("bullying" / "Black Box Thinking"); Triple Word Score 4/4 di dua video.
- Cover: V1 utama + V2 penantang di dua video; headline 0 kata sama dengan judul; sub bawa jangkar konteks (preseden Alchemy).
- Deskripsi YouTube 3 lapis + chapter dari timestamp ASLI words-f33.json (V1 8 chapter, V2 7 chapter, semua ≥10 dtk); V1 lapis 2 bawa eskalasi 2 Des 2026 + stempel "per 3 Desember 2026" + bahasa "sangkaan penyidik"; V2 lapis 2 bawa edisi Indonesia + slot affiliate [DITAHAN] yang kosong (tidak diisi link karangan).
- "Terbukti membunuh berencana" NOL kemunculan di semua artefak final (grep).

### Kekurangan
1. **Caption V1 620 karakter — di atas target ~550.** Penyebabnya kalimat disclaimer QA ("Identitas anak yang terlibat sengaja tidak ditampilkan.", +58 karakter termasuk pemisah paragraf). Diterima dengan sadar: eksplisit Kira > target panjang. Tapi pelajarannya: target caption harus sudah mengalokasikan ruang disclaimer sejak draf, bukan menempelkannya pasca-QA sampai jebol target.
2. **Judul V2 paired V1 cuma 66/100.** Headline cover V1 "GAGAL ITU DATA, BUKAN AIB" (5 kata) kena flag thumb-length title.py — tapi headline itu kalimat penutup verbatim yang dikunci tugas. Ketegangan antara skor title.py dan headline yang dikunci harus dicatat sebagai pengecualian, bukan diabaikan diam-diam (sudah dicatat di packaging — pertahankan pola ini).
3. **Judul V1 tanpa "lo" (R8.9).** Diterima (nada duka, "lo" tidak pantas) — pengecualian kedua setelah Same as Ever. Dua pengecualian beruntun berarti R8.9 perlu kualifikasi tertulis: "lo" default untuk judul non-duka; judul duka/topikal boleh tanpa "lo" dengan catatan.
4. **Judul tim vs judul final (V1).** Judul final Bedjo 51 karakter em-dash diubah koordinator jadi koma supaya 50 karakter — isi sama, tapi perubahan karakter di menit akhir harus dicatat (sudah dicatat di packaging — pertahankan).
5. **Cover V2 V1 ("DIAM JUGA IKUT ANDIL") lebih kuat di 120px daripada V1 utama** (font 156 vs 114) — sama seperti Alchemy (V2 terpilih atas V1). Rekomendasi tetap V1 (payoff + nada duka), tapi pola "penantang lebih kuat di feed kecil" berulang: uji 120px harus ikut menentukan rekomendasi utama, bukan cuma lolos/gagal.
6. **Deskripsi V1 berstempel waktu ("per 3 Desember 2026").** Benar dan jujur — tapi artinya deskripsi bisa basi di hari posting. Checklist sudah mewajibkan cek ulang berita Malang di hari posting; ini ketergantungan eksternal yang tidak boleh dilupakan (bukan kekurangan copywriting, tapi risiko operasional yang menempel di copy).

---

## 4. Materi (fakta, kutipan, angka)

### Yang udah bagus
- 0 klaim `unverified` di naskah dua video; 0 klaim yang dibuang pemeriksa fakta muncul di video.
- Cross-check kedua (file riset pagi 3 Des ~09:00 vs lane Riset/Fakta + sumber primer 3 Des): TIDAK ADA pertentangan di 8 poin terverifikasi + 3 item belum final + guardrail. Satu hal baru sejak file pagi (eskalasi sangkaan 2 Des) ditangkap lane dan masuk deskripsi — bukan VO — dengan bahasa yang benar.
- Aturan Kira menahan materi sensitif di hulu: nama lengkap korban (draf Rara), inisial + sekolah + detail grafis (laporan Bima) TIDAK PERNAH mencapai naskah/video.
- Angka V2 diverifikasi ke sumber primer (FAA/NTSB/ASN/House of Commons/Harmer): 10 meninggal (8 penumpang + 2 kru, bukan "10 penumpang"), 179 selamat (bukan ">150"), Elaine meninggal 11 April 2005 (13 hari kemudian), CHFG aktif sejak 2007, buku 10 Sep 2015 John Murray Press.
- Angka V1 diverifikasi ke rilis polisi + media arus utama (CNA, Tribrata Polda Jatim, Jawawa/Berita Prioritas/Informasi 3 Des); JPPI 109/121 + KPAI 12 kasus TIDAK dicampur (beda cakupan, keduanya tidak masuk VO); nomor hotline TIDAK dicantumkan (belum terverifikasi).

### Kekurangan
1. **Bed-bpm-log.md sempat salah tulis.** "Durasi > video, tanpa loop" untuk Black Box — salah, bed 96 dtk < video 138,5 dtk. Ditangkap lane Audio dan dikoreksi di CREDITS/handoff — tapi log yang ditulis dari asumsi, bukan dari durasi terukur, adalah cacat proses. Aturan: tiap baris log bed harus disertai durasi ffprobe, bukan perkiraan.
2. **BPM bed ambient dijangkar ke periodisitas sekunder.** V1: dominan 136,0, jangkar 92,3 (sekunder stabil). V2: dominan 67,1, jangkar 89,1 (sekunder stabil). Dokumentasinya jujur (bed-bpm-log.md + CREDITS) — tapi aturan "bed 88–96 BPM" untuk trek ambient praktis berarti "ada periodisitas stabil di rentang itu", bukan beat yang terdengar jelas. Kualifikasi ini harus masuk skill supaya lane berikutnya tidak mengarang BPM dominan.
3. **Klaim "sebagian" tidak ada di video — tapi ada di sekitarnya.** File riset pagi mencatat motif fitnah/ajakan ketemu sebagai "versi yang beredar" dan forensik sementara asfiksia; ledger membuang keduanya dari VO dengan benar. Namun seg06 V1 ("mulainya dari tuduhan dan ajakan ketemu") hidup di antara keduanya: pelajaran umum yang kebetulan cocok dengan versi yang beredar. Tidak salah faktual — tapi penonton bisa membacanya sebagai klaim motif kasus. Lain kali, baris VO yang bersinggungan dengan versi yang beredar harus diberi jarak eksplisit ("bukan cuma di kasus ini — di banyak kasus, polanya...") atau dihindari.
4. **Angka JPPI 109/121 + FSGI 90% berkelompok tidak masuk video — benar — tapi konteks bystander jadi tanpa angka.** Poin 3 V1 ("yang diam juga ikut andil") bersandar pada Latané & Darley 1968 + Hawkins/Pepler/Craig (85% saksi, 19% turun tangan — observasi SD Kanada, bukan data Indonesia). Keputusan tidak memakai angka di VO sudah benar; tapi pelajarannya: kalau satu-satunya angka pendukung adalah data asing 1997–2001, naskah harus mengandalkan logika + contoh, bukan otoritas angka (sudah dilakukan — pertahankan).
5. **Hitung cue JSON sempat salah di brief.** Brief audio menulis "tiap file JSON 9 entri" — faktanya 6 (V1) dan 7 (V2). Semua cue dipakai, tidak ada yang hilang — tapi brief yang tidak memverifikasi isi file adalah cacat koordinasi kecil. Lain kali: hitung isi file sebelum menulis brief.

## 5. Pola lintas video (yang paling penting buat video berikutnya)

| # | Pola | Muncul di | Akar | Aturan baru / perbaikan |
|---|------|-----------|------|--------------------------|
| 1 | Daun Tunas nempel panel | karhutla, Alchemy, Same as Ever, Black Box hook | Cek R8.3 diukur di satu scene, bukan per scene | R8.3 diperketat: still QA wajib tiap scene berpanel 2 baris, ukur piksel celah daun–panel (≥30px) |
| 2 | Klaim verifikasi audio dengan jendela kasar | Black Box (lubang 2 dtk disembunyikan rata-rata 5 dtk) | volumedetect jendela 5 dtk | Verifikasi audio wajib jendela 0,5 dtk di sekitar sambungan loop + jeda VO; bed dengan fade-out bawaan harus dipotong ekornya sebelum di-loop |
| 3 | Audio cuma diukur, tidak didengar | Semua video | QA audio = loudnorm/F0/onset/transkripsi | R8.6 — tetap utang; Reisy harus dengar sebelum posting (sudah di checklist) |
| 4 | 1 frame navy per transisi | Semua video (ke-5 kalinya) | Artefak transisi 18f di template | Perbaiki sekali di template, bukan diterima per video |
| 5 | Floor band ~30% kosong | Semua video | Komposisi berat atas | Uji satu varian komposisi (maskot lebih besar/rendah) di video berikutnya |
| 6 | Caption dihitung karakter, bukan lebar | Black Box ("memasang selang napas." 22 karakter = 1137px) | Cap karakter ≠ lebar render | Generator caption WAJIB width-aware (maks 950px) — sudah diterapkan di dua video ini; kunci di skill |
| 7 | Durasi meleset dari estimasi | Dua video ini (120,8/138,5 vs estimasi ±80) | Estimasi kata→durasi pakai perkiraan, bukan laju nyata | Estimasi wajib pakai 138 wpm (laju f33 terukur); draf di atas 300 kata = video >130 dtk |
| 8 | Bed ambient: BPM dominan di luar rentang | Dua video ini (136,0 / 67,1 dominan; 92,3 / 89,1 sekunder) | Aturan 88–96 BPM ditulis untuk trek berbeat | Kualifikasi skill: trek ambient boleh jangkar periodisitas sekunder yang stabil + dokumentasi jujur |
| 9 | Log ditulis dari asumsi, bukan ukuran | bed-bpm-log.md ("tanpa loop" yang salah) | Tidak ada ffprobe saat menulis log | Tiap baris log bed wajib sertakan durasi ffprobe |
| 10 | Gestur draf ≠ rig | Alchemy, Same as Ever (tetap; dua video ini bersih karena draf tidak menulis gestur spesifik) | Draf menulis gestur di luar pose rig | R8.4 — dua video ini bukti aturannya jalan kalau draf patuh; pertahankan |
| 11 | Klaim "sebagian" / versi beredar di sekitar naskah | Alchemy f-0008; kini seg06 V1 | Teks layar dicek ke draf, bukan ke ledger | R8.10 — tiap baris VO yang menyentuh fakta kasus wajib punya f-id atau label "pelajaran umum" |

## 6. Catatan dari video sebelumnya (tercatat, bukan dievaluasi ulang)

- **Alchemy + Same as Ever (29 Nov):** evaluasi 3 Des 2026 sudah mengunci R8.1–R8.12; pola 1, 3, 4, 5, 10 di atas adalah kelanjutannya — R8.3/R8.6/R8.2/R8.5 sudah jadi aturan tapi eksekusinya masih bocor di video ini (lihat §5 #1, #2, #6).
- **Shampoo Citra Ayu Bali (23 Nov):** harga Rp59.780 nempel di 3 tempat — pelajaran "harga jangan dibake ke VO/layar" TIDAK terulang di dua video ini (tidak ada harga di VO/layar; harga buku edisi Indonesia hanya di deskripsi V2, bukan di video).
- **Karhutla × Ostrom (21 Nov):** "angka yang tidak ada di ledger = tidak ada di video" — dipatuhi di dua video ini (0 klaim unverified di VO).

## 7. Yang jangan dirusak (tetap dipertahankan)

- Caption sync via Needleman-Wunsch + faster-whisper BASE (drift median 0,00 dtk; transkripsi longgar ~90%; sync spot-check 7/7 per video) — jangan ganti pipeline.
- Loudnorm −14 LUFS / TP ≤ −1 dBTP terukur identik di QA ulang + ukur ulang koordinator (V1 −14,18/−1,28; V2 −14,16/−1,17 pasca-perbaikan) — resep audio jalan.
- Fact ledger + pemeriksa fakta yang membuang klaim (V1: nama korban, inisial, sekolah, detail grafis, motif; V2: "dipuji", ">150 selamat", "Lahirlah CRM") — proses ini yang bikin 0 klaim salah lolos.
- Kira sensitivity gate untuk kasus anak (A1–A6/B1–B5 lolos penuh) — bekerja dari hulu (draf Rara + laporan Bima) sampai artefak final (grep NOL).
- Tes mata segar + 5-scan Kira + QA independen terpisah (R7.35) — yang menangkap F-1/F-2 setelah lane produksi mengklaim bersih.
- Siklus FIX→verifikasi mandiri koordinator (still dilihat, jendela halus diukur, loudnorm diukur ulang) — yang menutup 3 perbaikan tanpa sisa.
- Rotasi bed (Secret Garden TIDAK dipakai — dua bed Mixkit baru, lisensi didokumentasikan di CREDITS) — pertahankan rotasi.
- Enumerasi cuma di counter layar, tidak di VO — tetap.
