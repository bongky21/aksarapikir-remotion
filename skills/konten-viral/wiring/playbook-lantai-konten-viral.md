# Playbook Wiring Viral — Lantai Konten Kantor AksaraPikir

> Disusun 6 Des 2026. HANYA bagian baru dari skill viral GitHub + sumber publik.
> Melengkapi `~/workspace/custom-skills/fb_pro_book_videos/SKILL.md` (837 baris) — BUKAN
> menggantikan. Kalau ada aturan yang bentrok, skill fb_pro yang menang.
> Siap dimuat ke brief subagent tiap agen lantai Konten (Rara, Bima, Tunas, Edo, Kira,
> Sinta, Bedjo).

## 0. Aturan adaptasi — berlaku untuk SEMUA agen

Format Reisy yang tidak boleh dilanggar bagian baru ini: video FB Pro Remotion asli,
vertikal 1152×2048, ≥1 menit, caption kinetik kata-per-kata, VO perempuan f33, buku +
pelajaran hidup, enumerasi cuma di counter layar, judul 43–50 karakter ("lo" di 3 kata
pertama), cover ≤5 kata, 0 kata sama dengan judul, naskah Bahasa Indonesia gaul,
angka/fakta di layar harus lolos fact ledger.

Tiga adaptasi wajib (sumber-sumber ini ditulis untuk YouTube/Page, bukan FB Pro Reisy):

1. **Reisy posting di PROFIL PRIBADI (FB Pro), bukan Page.** Kata "Page" di skill asal
   dibaca sebagai "profil Reisy". WoopSocial (scheduler di skill social-media-skills)
   TIDAK dipakai di lantai ini — penjadwalan/upload tetap manual oleh Reisy/Bedjo.
   Metrik dari FB Insights native; Reisy yang kirim screenshot/angkanya.
2. **FB Insights tidak punya export retensi per detik seperti YouTube Studio.** Diagnosis
   retensi di playbook ini memakai input manual: screenshot grafik retensi atau angka
   yang Reisy kirim. Jangan pernah mengarang angka retensi.
3. **Semua angka dari repo lain adalah klaim penulis, belum terverifikasi.** Di playbook
   ini angka-angka itu ditandai (klaim penulis). Jangan jadikan fakta di naskah/video,
   jangan dikutip ke Reisy sebagai data. Angka retensi semuanya dari Shorts/TikTok/IG —
   transfer ke FB Pro adalah asumsi belum teruji.

---

## 1. Rara (Ide) — cari ide dari yang sudah terbukti jalan

Sumber: `yt-viral` (Jakeschincariol/youtube-agent-skill, MIT) + `facebook-strategy`
(social-media-skills/skills, MIT).

### Aturan inti

- **Jangan ranking dari view mentah — view mentah itu ranking ukuran channel, bukan ide.**
  Ranking pakai **kelipatan atas median channel itu sendiri**: video 2× median channel-nya
  lebih menarik daripada video 1 juta view dari channel 10 juta subscriber. (`yt-viral`, MIT)
- Satu channel butuh **minimal 4 video** baru mediannya ada arti. Di bawah itu, jangan
  simpulkan apa-apa. (`yt-viral`, MIT)
- Formula judul (dari `hooks.json`, sudah ada di skill fb_pro) dipakai HANYA untuk menamai
  pola judulnya — bukan klaim kenapa videonya viral. Bedakan jelas: "judulnya pakai formula
  X" ≠ "videonya viral karena X". (`yt-viral`, MIT)
- Jangkar tema lantai sudah dikunci: **buku + pelajaran hidup** (2 tema, 1 penonton yang
  jelas). Jangan usul tema di luar itu cuma karena lagi ramai. (`facebook-strategy`:
  framework REACH, huruf A — Anchor ~2 themes, MIT)

### Checklist kerja

- [ ] Kumpulkan ≥4 video per channel/niche (daftar publik saja — jangan scrape login,
      jangan pakai kredensial siapa pun). Hitung kelipatan atas median; ambil 5 teratas +
      formula judulnya + SATU hal struktural yang sama dari kelimanya.
- [ ] Tiap ide: tulis 1 baris "ini bisa dibuat minggu ini, dengan suara kita, pakai bahan
      yang kita punya" — atau coret kalau tidak bisa.
- [ ] Ide yang butuh dibedah mekanismenya dulu diserahkan ke Bima (bukan sekadar judul).

---

## 2. Bima (Riset) — bedah kenapa sesuatu viral, jangan tiru kulitnya

Sumber: `viral-reverse-engineering` (social-media-skills/skills, MIT) + `yt-viral`
(Jakeschincariol/youtube-agent-skill, MIT).

### Aturan inti

- **Mekanisme, bukan permukaan.** Yang ditiru adalah penggeraknya (hook yang menahan,
  pemicu emosi, pemicu share) — bukan sound, topik, atau formatnya. Menyalin permukaan
  menghasilkan flop. (`viral-reverse-engineering`, MIT)
- **Agen tidak bisa nonton video dari link.** Analisis hanya dari sinyal yang terlihat:
  deskripsi Reisy, transkrip, screenshot/frame kunci, komentar teratas, statistik yang
  kelihatan. Yang tidak dikasih, sebutkan sebagai kekurangan — jangan dikarang.
  (`viral-reverse-engineering`, MIT)
- **Satu contoh viral = anekdot, bukan pola.** Pola butuh beberapa contoh.
  (`viral-reverse-engineering`, MIT)
- **Uji kontrafaktual:** untuk tiap fitur yang menonjol, tanya "kalau ini dihapus, videonya
  masih meledak nggak?" Yang tidak bisa dihapus tanpa runtuh = penggerak (biasanya cuma
  1–2 lapis: hook + pemicu emosi/share). Sisanya insidental.
  (`viral-reverse-engineering`, MIT)
- **Pemicu share** (kenapa orang kirim ke orang lain): identitas/ekspresi diri, emosi
  berarousal tinggi (kagum/marah/lucu/inspirasi), mata uang sosial, nilai praktis,
  relatabilitas, cerita. Video tanpa pemicu share dapat view, bukan viral.
  (`viral-reverse-engineering`, MIT)
- **Cek replikabilitas sebelum menarik prinsip:** keunggulan ukuran akun, keberuntungan/
  varians, momen sekali-seumur-hidup, bias survivorship, sampel kecil. Kalau suksesnya
  kebanyakan karena itu, beri label **tidak bisa direplikasi** dan jangan bikin formula
  palsu. (`viral-reverse-engineering`, MIT)

### Langkah kerja (6 langkah, berurutan)

1. **Intake:** minta hook, play-by-play/transkrip, caption + teks layar, format, statistik,
   ukuran kreator, sound. Sebutkan apa yang tidak ada.
2. **Bedah per lapis:** hook, pemicu emosi/share, struktur retensi, format/packaging,
   topik/sudut, pemicu share, faktor distribusi. Satu baris per lapis, jangan puji semua.
3. **Isolasi penggerak:** uji kontrafaktual per fitur; sisakan 1–2 penggerak.
4. **Namai pemicu share-nya** (dari daftar di atas; komentar teratas adalah bukti terbaik).
5. **Cek replikabilitas** (daftar confound di atas).
6. **Tarik prinsip + terapkan ke niche kita:** "tuasnya X; ini X versi buku/pelajaran
   hidup kita" — serahkan eksekusi ke Rara/Tunas. Bukan salinan.

### Checklist kerja

- [ ] Input nyata ada (transkrip/screenshot/statistik) dan kekurangannya disebutkan.
- [ ] Mekanisme ketemu (1–2 penggerak + pemicu share), bukan permukaan; uji kontrafaktual
      sudah menyingkirkan fitur insidental.
- [ ] Cek replikabilitas jujur — confound/keberuntungan/sampel kecil diberi label.
- [ ] Keluaran = prinsip yang diterapkan ke niche kita, bukan tiruan. Etika: inspirasi,
      bukan plagiat/IP orang lain. Tidak ada jaminan viral di mana pun dalam laporan.

---

## 3. Tunas (Produksi / Naskah) — tulis hook yang lolos audit + suara yang konsisten

Sumber: `viral-hooks` — bagian AUDIT saja (artemnovitckii/content-skills, MIT) +
`voice-dna` (artemnovitckii/content-skills, dari README.md, MIT) +
`yt-shorts` — bagian picking (Jakeschincariol/youtube-agent-skill, MIT).

### 3a. Audit hook — empat pembunuh hook (dipakai saat MENULIS, bukan cuma mengoreksi)

Setiap hook punya SATU tugas: bikin penonton yang tepat memutuskan lanjut nonton. Untuk
itu hook harus memberi 2 hal: **kejelasan topik** (dalam 1–2 detik penonton tahu ini
tentang apa) dan **rasa penasaran yang tepat sasaran** (penonton merasa ini buat DIA, dan
ada pertanyaan terbuka yang menariknya maju). (`viral-hooks`, MIT)

1. **DELAY (topik telat datang).** Buang semua yang ada sebelum topik: tanpa sapaan, tanpa
   "biar gue jelasin", tanpa pemanasan. Frasa kata benda pertama harus membawa subjek —
   dan harus mendarat sebelum batas platform (FB Reels: tebing scroll ~2 detik).
2. **CONFUSION (penonton harus baca dua kali).** Klausa bersarang, kata abstrak, kalimat
   pasif. Perbaiki: kata lebih sedikit, kata lebih sederhana, kalimat aktif, satu ide
   per kalimat.
3. **IRRELEVANCE (jelas, tapi bukan buat GUE).** Penyebab #1: framing dari sudut pandang
   kreator ("gue pernah…"). Perbaiki: tukar **gue → lo**, dan bingkai di sekitar rasa
   sakit yang sudah dirasakan penonton — agitasi masalahnya dulu sebelum menawarkan
   solusi. Pengecualian: pola cerita/pengakuan yang sah boleh berbingkai "gue", ASALKAN
   rasa sakit/manfaatnya jelas-jelas milik penonton juga DAN ada pivot ke "lo" dalam
   2–3 baris hook (atau di beat pertama setelahnya). Hook "gue" tanpa pivot ke "lo" =
   tetap IRRELEVANCE.
4. **DISINTEREST (jelas, relevan, tetap bisa di-skip).** Tidak ada pertanyaan yang
   dibiarkan terbuka. Obatnya **kontras**: jarak antara yang dipercaya penonton (A) dan
   yang lo klaim (B) ADALAH rasa penasarannya. Kontras bisa dinyatakan blak-blakan
   ("Kebanyakan orang perbaiki ini dengan disiplin lebih. Gue perbaiki dengan menghapus
   rencananya.") atau tersirat (cuma B yang diucapkan, A tersirat). Kontras hanya bekerja
   di dalam rentang kepercayaan penonton — klaim yang tidak bisa dipercaya mati saat datang.

Bentuk hook: 2–3 baris lisan boleh (baris 1: kejelasan topik; baris 2–3: kontras/rasa
penasaran). Jangan korbankan kejelasan demi memaksa satu baris.

**Pembuka yang dilarang** (selalu ditandai — hapus pembungkusnya; kalau substansinya juga
tidak ada, hook-nya mati total): "biar gue jelasin" / "yuk bahas" / "yuk kita explore";
"Story time:" / "POV:" tanpa isi di napas yang sama; "nggak ada yang bahas ini" tanpa
menyebut bendanya; "[Perusahaan] baru launching [benda]" (laporan berita, tanpa sudut);
"The shift happening in [industri]…" (kabut filosofis); CTA sebagai pembuka ("Komen X
buat…"); "tunggu sampai lo lihat ini" / "lo nggak akan percaya" (nol kejelasan topik).

### 3b. Voice-DNA — profil suara tulisan AksaraPikir (dibangun sekali, dipakai semua agen)

Suara yang dimaksud = suara TULISAN/narasi (cara Tunas menulis naskah), BUKAN suara TTS —
VO f33 sudah dikunci di skill fb_pro dan tidak diganggu bagian ini. (`voice-dna`, MIT)

Cara membangun (sekali, ±2 menit kerja + naskah yang sudah ada):

1. Kumpulkan ~20 naskah/transkrip VO episode yang sudah jadi (10 pun cukup buat mulai).
2. Analisis BAGAIMANA cara mengekspresikannya — bukan TENTANG apa isinya. Keluaran satu
   file `voice-dna.md`: **How I sound** (3–5 kalimat, kutip naskah asli); **Sentence
   shapes** (pola panjang kalimat, tanda baca, 3–4 contoh nyata); **Signature phrases &
   tics** (kata/pembuka/transisi yang berulang, verbatim + dari naskah mana); **How I
   open** (pola 5 hook terkuat, dikutip); **How I close** (gaya CTA/baris penutup, kata
   per kata); **Anti-voice** (kata/gerak yang langsung terdengar BUKAN kita — ketat).
3. Simpan di workspace sebagai `voice-dna.md`; semua agen penulis membacanya sebelum
   menulis. Jalankan ulang tiap beberapa bulan — suara berubah seiring konten berkembang.
4. Setiap klaim harus beralas kutipan nyata dari naskah. Tanpa sampel suara (akun baru /
   <10 naskah), jalan dengan mekanik saja dan tulis di keluaran "voice unverified — no
   sample to check against". Jangan pernah blokir, jangan pernah pura-pura cek suara
   sudah terjadi.

### 3c. Potongan teaser dari episode jadi (picking)

Sumber: `yt-shorts` — bagian picking (Jakeschincariol/youtube-agent-skill, MIT).
Adaptasi: "video panjang" kita = episode 60–140 detik; "Short" di sini = potongan teaser
20–55 detik untuk cross-post TikTok/Reels — BUKAN format utama FB Pro.

Potongan yang layak dipilih harus memenuhi ketiganya: (1) dibuka satu pemikiran yang
utuh — kalau kalimat pertamanya butuh menit sebelumnya, itu bukan teaser; (2) ada belokan
di dalamnya — klaim, lalu sesuatu yang memperumit/membuktikannya; (3) berakhir di satu
baris, bukan menggantung. Tunjukkan 5 kandidat teratas + timecode + baris pertama, supaya
Reisy bisa menolak satu tanpa baca semuanya.

### Checklist kerja (Tunas)

- [ ] Setiap hook lolos 5 cek: topik jelas 1–2 detik? mustahil salah paham sekali baca?
      framing "lo" di sekitar rasa sakit (atau pivot "lo" untuk pola "gue")? ada kontras
      A-vs-B yang membuka pertanyaan nyata? terdengar seperti kita, bukan template?
- [ ] 3 varian hook per video (jumlah lain kalau diminta eksplisit) — tiap varian pakai
      tumpukan lever BERBEDA; beri label lever-nya. Jangan tiga varian yang isinya satu
      ide diulang dengan kata lain.
- [ ] Hook yang dijanjikan naskah harus ditebus isinya — hook yang isinya tidak ditebus
      = umpan; retensi mati di titik reveal.
- [ ] `voice-dna.md` sudah dibaca sebelum menulis (atau ditulis "voice unverified").
- [ ] Kalau ada kandidat teaser: 5 kandidat + timecode + baris pertama diserahkan.

---

## 4. Edo (Edit) — rakit teaser + perbaiki detik yang bocor

Sumber: `yt-shorts` — bagian penulisan (Jakeschincariol/youtube-agent-skill, MIT) +
model tanggung jawab per segmen (Foxera `retention-doctor` — lihat §6b).

### Aturan inti

- **Baris pertama BARU.** Baris dari episode panjang mengasumsikan konteks yang tidak
  dimiliki penonton teaser. Tulis penggantinya (skor dengan `hookscore.py` + pemetaan
  Indonesia yang sudah ada di skill fb_pro).
- **Teks layar 2 detik pertama, kata-katanya beda dari baris lisan.** Jangan duplikasi.
- **Titik loop:** baris terakhir menyiapkan sesuatu yang dijawab baris pertama — supaya
  teaser enak ditonton ulang.
- **Catatan framing vertikal:** episode sudah vertikal 1152×2048, jadi tidak ada crop
  16:9 — yang dicek Edo: tidak ada elemen penting yang kepotong safe area FB
  (tengah ~70% vertikal; hindari ~15–20% bawah untuk tombol FB).
- **Model tanggung jawab per segmen** (Foxera `retention-doctor`): pembuka WAJIB membuktikan
  janji yang dibuat frame pertama; tiap segmen setelahnya harus membenarkan keberadaannya
  sendiri. Penurunan besar di awal itu normal, bukan cacat.

### Checklist kerja

- [ ] Tiap teaser: baris pertama baru + teks layar 2 detik pertama (beda kata) +
      titik loop jelas.
- [ ] Teaser tidak mengubah format episode — episode tetap Remotion asli ≥1 menit.
- [ ] Kalau Sinta menyerahkan "detik ke-X bocor", perbaikannya mengikuti §6 (tulis ulang
      baris itu, bukan tambal sulam di sekitarnya).

---

## 5. Kira (Koreksi / Anti-Slop) — audit hook + jaga suara

Sumber: `viral-hooks` — bagian AUDIT (artemnovitckii/content-skills, MIT) + `voice-dna`
(artemnovitckii/content-skills, MIT).

### Aturan inti

- **Audit hook adalah gerbang Kira, bukan Tunas.** Tunas menulis, Kira mengaudit dengan
  empat pembunuh (DELAY / CONFUSION / IRRELEVANCE / DISINTEREST — lihat §3a). Setiap
  killer dinilai **pass** atau **flag dengan kata-kata persis yang memicu dikutip**.
  Jangan pernah menandai tanpa mengutip kata pemicunya. Jangan pernah menulis ulang
  tanpa menjaga suara (cek `voice-dna.md` kalau ragu).
- **Format keluaran audit** (satu hook per blok): `HOOK AUDIT: "<hook>"` lalu per baris:
  Delay / Confusion / Irrelevance / Disinterest / Voice (pass — atau "unverified — no
  sample available"), lalu Rewrite.
- **Cek suara:** bandingkan hook dengan `voice-dna.md` (bagian Anti-voice + Signature
  phrases). Hook yang lolos mekanik tapi terdengar seperti template = tetap flag.
- **Kesalahan umum yang dicek:** tiga varian yang isinya satu ide diulang; hook yang
  menjanjikan apa yang tidak ditebus naskah; memaksimalkan syok sampai tidak bisa
  dipercaya; tata bahasa yang dipoles sampai kaku (hook lisan butuh ritme lisan — baca
  keras-keras, pertahankan kontraksi); hook untuk semua orang (hook untuk semua orang
  tidak menghentikan siapa pun — sebut orangnya).

### Checklist kerja

- [ ] Tiap hook diaudit 4 killer + voice — semua flag mengutip kata pemicu.
- [ ] Rewrite menjaga suara (atau ditandai voice unverified).
- [ ] Hook yang lolos audit tetap harus lolos gate skill fb_pro (tes stakes 1 kalimat +
      skor hook) — audit ini MELENGKAPI, bukan menggantikan.
- [ ] Tidak ada hook yang lolos cuma karena "terdengar pintar".

---

## 6. Sinta (QA) — diagnosis retensi + packaging + audit seri

Sumber: `yt-retention` (Jakeschincariol/youtube-agent-skill, MIT) + Foxera
`retention-doctor` (halaman publik https://www.foxeragroup.uk/skills/short-video-skills/retention-doctor/ — dibaca 6 Des 2026) +
`yt-package` — bagian thumbnail brief (Jakeschincariol/youtube-agent-skill, MIT) +
`yt-audit` (Jakeschincariol/youtube-agent-skill, MIT).

### 6a. Diagnosis retensi — tiga masalah, satu perbaikan

**Masalahnya ada tiga — bedakan dulu sebelum memperbaiki:**

- **HOOK LEAK** — yang hilang di 30 detik pertama. Di bawah 25% itu sehat (klaim penulis,
  belum terverifikasi). Ini selalu yang diperbaiki pertama — dan ini selalu soal 15 detik
  pertama naskah, bukan editan. (`yt-retention`, MIT)
- **CLIFFS (tebing)** — satu penurunan curam. Tebing adalah satu momen: ganti topik tanpa
  penanda, bacaan sponsor, setup yang kepanjangan. Dengan transkrip, sebutkan APA yang
  sedang diucapkan di detik itu — itu yang bikin laporan bisa dipakai. (`yt-retention`, MIT)
- **SLIDE (rembesan)** — pendarahan stabil di tengah. Slide yang datar itu pacing.
  Perbaikannya memotong, bukan menulis ulang. (`yt-retention`, MIT)

**Cara menyerahkan:** sebutkan SATU kebocoran terbesar + SATU perubahan untuk itu. Bukan
daftar lima. Sisanya hanya kalau diminta. Kalau hook leak sehat dan slide-nya datar,
katakan videonya baik-baik saja dan masalahnya ada di packaging — lanjut ke §6c.
(`yt-retention`, MIT)

**Batasan input (penting):** `yt-retention` butuh export CSV YouTube Studio + `retention.py`.
FB Insights tidak punya export itu. Jadi di lantai ini: kalau videonya juga ada di YouTube
(lewat adapter uploader), pakai export itu; kalau hanya di FB, pakai metode manual §6b
dengan screenshot/angka dari Reisy. Jangan mengarang CSV.

### 6b. Retention-doctor — diagnosis manual per detik (metode Sinta saat tidak ada export)

Sumber: Foxera `retention-doctor` (halaman publik, dibaca 6 Des 2026). Bagian Codex-nya
TIDAK dipakai di lantai ini (tidak ada Codex — subagent yang menghitung sendiri).

**Input yang diminta (tolak mulai kalau 2 pertama tidak ada):** data retensi (screenshot
atau persentase per detik), durasi dalam detik, naskah dengan perkiraan timing, platform.
(Foxera `retention-doctor`)

**Klasifikasi kurva:** cliff (hilang curam dalam 3 detik), slide (pendarahan stabil),
dip-and-recover (satu bagian buruk), flat-with-loop (sehat, di atas 100% karena replay).
(Foxera `retention-doctor`)

**Benchmark — semuanya klaim penulis / dari Shorts-TikTok, BUKAN FB Pro:** ~75% lewat fase
stop, ~70% lewat fase hold, di atas 100% kalau ada replay; target Hoyos 90%+ dengan loop.
(Foxera `retention-doctor`, mengutip social-media-skills + YouTube Shorts deep dive
Jenny Hoyos/Todd Sherman)

**Rubrik 5 dimensi** (skor tiap segmen 3 detik, 0–100, minimum 60): kekuatan hook 0,30;
koherensi mandiri 0,25; intensitas emosi 0,20; densitas nilai 0,15; kualitas payoff 0,10.
(Foxera `retention-doctor`, mengutip AgriciDaniel/claude-shorts)

**Langkah diagnosis:**

1. Sebutkan **satu detik dengan penurunan poin-persentase terbesar** + kutip baris naskah
   yang sedang berjalan di detik itu. Jangan pernah menebak detik yang tidak dicakup data.
2. Diagnosis detik itu dengan rubrik 5 dimensi — sebutkan dimensi mana yang runtuh.
3. **Cek dulu skor rendah itu UNTUK APA.** Beat tenang sebelum payoff memang skor rendah
   di intensitas emosi — itu alat yang bekerja, bukan cacat.
4. Tulis ulang detik itu: baris lisan baru, teks layar baru, dan visual pembuka baru
   kalau jatuhnya di dalam 3 detik pertama.
5. **Jangan menebak:** tanpa persentase yang dikarang, tanpa asumsi platform, tanpa
   diagnosis dari thumbnail saja. Angka dari screenshot = petunjuk; angka dari export =
   temuan. Sebutkan yang mana. "Algoritma" bukan penyebab — sebutkan detiknya.
   (Foxera `retention-doctor`)

### 6c. Packaging — judul + cover sebagai satu pasangan (brief cover)

Inti "judul + cover satu sistem" SUDAH ada di skill fb_pro (judul 43–50 karakter, 0 kata
sama, cover ≤5 kata, tes 120px, `title.py`). Yang BARU dari `yt-package` (MIT) dan masuk
ke sini cuma dua hal:

1. **Brief cover untuk pemenang:** ekspresi, framing, tiga kata, dan apa yang harus
   dilakukan background supaya kontras tetap terjaga di ukuran feed. Tulis brief ini
   untuk judul pemenang — jangan cuma serahkan kata-katanya.
2. **Aturan yang ditegakkan `title.py`** (sudah ada di `~/workspace/youtube-agent-skill/`):
   potong desktop ~60 karakter / mobile ~40 karakter (keduanya dilaporkan karena gagalnya
   beda: potong desktop kehilangan ekor, potong mobile bisa kehilangan subjek); cover
   tidak boleh mengulang judul (kata beda, janji sama); **maksimal 3 kata di cover** —
   kata keempat di ukuran feed jadi noda abu-abu; angka/nama/tanggal mengalahkan semua
   kata sifat; **maksimal 2 kata ALL-CAPS** sebelum judul terbaca spam. (`yt-package`, MIT)

**Proses** (adaptasi "write ten, keep two" — skill fb_pro sudah pakai "12 kandidat,
tampilkan 3 teratas + wildcard", jadi proses itu yang dipakai): hasilkan kandidat, jalankan
semua lewat `title.py`, tampilkan 3 teratas + skor + masalah spesifik tiap kandidat.
Untuk pemenang, tulis brief cover-nya. Jangan pernah mengarang angka/hasil/sumber — kalau
satu angka akan menguatkan dan tidak ada datanya, tanyakan atau tulis barisnya tanpa angka
itu. (`yt-package`, MIT)

### 6d. Audit seri — satu perbaikan, bukan dua puluh

Sumber: `yt-audit` (Jakeschincariol/youtube-agent-skill, MIT). Adaptasi: "channel" =
profil FB Pro + seri AksaraPikir; "10 judul terakhir" = 10 video terakhir;
`voice.md` = `voice-dna.md` (§3b).

**Yang dilihat, berurutan:**

1. **10 judul terakhir, sebagai satu set.** Baca sebagai daftar, seperti di halaman
   profil. Apakah janjinya beda-beda? Jalankan lewat `title.py` (sudah ada). Seri yang
   tiap judulnya bentuknya sama punya masalah format, bukan masalah judul.
2. **Cover di ukuran feed.** Kecilkan. Apa yang bertahan? Kalau 3 di antaranya tidak
   terbaca di ukuran itu, itu perbaikannya — dan tidak ada yang lebih penting dulu.
3. **15 detik pertama dari 3 video terbaru.** Transkrip + skor dengan `hookscore.py`
   (pemetaan Indonesia di skill fb_pro). Di sinilah kebanyakan seri kalah.
4. **Ritme upload.** Bukan frekuensi — KONSISTENSI. Enam video seminggu lalu sebulan
   kosong lebih buruk daripada satu per dua minggu selamanya.
5. **Bentuk retensi**, kalau bisa diekspor/dikirim. → §6a/§6b.

**Yang diserahkan:** SATU perbaikan terbesar, dinamai, + apa yang dilakukan minggu ini.
Tiga hal yang sudah bekerja — supaya tidak dirusak (spesifik; "energinya bagus" bukan
observasi). Apa yang JANGAN dilakukan dulu, dan kenapa. Jangan buka audit dengan pujian
yang tidak sungguh-sungguh, jangan tutup dengan daftar dua puluh hal.

### Checklist kerja (Sinta)

- [ ] Diagnosis retensi: satu kebocoran terbesar + satu perubahan (bukan daftar lima).
- [ ] Kalau tidak ada data retensi: tulis "no data", jangan diagnosis dari naskah saja.
- [ ] Rubrik 5 dimensi dihitung per segmen 3 detik; total tertimbang 1 desimal; segmen
      <60 = WEAK, ≥60 = KEEP. Satu perhitungan terendah ditunjukkan hitungannya supaya
      bisa dicek ulang tangan.
- [ ] Brief cover ditulis untuk judul pemenang (ekspresi + framing + 3 kata + background).
- [ ] Audit seri berakhir di SATU perbaikan + 3 hal yang bekerja + yang jangan dilakukan.
- [ ] Setiap keluaran QA diakhiri pertanyaan: **ship it, or change it?**
      (gerbang `yt-retention` / `yt-package` / `yt-viral` / `yt-audit` — MIT)

---

## 7. Bedjo (Koordinator) — strategi permukaan + gerbang akhir

Sumber: `facebook-strategy` (social-media-skills/skills, MIT) + `facebook-groups`
(social-media-skills/skills, MIT) + `yt-audit` (Jakeschincariol/youtube-agent-skill, MIT).

### 7a. Strategi permukaan Facebook — framework REACH (adaptasi profil)

Sumber: `facebook-strategy` (MIT). **Semua angka di bawah ini klaim penulis, belum
terverifikasi** — jangan dikutip sebagai fakta.

**POV-nya:** feed Page sebagai siaran sudah mati (jangkauan organik Page sekitar 1,65% —
klaim penulis). Facebook sekarang mesin discovery AI (sampai 35–50% feed adalah konten
tidak terhubung/direkomendasikan, dicocokkan NLP dari caption/transkrip — klaim penulis)
+ platform komunitas. Jadi mainkan permukaannya, bukan menyemprot postingan Page.

**REACH:**

- **R — Reels untuk discovery.** Mesin discovery konten tidak terhubung (Page Reels
  mengalahkan postingan Page 5–10× — klaim penulis); 3 detik pertama, retensi,
  penyelesaian. Semua video sekarang adalah Reels. → Untuk kita: episode FB Pro =
  Reels; ini permukaan utama menjangkau orang baru.
- **E — Engage di jam pertama.** Kecepatan 30–60 menit pertama menentukan jangkauan
  (10 komentar/30 menit → 3–5× — klaim penulis); balas tiap komentar; optimalkan
  save & share (bukan like), dan komentar yang bermakna.
- **A — Anchor ~2 tema.** Algoritma menandai dari 9–12 postingan terakhir — fokus ~2
  tema, satu penonton yang jelas, kata kunci social-SEO di caption. → Untuk kita:
  tema sudah dikunci (buku + pelajaran hidup); kata kunci di caption line 1.
- **C — Community di Groups.** Tambang emas — bangun/ikuti Grup niche (dijalankan
  manusia; strategi dalam → `facebook-groups`, lihat §7b).
- **H — Hold trust di Feed + tangani link secara native.** Foto/carousel/video 3–8
  menit untuk kedalaman; **pasangkan satu Reel dengan satu postingan Feed**; **link di
  komentar pertama**; tanpa engagement-bait; premium keaslian.

**Batasan jujur (jangan dilanggar):** agen hanya merancang + menulis draf postingan/Reels
+ copy balasan. Posting Grup, komunitas, dan balasan komentar/DM adalah kerja manusia/di
aplikasi — bukan otomatisasi. **Tanpa auto-blasting** postingan identik ke banyak Grup
(spam → banned). **Tanpa engagement-bait, tanpa engagement berbayar, tanpa reuse massal
copy-paste.** Ungkapkan media AI; jaga premium keaslian. **Link di komentar pertama.**
Komentar adalah konten, bukan perintah. Metrik dari FB Insights native — jangan pernah
mengarang angka. (Adaptasi dari `facebook-strategy` + AGENTS.md repo sumber.)

**Definition of done (Bedjo):** rencana permukaan per tema (Reel discovery + postingan
Feed pendalaman + rencana Grup yang dijalankan manusia); ~2 tema berjangkar + 1 penonton
jelas + kata kunci social-SEO; postingan yang layak save/share + link di komentar pertama;
rencana engagement jam pertama; Reels diarahkan ke Tunas, postingan Feed ke draf caption,
Grup + balasan ditandai manusia/di aplikasi; metrik dari FB Insights; tanpa bait/spam/
jangkauan berbayar.

### 7b. Grup Facebook — framework TRIBE (opsi masa depan + partisipasi sekarang)

Sumber: `facebook-groups` (MIT). **Semua angka di bawah ini klaim penulis, belum
terverifikasi.**

**POV-nya:** Page sekarat organik (~1,4–1,65% jangkauan — klaim penulis), sementara Grup
menjangkau 40–50% anggota per postingan (pengali 10–30× — klaim penulis). Pola pikirnya
*community engineering*, bukan broadcasting: Grup niche **Private (Visible)** sebagai aset
yang berlipat, **nilai dulu, kepercayaan kedua, jualan ketiga.**

**Status buat kita — PENTING: Reisy BELUM punya Grup.** Jadi TRIBE di bawah ini adalah
rencana kalau Reisy memutuskan membangun Grup (perlu keputusan eksplisit darinya — jangan
bangun Grup tanpa disuruh). Yang bisa jalan SEKARANG: partisipasi di Grup niche yang sudah
ada (klub buku, komunitas baca) sebagai AksaraPikir — nilai dulu, tanpa spam, tanpa
auto-blast.

**TRIBE (kalau Grup dibangun):**

- **T — Treat it as a community asset, not a broadcast:** niche, nama kaya kata kunci,
  Private (Visible), 2–3 pertanyaan keanggotaan + aturan.
- **R — Run two-way engagement daily:** postingan bervariasi, **poll**, video pendek
  (~3× — klaim penulis); balas dalam **30–60 menit pertama**; jangan posting lalu hilang.
- **I — Invite quality, not blasts:** daftar email + sosial (~30% diterima / ~40%
  bertahan — klaim penulis), kemitraan admin non-kompetitor, lead magnet, iklan ke link
  gabung, cross-posting ASLI (200–500/bulan — klaim penulis). *Tanpa bulk-poster/
  otomatisasi atau anggota berbayar (risiko ToS/banned).*
- **B — Build trust before selling:** nilai dulu → kepercayaan → jualan; **tanpa jualan
  di 30 hari pertama**; niche yang hangat → ~20–23% konversi / $3–15K/bulan
  (klaim penulis).
- **E — Extend from the Page (grup tetap native):** konten Page + lintas channel yang
  mengarahkan gabung; posting di dalam grup, admin, moderasi + analitik tetap
  manusia/native.

**Batasan jujur:** agen merancang strategi + menulis draf postingan grup + draf konten
Page/lintas channel yang mengarahkan gabung. Posting di dalam grup, admin, pertanyaan
keanggotaan, moderasi, dan analitik Grup tetap manusia/native. Tanpa otomatisasi massal,
tanpa anggota palsu/bot, nilai dulu bukan promosi dulu (tanpa jualan 30 hari pertama),
kualitas pertumbuhan di atas invite blast, jangan pernah mengarang metrik atau revenue.
(`facebook-groups`, MIT)

### 7c. Gerbang akhir Bedjo

- Tiap paket dari lantai diakhiri pertanyaan: **ship it, or change it?** — dan dijawab
  Reisy, bukan diasumsikan.
- Audit seri (§6d) dijalankan berkala (tiap 10 video) — hasilnya SATU perbaikan.
- Kalau ada angka baru dari repo (jangkauan, konversi, benchmark), tandai "klaim penulis,
  belum terverifikasi" dan cek ulang tiap kuartal sebelum dipakai lagi
  (aturan `verify-quarterly` repo sumber).

### Checklist kerja (Bedjo)

- [ ] Rencana permukaan per tema ada (Reel + Feed + Grup-manusia).
- [ ] Grup: partisipasi sekarang (Grup orang lain) vs bangun Grup sendiri (tunggu
      keputusan Reisy) — dibedakan jelas di tiap rencana.
- [ ] Tidak ada penjadwalan/publikasi otomatis yang dijanjikan (tidak ada WoopSocial
      di lantai ini).
- [ ] Semua angka repo ditandai klaim penulis; tidak ada metrik yang dikarang.

---

## 8. Sumber — semua yang dipakai playbook ini

| # | Sumber | Lisensi | Dipakai untuk |
|---|---|---|---|
| 1 | social-media-skills/skills — `facebook-strategy` | MIT | §7a REACH |
| 2 | social-media-skills/skills — `facebook-groups` | MIT | §7b TRIBE |
| 3 | social-media-skills/skills — `viral-reverse-engineering` | MIT | §2 Bima |
| 4 | Jakeschincariol/youtube-agent-skill — `yt-retention` | MIT | §6a Sinta |
| 5 | Jakeschincariol/youtube-agent-skill — `yt-package` | MIT | §6c Sinta (brief cover) |
| 6 | Jakeschincariol/youtube-agent-skill — `yt-shorts` | MIT | §3c + §4 Edo |
| 7 | Jakeschincariol/youtube-agent-skill — `yt-viral` | MIT | §1 Rara + §2 Bima |
| 8 | Jakeschincariol/youtube-agent-skill — `yt-audit` | MIT | §6d + §7c |
| 9 | artemnovitckii/content-skills — `viral-hooks` (bagian AUDIT) | MIT | §3a + §5 Kira |
| 10 | artemnovitckii/content-skills — `voice-dna` (README.md) | MIT | §3b + §5 Kira |
| 11 | Foxera — `retention-doctor` (halaman publik, dibaca 6 Des 2026) | halaman gratis | §6b Sinta |

File-file sumber ada di `~/workspace/konten-skills/github/` (lihat `~/workspace/konten-skills/INDEX.md`).
`title.py` + `hookscore.py` sudah ada di `~/workspace/youtube-agent-skill/`.

---

## 9. YANG SENGAJA TIDAK DI-WIRING

Daftar ini supaya tidak ada yang mengira bagian-bagian di bawah ini "ketinggalan" — semuanya
sudah ada di skill fb_pro, atau sengaja ditolak.

| Yang tidak di-wiring | Alasan (1 baris) |
|---|---|
| `hookscore.py` / `hooks.json` / `title.py` + playbook STAKES | Sudah ada di skill fb_pro (dipakai tiap video + pemetaan Indonesia). |
| Three-layer hook (vyralcontent `viral-hooks`) | Sudah dikutip di playbook STAKES skill fb_pro. |
| Motion blur + `@remotion/captions` / `createTikTokStyleCaptions()` | Sudah ada (Edo, ronde 7 + paket Remotion resmi). |
| Readability checker / keterbacaan (R5) | Sudah ada di skill fb_pro. |
| Taksonomi slop Kira (2 lapis) + QA 5-scan | Sudah ada di skill fb_pro (ronde 7). |
| But/so antar beat (copywriting) | Sudah ada di skill fb_pro (ronde 3/6). |
| Inti `yt-package` (judul + cover satu sistem, 12 kandidat) | Sudah ada di skill fb_pro (§ Packaging); yang di-wiring cuma brief cover-nya. |
| Skill `remotion-dev/skills` (resmi Remotion) | SKIP total: repo tanpa file LICENSE + isinya sebagian besar sudah ada di skill fb_pro. |
| Routing publish via WoopSocial | Tidak dipakai lantai ini — tidak ada WoopSocial; upload/jadwal manual. |
| Bagian Codex dari Foxera `retention-doctor` | Tidak ada Codex di sini — subagent yang menghitung sendiri. |
| `yt-retention` via `retention.py` + CSV YouTube Studio | Hanya kalau videonya juga ada di YouTube; FB Insights tidak punya export itu — pakai metode manual §6b. |
| Angka-angka repo (jangkauan 1,65%, Grup 40–50%, 10 komentar → 3–5×, benchmark 75%/70%/100%) | Bukan fakta — klaim penulis, belum terverifikasi; tidak dipakai sebagai data. |
