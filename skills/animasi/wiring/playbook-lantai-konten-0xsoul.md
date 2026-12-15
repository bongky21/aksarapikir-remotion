# Playbook Wiring 0xsoul — Animasi + Motion buat Lantai Konten

> Disusun 7 Des 2026, dari 5 skill animasi post X @0xsoul yang disetujui Reisy
> ("Ya, wiring top 5-nya", 09:38 WIB) + pelajaran Fable 5.2 (tool-nya TIDAK dipakai
> — tidak ada akses Claude/budget).
> Melengkapi `~/workspace/custom-skills/fb_pro_book_videos/SKILL.md` dan
> `~/workspace/konten-skills/wiring/playbook-lantai-konten-viral.md` (543 baris) dan
> `~/workspace/skill-skyzee/wiring/playbook-skyzee-wiring.md` (716 baris) — BUKAN
> menggantikan. Kalau ada aturan yang bentrok, skill fb_pro yang menang.
> Siap dimuat ke brief subagent tiap agen lantai Konten (Rara, Bima, Tunas, Edo, Kira,
> Sinta, Bedjo).

## 0. Aturan adaptasi — berlaku untuk SEMUA agen

Format Reisy yang tidak boleh dilanggar bagian baru ini: video FB Pro Remotion asli,
vertikal 1152×2048, ≥1 menit, caption kinetik kata-per-kata, VO perempuan f33, buku +
pelajaran hidup, enumerasi cuma di counter layar, judul 43–50 karakter ("lo" di 3 kata
pertama), cover ≤5 kata, 0 kata sama dengan judul, naskah Bahasa Indonesia gaul,
angka/fakta di layar harus lolos fact ledger.

Lima adaptasi wajib (skill-skill ini ditulis untuk reel Inggris / demo 10 detik /
engine lain, bukan FB Pro Reisy):

1. **Bahasa Indonesia gaul + VO f33 + caption kinetik tetap jalan.** Skill asal
   berbahasa Inggris dan sebagian tanpa caption sama sekali (`claude-animated-shorts`
   English-only, tanpa caption di video) — adaptasi berarti: dunianya + formulanya
   dipakai, VO Indonesia + caption kata-per-kata tetap jalan. Voice gratis
   Kokoro/Parakeet dari `claude-animation-skills` TIDAK diadopsi (kita sudah kunci
   TTS f33 + faster-whisper Needleman-Wunsch alignment — lebih baik).
2. **fb_pro menang kalau bentrok.** Enam bentrokan sudah diputuskan (lihat juga §9):
   - Enumerasi hanya di counter layar, tidak pernah di VO (aturan yang dikunci).
   - Motion blur / prinsip motion R1–R12 fb_pro tetap berlaku; rossark MENAMBAH
     lapis akting karakter, bukan mengganti.
   - Satu motion per shot (Fable) selaras dengan pacing fb_pro — bukan aturan baru
     yang bertabrakan.
   - SFX harus CC0 asli, jangan sintetis — audio sintetis `mg-styles-15`
     (103 sampel instrumen) dan SFX sintetis `claude-animated-shorts` TIDAK
     diadopsi.
   - Gaya brand TERKUNCI (flat editorial navy/cream/amber/sage, lihat playbook
     Skyzee §3). Pustaka gaya baru (`mg-styles-15`, 32 gaya `anidoodle`) =
     eksperimen, bukan pengganti.
   - Renderer tetap Remotion. Engine lain (`zach-d-films` three.js + headless
     Chrome, `claude-animated-shorts` three.js di Remotion, engine `anidoodle`,
     HyperFrames) = eksperimen terpisah, bukan migrasi pipeline.
3. **Semua angka dari repo lain adalah klaim penulis, belum terverifikasi.** Di playbook
   ini angka-angka itu ditandai (klaim penulis). Jangan jadikan fakta di naskah/video,
   jangan dikutip ke Reisy sebagai data. Contoh: "60fps" di deskripsi post @0xsoul
   untuk rossark (render kita 30fps — gerakan cepat butuh min ~100 ms supaya tidak
   flicker di 30fps); skor juri `mg-styles-15` 7,57–8,21/10 (klaim penulis); "496
   not / 24 follow-up" film *Encore* Fable (klaim kreator); "200.000 video viral"
   (klaim penulis, sudah dicatat di playbook viral).
4. **Jangan salin verbatim dari skill tanpa LICENSE atau yang tidak di-clone penuh.**
   `mg-styles-15` di sini hanya sparse checkout markdown + LICENSE (464 KB; demo +
   source 557 MB tidak di-clone). Playbook ini menulis ULANG mekaniknya dalam Bahasa
   Indonesia + adaptasi, bukan menyalin teksnya. Atribusi MIT/Apache-2.0 dicatat di §8.
   Skill `remotion-skills` tanpa LICENSE tidak dipakai sama sekali (lihat §9).
5. **Jangan jalankan skrip repo tanpa review.** Folder clone `~/workspace/skill-0xsoul/`
   tidak diolah dengan shell/git (aturan keras pasca-Skyzee, execution-risk) — baca
   file biasa saja. Setup script (`install.sh`, `setup.sh`, `setup.ps1`), tool
   Python (`track_edges.py`, `sample_colors.py`, `gate.mjs`, `ship.mjs`) dan
   engine apa pun TIDAK dijalankan di playbook ini; yang dipakai adalah
   METODENYA (angka + langkah), diterjemahkan ke tool yang sudah ada di sini
   (ffmpeg, ffprobe, Remotion, PIL).

---

## 1. Rara (Ide) — story beats + format baru + uji kecocokan topik

Sumber: struktur 20 bagian Fable 5.2 (@seeconvm, via playbook @flxrnc — tool Fable
TIDAK dipakai, strukturnya saja) + formula cerita `claude-animated-shorts`
(mromidev, MIT) + pustaka gaya `mg-styles-15` (Vincentwei1021, MIT, sebagai
inspirasi visual — bukan keputusan Rara).

### 1a. Story beats sebagai tahap ide (Fable)

Alur kerja Fable yang diambil pelajarannya: **story beats → treatment → shot list →
prompt → character lock → motion → audio → trailer/teaser → export → review**.
Sebagian besar sudah ada di workflow kantor; yang BARU di sini adalah penamaan
eksplisit dua tahap:

- **Story beats (Rara):** sebelum treatment, tulis 5–8 beat cerita dalam 1 baris
  per beat (hook → setting → eskalasi → snap → penjelasan → konsekuensi → twist).
  Kalau beat-nya tidak bisa ditulis dalam 1 baris, idenya belum matang — jangan
  lempar ke Bima dulu.
- **Character lock (Tunas, §3):** karakter yang muncul di video dikunci SEBELUM
  motion ditulis (Tunas/Blazer B sudah dikunci; karakter baru harus lewat
  "prove the look on ONE still", lihat §3e).

### 1b. Formula cerita short 55–70 detik (claude-animated-shorts)

Format BARU di samping Remotion asli — short cerita sejarah/sains dengan fakta
absurd + analogi fisika sehari-hari. Formula beat-nya (dari short "The Bridge That
Fell for a Song", 67 dtk):

1. **Hook:** fakta absurd dalam 1 baris.
2. **Setting:** tahun, tempat, kebanggaan.
3. **Action:** eskalasi 3–4 beat, tiap beat sedikit lebih besar.
4. **Snap:** momen pecahnya.
5. **Deadpan double line:** "Untungnya … / Sayangnya …" (adaptasi Indonesia dari
   "Luckily … / Unluckily …").
6. **Explanation:** satu ide fisika lewat analogi sehari-hari (anak di ayunan).
7. **Consequence:** aturan yang lahir dari kejadian itu.
8. **Callback twist:** penutup yang kembali ke awal.

**Uji kecocokan topik (Rara, sebelum mengusulkan format ini):** topik harus punya
(a) satu fakta mengejutkan yang BENAR + terverifikasi, (b) sebab-akibat fisik yang
bisa DIGAMBAR, (c) satu analogi sehari-hari yang menjelaskan mekanismenya.
Topik buku/pelajaran hidup yang tidak punya ketiganya = tetap format Remotion asli,
jangan dipaksa ke format ini. Format ini adalah SATU seri baru, bukan pengganti —
dan usaha membangunnya BESAR (dunia 3D lukis + karakter baru, lihat §3b + §7):
uji SATU short dulu sebelum berkomitmen jadi seri.

### 1c. Gaya visual sebagai inspirasi ide (mg-styles-15)

15 gaya `mg-styles-15` boleh dipakai Rara sebagai inspirasi saat mengusulkan sudut
visual ("topik ini enaknya gaya Isometric 2.5D" / "ini cocok Sticker Explainer") —
tapi keputusan gaya ada di Tunas (§3c), dan gaya brand tetap terkunci (§0 butir 2).
Jangan usul gaya yang butuh Blender (3D Render) — Blender tidak ter-install.

### Checklist kerja (Rara)

- [ ] Story beats 5–8 baris ditulis sebelum treatment (1 baris per beat).
- [ ] Kalau mengusulkan format short 55–70 dtk: lolos uji kecocokan 3 syarat (§1b)
      + fakta absurdnya sudah ada sumbernya (bukan "katanya").
- [ ] Ide yang butuh dibedah mekanismenya dulu diserahkan ke Bima (bukan sekadar judul).
- [ ] Tidak ada ide yang mengandalkan tool Fable / akses Claude / engine baru —
      ide harus bisa dibuat dengan pipeline Remotion yang ada (atau ditandai
      "butuh eksperimen §3b/§3d" secara eksplisit).

---

## 2. Bima (Riset) — treatment + fakta + analogi + character lock

Sumber: treatment Fable (@seeconvm/@flxrnc) + `claude-animated-shorts` (MIT) +
`claude-animation-skills` — `/breakdown` (artemnovitckii, MIT, untuk label).

### 2a. Treatment: cerita jadi shot

Treatment = story beats Rara (§1a) yang diisi fakta + ditulis jadi shot. Tulis
treatment dalam bentuk: tiap beat → 1–2 kalimat fakta + 1 kalimat "apa yang
terlihat di layar". Fakta ditulis dengan sumbernya DI ATAS naskah (seperti
`SCRIPT.md` di skill asal: facts with their source at the top) — bukan di
catatan kaki yang terpisah dari naskah.

### 2b. Fakta absurd + analogi sehari-hari

Untuk format short (§1b), Bima menyiapkan tiga hal:

1. **Fakta absurd + sumbernya** — satu fakta mengejutkan yang benar, dengan
   sumber primer kalau bisa. Kalau faktanya cuma "menurut satu artikel", tulis
   begitu — jangan dibulatkan jadi fakta umum.
2. **Sebab-akibat fisik** — mekanisme yang bisa digambar (bukan opini, bukan
   metafora). Tulis dalam 1–2 kalimat: "X terjadi karena Y, yang terlihat
   sebagai Z di layar."
3. **Analogi sehari-hari** — satu analogi yang menjelaskan mekanisme itu ke
   penonton awam (anak di ayunan, ayunan, timbangan, dan sejenisnya). Analogi
   harus BENAR secara mekanisme, bukan cuma mirip bunyinya — kalau analoginya
   menyesatkan, coret dan cari yang lain.

### 2c. Character lock — fakta tentang orang/karakter

"Character lock" Fable berarti: sebelum motion ditulis, karakter dikunci. Untuk
Bima, bagian risetnya: kalau video memakai tokoh nyata (ilmuwan, penemu, tokoh
sejarah), Bima menulis 3–5 fakta kunci yang BOLEH digambar (penampilan khas,
benda yang dia pegang, tempat yang dia tinggali) + 1 hal yang TIDAK BOLEH
digambar (mis. wajah tokoh yang tidak ada referensinya — jangan dikarang).
Tokoh fiktif/maskot (Tunas) tidak butuh riset ini — Tunas sudah dikunci.

### 2d. Label untuk beat "apa isinya" (breakdown)

Kalau Tunas memakai exploded view (§3d), Bima menyiapkan labelnya: MAKSIMAL 6
label, dari lapis teratas dulu, tiap label = nama (≤16 karakter) + catatan
singkat (~22 karakter). Nama + catatan HANYA dari fact ledger — boleh satu
lelucon kering, tidak pernah slogan. Contoh pola (bukan isi): "Baterai / 3.582
mAh" atau "Baterai / nggak pernah cukup". Label yang faktanya belum
terverifikasi = masuk ledger sebagai `unverified` + unlock-nya (aturan Skyzee
§1c), bukan dikarang.

### Checklist kerja (Bima)

- [ ] Treatment ditulis per beat: fakta + "apa yang terlihat di layar".
- [ ] Fakta absurd + sumbernya ada di atas naskah; sebab-akibat + analogi
      ditulis dan analoginya dicek kebenarannya.
- [ ] Character lock: 3–5 fakta gambar + 1 hal yang tidak boleh digambar
      (tokoh nyata); Tunas tidak butuh ini.
- [ ] Label breakdown ≤6, dari ledger, nama ≤16 karakter, catatan ~22 karakter.
- [ ] Tidak ada angka/fakta yang masuk naskah tanpa sumber — klaim "sebagian"
      tetap di ledger, bukan di layar (R8.10).

---

## 3. Tunas (Produksi / Naskah + Motion) — akting hidup, format baru, gaya, 3D, gate still

Sumber: `rossark-motion-skill` (rossark0, MIT) + `claude-animated-shorts` (MIT) +
`mg-styles-15` (MIT) + `claude-animation-skills` — `/zach-d-films` + `/breakdown`
(MIT) + `anidoodle` (alexgreensh, Apache-2.0) + pelajaran Fable (@flxrnc).

Bagian ini dipakai Tunas SAAT MENULIS + MERANCANG GERAK, bukan cuma saat
dikoreksi. Semua aturan §5 (Kira) berlaku sebagai cermin — Tunas merancang
dengan gate yang sama dengan yang dipakai Kira mengaudit.

### 3a. Akting karakter hidup — rossark (PALING BERHARGA)

fb_pro sudah punya prinsip motion-design R1–R12 (dari LottieFiles), tapi rossark
jauh lebih dalam di **akting karakter**. Yang berubah: Tunas berhenti "berpose
lalu diam" — idle life tidak pernah berhenti. Template kodenya React Native +
SwiftUI, BUKAN Remotion — matematikanya yang transfer (sebagai fungsi murni
dari frame, sesuai aturan fb_pro #1), bukan engine-nya.

**12 prinsip (adaptasi Remotion — semua gerak = fungsi dari frame):**

1. **Never teleport.** Semua di-interpolasi; tidak ada ganti gambar mendadak.
2. **Calm by default.** Kurva kuat, tanpa overshoot mantul — kecuali brand
   memang minta mantul (kita tidak).
3. **Small amplitudes.** Hidup itu halus. Kalau ragu, bagi dua amplitudonya.
4. **Arcs and pivots.** Tiap bagian yang bergerak = layer sendiri yang berputar
   di pivot-nya (pangkal batang, engsel, leher, gantungan). Geser lurus =
   mekanis.
5. **Overlap and follow-through.** Bagian tidak bergerak bersamaan. Ujung
   bergerak lebih telat + lebih jauh dari pangkal; beri tiap bagian gelombang
   yang sama dengan phase delay yang membesar sepanjang rantai.
6. **Variety without chaos.** Item berulang (daun, bintang, gelembung) masing-
   masing punya phase + kecepatan + ukuran sendiri dari `seeded(i)`. Tidak ada
   `Math.random()` per frame, tidak ada yang bergerak sinkron. Yang satu layar
   bernapas tidak sefase.
7. **One main action + 2–3 idle loops.** Satu aksi utama bercerita; loop idle
   cuma bilang "tempat ini hidup". Maskot + background diam-diam saja.
8. **Opacity hanya untuk muncul/hilang.** Jangan pakai opacity untuk meredupkan
   setengah.
9. **Layout tidak bergerak.** Gerak terjadi DI DALAM gambar (transform di
   grup), bukan dengan mengubah ukuran/pindah view.
10. **Reduced motion = diam.** Loop membeku di frame 0 yang harus jadi gambar
    yang bagus; one-shot menunjukkan frame akhirnya.
11. **Nothing runs unseen.** Jam berhenti saat off screen / tersembunyi /
    background.
12. **Cukup frame.** Di 30fps, gerak <~100 ms = 2–3 frame dan flicker. Gerak
    cepat (blink, kontak, snap) harus cukup panjang.

**Flow, bukan track — ini inti aktingnya.** `track` (keyframe) BERHENTI di tiap
key — benar untuk SATU gerak (blink, tutup, pintu). Untuk rantai pose (badan,
lengan, putar kepala), pakai `flow`: lewat semua key dengan kecepatan kontinu,
tidak pernah overshoot, tidak pernah berhenti. Dengan `track`, karakter berhenti
di tiap pose dan terbaca robot. Untuk menahan pose, ulangi nilainya di key —
lapis idle yang menjaga hold tetap bergerak.

**Moving holds — tidak ada frame beku.** Selama karakter di layar, tiap channel
membawa lapis idle kecil, bahkan di pose "diam". Periode yang membagi loop,
tiap bagian periodenya sendiri:

- napas: tinggi badan ±1–1,5% selama 2–3 dtk;
- lengan: goyang beberapa derajat di 2 periode beda, kiri-kanan tidak sefase;
- sendi (siku, lutut, pergelangan): beberapa derajat;
- head tilt: ±2° selama 4–5 dtk;
- berat: sedikit drift menyamping selama 4–5 dtk;
- putar kepala: sedikit, ~5% dari putaran penuh.

**Follow-through by delay, bukan spring.** Bagian anak membaca induknya sesaat
lebih dulu, 60–150 ms, di 0,3–0,6 kekuatannya:

- **Counter-motion:** kepala menegakkan diri sesaat setelah badan miring
  (`head(t) = own(t) − 0,45 × lean(t − 110 ms)`).
- **Trailing:** sendi tertinggal lalu menyusul tanpa overshoot
  (`joint(t) += 0,45 × (parent(t − 90 ms) − parent(t))`). Lengan bawah, tangan,
  ekor, telinga, rambut — semuanya begini.

**Wajah hidup (live face).** Mata digambar sebagai putih polos tanpa pupil;
pupil hidup meluncur di atasnya (clip ke putih); kelopak + pipi di-clip ke bentuk
2 unit LEBIH BESAR dari putihnya (kalau pas, tepi anti-alias bocor dan mata
tertutup terlihat seperti kacamata). Satu loop 6–9 dtk:

- **Gaze:** tatapan istirahat + 1–2 lirikan ke sesuatu di scene. Meluncur ke
  sana ~500 ms, tahan min 1 dtk.
- **Blinks:** 1× tiap 3–4 dtk. Tutup ~110 ms, tahan 30–50 ms, buka ~190 ms
  (buka lebih lambat dari tutup). Kelopak bawah naik ~15% menemui kelopak
  atas, jadi mata menutup di tengah. Blink saat putar kepala. Sesekali double
  blink. Blink 70 ms = 2 frame di 30fps = flicker — jangan.
- **Perasaan:** lelah (tatapan ke bawah, lidah istirahat 0,3–0,4, blink lambat);
  sedih (ke bawah + menjauh, lidah 0,1); senang (ke penonton, pipi naik 1× per
  loop); bicara (mulut per suku kata, 8–14 suku kata, ~180 ms tiap suku);
  fokus (tatapan tetap, blink jarang, saccade kecil).

**Tubuh penuh:** lengan = 2 segmen + 1 sendi bundar (sudut bahu `a` + tekuk siku
`e`; lengan bawah menunjuk `a + e`). Contoh: wave (`a` 60°, `e` +110°, goyang
±10–15° tiap 0,6–0,9 dtk); tangan di pinggul (`a` 30°, `e` −95°); fist pump
(`a` 55°, `e` +60°); lengan V (`a` 150°, `e` 0). **Putar 2.5D tanpa gambar
baru:** `yaw` −1 s.d. 1 menggeser tiap bagian menurut kedalamannya — hidung
~13% lebar kepala, mata + mulut ~10%, outline tidak bergerak, bagian belakang
(telinga, rambut belakang) geser sebaliknya ~9%, motif dada 8–12%. Pupil
memimpin putaran. Blink saat putar kepala. **Weight shift:** pinggul geser
menyamping dan membawa semua di atasnya; kaki berputar dari pinggul supaya
telapak tetap menapak (sudut ≈ geseran / panjang kaki, radian). **Landing:**
hover sesaat, jatuh dengan gravitasi + stretch 5–10%, kontak = squash 15–20%,
satu overshoot kecil, lalu settle. **Jaga volume:** kalau tinggi diskala `sy`,
lebar diskala `1 / sy^0,6`. **Di udara, kaki menggantung:** kaki lemas rapat,
jari ke bawah, pergelangan 60–80°, satu lutut sedikit menekuk. **Bayangan
bergerak dengan ketinggian:** bayangan tetap di lantai, ukurannya mengecil
saat tinggi (mis. `1 − height / 220`), bernapas saat melayang, membesar saat
jatuh. Bayangan yang tidak berubah = badan terpaku ke tanah. **Prop:** masuk
dari luar layar SUDAH bergerak; menggelinding dengan `angle = Δx / r`; mata +
kepala mengikuti prop; strike (tendang/pukul/ayun): kontak di TENGAH ayunan,
bukan di ujung; prop yang diluncurkan terbang sebagai lemparan + spin +
squash 60–100 ms saat kontak. **Asimetri:** kiri-kanan tidak pernah cermin.

**Resep per subjek (angka awal, bukan hukum):** napas karakter 1–2 unit per
3–5 dtk, head tilt 3–6°; ekor/telinga/rambut: rotasi di akar, phase delay
0,1–0,2 per segmen, 4–10°; tanaman: goyang 1,5–4° di pangkal per 3–6 dtk,
daun phase dari `seeded(i)` (ujung bergerak lebih dari pangkal); kain/bendera:
gelombang merambat sepanjang kain, amplitudo membesar menjauhi tepi yang
tetap; api: miring 2–4° + stretch 3–6% di 2 gelombang beda periode (mis.
700 + 1100 ms); asap: naik 8–14 unit + `bell` fade; air: riak membesar +
fade, benda mengambang bob 1–2 unit + rock 2°; hujan/salju: `loop` seeded,
salju goyang menyamping; awan: drift 20–60 dtk + parallax; lampu: glow
2–5% per 2–4 dtk; chart: draw-on one-shot, bar tumbuh dari pangkal +
stagger 40–80 ms, angka count-up ease-out.

**MOTION.md — padanan fact ledger buat motion (menutup lubang R8.4).**
Tiap proyek/video punya `MOTION.md` di samping art-nya (Part 1 = metode di atas,
Part 2 = proyek ini — diisi sambil belajar). Part 2 WAJIB mencatat:

- Di mana kode motion + art kit + karakter + pose berada (path + sistem
  koordinat/pivot).
- Aturan pemilik (dikutip kata-katanya + tanggal) — mengalahkan Part 1.
- **Rig limits — apa yang rig TIDAK BISA** (tidak ada layer kepala terpisah,
  mata menyatu di gambar, tangan menempel wajah, satu gambar datar). Ini yang
  menutup lubang R8.4: gestur draf HANYA dari pose rig yang ada
  (rig Tunas: `src/mascot/` — `looks.ts` TUNAS_LOCK viewBox 400×520,
  `MascotTunas.tsx` SVG murni, `expressions.ts` 7 ekspresi + morph + mulut
  dari timestamp kata, `poses.ts` idle/present/read/celebrate/sit + arm IK).
- Cara perubahan dicek (device/simulator, siapa yang ngetes, perintah type/
  lint/test, error yang sudah ada).
- **Catatan builder:** file `MOTION.md` proyek ditulis builder (Bedjo) saat
  wiring, di samping `src/mascot/` — agen kantor hanya MEMBACA + mengisinya
  per video, bukan menulis file-nya.

**Ukur referensi dengan angka (buat Kira/Sinta, §5–§6).** Kalau ada video
referensi ("bikin kayak gini"), tonton frame-by-frame, jangan dari sekali
lihat. Contact sheet di full fps; ukur gerakan dengan angka (amplitudo % +
periode — gerak 1–5% tidak kelihatan mata tapi justru yang bikin hidup);
sample warna dari piksel; bandingkan side-by-side di momen yang sama; ukur
proporsi sebagai rasio satu unit (lebar kepala). Yang dipublikasikan harus
karakter + art ORISINAL — jangan jiplak gambar orang.

### 3b. Format baru "kartun 2D di dunia 3D lukis" (claude-animated-shorts)

Short cerita vertikal 55–70 dtk, gaya "2D characters in a colourful 3D world":
karakter kartun flat bean-head ber-outline tinta di atas dunia 3D yang dilukis
(kota, langit saturasi, DOF, kamera meluncur), narasi suara + SFX + musik,
render three.js di dalam Remotion. Terbukti di "The Bridge That Fell for a
Song" (67 dtk, jembatan Broughton 1831). **Ini format yang BELUM kita punya:**
Remotion asli kita = ilustrasi flat + caption kinetik + maskot Tunas.

**Yang dipakai:**

- **Formula cerita (§1b):** fakta absurd → setting → eskalasi 3–4 beat →
  snap → deadpan double line → analogi fisika → konsekuensi/aturan →
  callback twist. Jangan gambarkan di layar apa yang sudah dilihat penonton.
- **Shot plan:** `SHOTS` (id, frame a/b, light day/golden, crowd, `tau`),
  `XFADE` di pergantian tempat/waktu, `FLASH_AT` (flash putih setelah hook),
  `CAMS` per shot (pos, look, fov, roll), `KICKS` (flip-shake saat impact),
  `DOF` per beat, `FOREGROUND` (prop dekat di ~1/3 shot). Tiap reaksi visual
  mendarat 0–3 frame SEBELUM katanya.
- **Kamera:** cut di lompatan besar; sisanya glide smootherstep 18–40 frame;
  tiap hold merayap masuk (tidak ada hold statis ≥4 frame); flip kick decay
  7 frame saat impact; roll 4–4,6°; foreground prop di ~1/3 shot.
- **Look (nilai akhir bridge, 4 ronde verifier):** light day (az 75/el 48,
  langit #3e7fd2 → horizon #b8d0ec) / golden (az 6/el 7, matahari rendah,
  langit #ffc47c → #8a6f8a); ink #030303, 5,1 px dekat → 3,3 px jauh (di
  1080×1920); DOF cInf 10–16 px di CU/MS, 0 di wide; karakter ~3,5 tinggi
  kepala, walk bob 5%, blink 0,5–2,3 dtk. Nilai-nilai ini = titik awal,
  bukan hukum — yang mengikat adalah METODE look-match loop di bawah.
- **Look-match loop (cara look itu dicapai — pakai ulang untuk tiap
  "bikin kayak X"):** (1) ukur referensi dulu dengan ANGKA per topik (motion,
  depth, textures, characters, lighting, outlines, grade) — laporan angka
  adalah sumber kebenaran; (2) sandbox, satu pemilik per file (cam: story.ts;
  world: world/lights/shade/grade; mat: paint/build; char: toon/cast/
  cardshade; post: ink/composer/lensblur); (3) merge hanya file miliknya;
  (4) verifikasi dengan agen segar: side-by-side + skor 0–10 per area
  (colour day/golden, lighting, ink, textures, characters, depth,
  composition) + daftar fix bernomor + nomor frame. Skor jangan di-inflate.

**Adaptasi wajib (fb_pro menang):** skill aslinya English-only + TANPA caption
di video. Versi kita: VO Indonesia + caption kinetik kata-per-kata tetap jalan.
Voice: f33 (bukan rekaman/generate lain). Musik: bed Mixkit 88–96 BPM (bukan
musik march sintetis). SFX: CC0 asli (bukan sintetis). Mix standar skill asal
(musik +3 dB, SFX −6 dB, voice tidak berubah) BOLEH dipakai sebagai titik awal
— tapi loudnorm akhir tetap −14 LUFS / TP ≤ −1 dBTP (standar kita).

**Peringatan disk (nyata, dari skill ini):** tiap bundle Remotion menyalin
`public/` (~1,3 GB) ke folder temp dan TIDAK menghapusnya (60+ GB pernah penuh
saat bridge passes, render mati ENOSPC). Selalu render dengan TEMP di drive
besar; kalau proyek selesai dan tidak ada yang render, hapus folder
`remotion-webpack-bundle-*` + `puppeteer_dev_chrome_profile-*` di sana —
tanya Reisy dulu sebelum menghapus (bukan kerjaan agen kantor; ini catatan
Bedjo saat render).

**Jebakan readability (dari verifier skill ini — cek tiap prop/shot baru):**
ayunan digambar 1 tali = terbaca GANTUNGAN (harus 2 tali + papan lebar);
prop <2 m dari lensa = blob besar terpotong di tepi frame; prop foreground
harus dikenali atau dihapus; flat holds terbaca freeze di QA (frozen span
≥12 frame) — tiap hold butuh creeping push-in.

### 3c. Pustaka 15 gaya + metode prompt + rubrik juri (mg-styles-15)

15 film motion-design 10 dtk, masing-masing satu gaya, dibuat Claude Opus 5.5
dengan menulis kode (SVG/Canvas/WebGL/Three.js; Blender hanya untuk film 3D).
Tiap gaya: film + style notes + prompt lengkap + source. **Filmnya demo 10
dtk, bukan video penuh** — yang dipakai adalah pustaka gaya + metodenya.

**15 gaya (yang paling relevan buat kita ditandai ★):**

| # | Gaya | Catatan buat kita |
|---|---|---|
| 01 | Frame-by-Frame / Line Boil ★ | gambar tangan bergetar; cocok buat beat gambar-tangan |
| 02 | Isometric 2.5D ★ | searah ide anatomy/isometric yang belum di-wiring |
| 03 | Flat Vector | overlap dengan gaya dasar kita |
| 04 | Line Art | berdekatan dengan keluarga whiteboard/dan-koe |
| 05 | 3D Render | butuh Blender — TIDAK ter-install, jangan usul |
| 06 | Shape Morph ★ | satu bentuk jadi banyak cerita |
| 07 | Sticker Explainer ★ | stiker penjelasan, cocok beat "apa isinya" |
| 08 | Cyberpunk HUD / FUI | eksperimen saja |
| 09 | Collage / Cut-out | eksperimen saja |
| 10 | Aurora & Glassmorphism | eksperimen saja |
| 11 | Geometric Bauhaus | eksperimen saja |
| 12 | 80s Synthwave / VHS | eksperimen saja |
| 13 | Pixel Art | eksperimen saja |
| 14 | Liquid Motion | eksperimen saja |
| 15 | Variety Captions ★ | 9:16 vertikal, caption-driven, energi variety show — PALING relevan |

**Metode prompt (template.md) — 4 bagian, pakai saat menulis brief gaya:**

1. **Output spec** — ukuran × fps, durasi tepat, codec, mastering −14 LUFS /
   TP ≤ −1 dBTP (sama persis dengan standar kita).
2. **Technical route** — SVG/Canvas/WebGL/Three.js + cara kunci. (Blender
   hanya untuk 3D Render — tidak dipakai.)
3. **Creative seed per-detik** — "satu kalimat judul" + gaya paling klasik:
   0–X dtk apa yang terjadi (hook → eskalasi → klimaks → end frame), palet
   (3–6 hex konkret), karakter font, sound (gaya musik + SFX kunci). Tulis
   PER DETIK — kalau tidak, hasilnya jadi template datar.
4. **Signature features — HARUS CHECKABLE.** Tulis "overshoot
   cubic-bezier(0.34,1.56,0.64,1), stagger 2–4 frame", BUKAN "dinamis".
   Setiap fitur harus bisa dicek benar/salah di frame. Ini mengakhiri brief
   samar ("buat yang dinamis").

**Rubrik juri (rubric.md) — dipakai Kira/Sinta (§5–§6):** 7 dimensi berskor
1–10 (style_fidelity, concept_wow, motion_craft, design_typography,
finish_texture, sound_sync, technical) + 5–10 fix terurut dampak + flag
kritis "reads as generic or AI-template". Skor jangan di-inflate (render
pertama layak 5–7); minimal 1 fix harus menaikkan wow, bukan cuma poles.
**Batasan:** audio sintetis di repo ini konflik dengan aturan fb_pro — kalau
diadopsi, aturan kita yang menang (SFX CC0 asli, bed Mixkit).

### 3d. Karakter 3D prosedural + exploded view (claude-animation-skills)

**`/zach-d-films` — kartun 3D "what if" (Tunas + Edo).** Orang kartun 3D
prosedural di three.js (poseable, arm IK 2-bone), slow-motion impact, **red
force ripple**, whip cuts, dip-to-black pada belokan "But", caption 1–3 kata
timed ke VO. Contoh jadi 29,5 dtk ("Could ancient armour stop a bullet?").
Ini sistem karakter 3D yang belum kita punya (rig Tunas kita SVG 2D, pose
terbatas).

- **Format naskah:** hook "If you…", "some people think…", belokan "But",
  contoh yang membangun, mekanisme, payoff yang menjawab hook. ~2,5 kata/dtk
  (70–90 kata untuk 30 dtk). Fakta dicek dulu.
- **Shot:** 1 shot tiap 2–4 dtk (8–10 untuk 30 dtk), cut di beat caption,
  shot mekanisme paling panjang. Satu dip-to-black di belokan "But".
- **Caption:** putih, bold, 1–3 kata, lower third. Jaga wajah + prop kunci
  keluar dari band caption (y ~950–1030 dari 1280) dan dari tepi frame.
- **Engine BARU di luar Remotion** (render.mjs + headless Chrome, ~0,2–0,5
  dtk/frame) — usaha BESAR, eksperimen terpisah. Jangan migrasi pipeline.
  Voice: f33 kita (bukan Kokoro gratis dari skill ini).

**`/breakdown` — exploded view ber-label (Tunas).** Objek terurai lapis demi
lapis + leader line + label bernomor. Kita belum punya teknik exploded-view
(fb_pro baru punya progressive disclosure diagram). Cocok buat beat "cara
kerja" / "apa isinya".

- **Aturan:** MAKSIMAL 6 label, lapis teratas dulu, nomor 01–06 dari atas ke
  bawah, tiap label di kanan objek + di dalam frame. Label = nama (≤16
  karakter) + catatan singkat (~22 karakter) — dari Bima (§2d).
- **Taste:** label pendek + polos; catatan = fakta atau satu lelucon kering,
  tidak pernah slogan. Background gelap + kolom label kanan dipertahankan;
  teks tidak menabrak objek.
- **Objek lain:** spec mengubah kata, bukan bentuk — untuk objek datar
  berlapis lain (tablet, laptop, dompet kartu, smartwatch), salin template-nya
  dan ubah ukuran/lapisnya; cek dengan snapshot di 1,0 dtk (terakit) + 3,8 dtk
  (terurai + berlabel) tiap perubahan.

**Micro-visual (honorable mention, bukan top 5 — boleh dipakai Tunas tanpa
wiring baru):** `/dan-koe` + `/minimalistic-graphics` — line-art hitam-putih:
satu dot tumbuh jadi pohon bercabang (pilihan/compounding) dan dot naik tangga
(progress). Mekanisme draw-on-nya sudah ada di fb_pro (whiteboard), tapi
MOTIFNYA baru — cocok jadi visual beat 3–4 dtk (mis. pohon keputusan di
Scout Mindset, tangga compounding). `/kurzgesagt` — teknik visualisasi skala
(tumpuk objek sesuai skala — "semua planet muat di antara Bumi dan Bulan")
buat perbandingan angka.

### 3e. 32 gaya gambar tangan + gate still + konsistensi karakter (anidoodle)

Gambar/film yang digambar sepenuhnya dengan kode (2D/3D), dalam **32 gaya** —
tiap gaya adalah cara membuat markah, bukan sekadar palet (ballpoint,
chalkboard, risograph, woodcut/ukiyo-e, sumi-e, pixel art, flat vector,
isometric, low-poly 3D, rubber-hose, dst.). **Engine-nya TIDAK diadopsi**
(pipeline Remotion kita tetap); yang dipakai = pustaka gaya + gate + metode.

**7 hukum (adaptasi — yang dipakai di lantai ini):**

1. **Tiap karya punya satu poin.** Still: 1 ide, 1 subjek fokus, 1 cahaya.
   Film: 1 transformasi, 1 payoff, 1 token yang kembali.
2. **Nyatakan realisme.** Sebut anatomi + sudut pandang + referensi yang
   dibuka, untuk hewan/benda/orang.
3. **Gaya = cara membuat markah.** Ubah medium, tepi, dan urutan markah —
   bukan cuma palet. (Satu gaya di-recolour jadi gaya lain = tell, lihat §5.)
4. **Prove the look on ONE still, baru bangun end-to-end.** Setelah itu,
   gate tambahan lebih mahal daripada manfaatnya. → Gate formal §6.
5. **Kontrak determinisme absolut.** Fungsi murni dari `(frame, env)`,
   `rng(seed)` saja — sekeluarga dengan aturan fb_pro #1.
6. **Musik pakai rencana, bukan kata sifat.** (Kebutuhan musik kita
   sederhana: bed Mixkit 88–96 BPM — musik komposisi-kode TIDAK diadopsi.)
7. **Satu mengarahkan + satu membangun, semua tertulis.** File adalah memori.

**Gaya yang cocok buat eksperimen cover/ilustrasi:** chalkboard, blueprint,
ballpoint (cocok buat video serius/ekonomi); woodcut, risograph (variasi).
Gaya brand TERKUNCI — gaya baru = eksperimen, bukan pengganti.

**Character-consistency (Tunas/Blazer B).** Metode anidoodle
(`character-consistency` + `anatomy.md`): satu karakter identik di semua gaya/
shot. **Character bible kita MASIH KOSONG** — jadi audit konsistensi Kira
(§5) ditulis jujur "unverified — no character bible" sampai bible itu
dibangun dari ~20 naskah/gambar lama. Jangan pura-pura sudah dicek.

**Craft bar (dipakai Kira, §5):** "apakah ilustrator manusia yang bangga akan
ship ini?" — tells: subjek dari elips, satu gaya di-recolour jadi gaya lain,
hal yang fade-in bukannya digambar, sendi karet, karakter beda di tiap shot.

### 3f. Pelajaran Fable 5.2 — timing + effort (Tunas)

Fable 5.2 = model Claude teratas Anthropic (rilis 9 Nov 2026, model ID
`claude-fable-5-2`), **BUKAN video generator** — ia mengeluarkan KODE
(HTML/Three.js/Remotion/HyperFrames) yang di-render jadi MP4. Harga API
$8/$40 per 1M token (input/output); paket gratis TIDAK termasuk; promo
Pro $20 berakhir 16 Nov 2026. Workspace ini tidak punya akses Claude —
tidak ada API key, tidak ada budget. **Tool-nya TIDAK dipakai. Yang diambil
pelajarannya saja** (struktur 20 bagian @seeconvm + 9 pelajaran playbook
@flxrnc):

1. **Pilih effort.** Tiap shot/film punya budget usaha — jangan habiskan
   effort besar di shot yang penonton lihat 2 detik.
2. **Kata sifat → pilihan terukur.** "Dramatis" bukan instruksi; "cahaya
   dari kiri 45°, bayangan 2×" adalah instruksi. (Selaras dengan §3c:
   signature features harus checkable.)
3. **Deskripsikan spring/damping.** Bukan "geraknya halus" — tulis kurva +
   angka (lihat kurva rossark §3a).
4. **Uji motion sebagai motion, bukan still.** Motion yang benar di still
   bisa salah di gerak — cek di video, bukan di 1 frame.
5. **Tulis timing sebelum animasi.** Timing (beat dalam ms + frame) ditulis
   dulu sebagai data; animasi mengikuti timing, bukan sebaliknya.
6. **Instruksi tetap fokus.** Satu instruksi = satu hal; jangan tumpuk 5
   permintaan dalam 1 baris.
7. **Buat aset 3D bisa di-inspeksi.** Aset yang tidak bisa dibuka/dicek =
   aset yang tidak bisa diperbaiki.
8. **Pisahkan construction dari review.** Yang membangun tidak mereview
   dirinya sendiri — reviewer terpisah (fb_pro round 7, sudah ada).
9. **Budget iterasi.** Sisakan ronde perbaikan di rencana — jangan habiskan
   semua waktu di build pertama.

**"The score becomes the clock."** Struktur film mengikuti musik — di kita:
bed 88–96 BPM adalah jamnya; beat naskah + transisi mengikuti ketukan bed,
bukan sebaliknya. **Satu motion per shot** — tiap shot punya SATU gerak
utama; sisanya idle loop (§3a butir 7).

### Checklist kerja (Tunas)

- [ ] `MOTION.md` proyek dibaca sebelum merancang gerak; Part 2 (rig limits)
      dicek — gestur draf HANYA dari pose rig yang ada (R8.4).
- [ ] Tiap channel karakter: pose kunci (`flow`) + idle (`wave`, tidak pernah
      mati saat di layar) + follow-through (delay 60–150 ms) + aksen.
- [ ] Blink: tutup ~110 ms, buka ~190 ms, 1× per 3–4 dtk; blink saat putar
      kepala; tidak ada blink 70 ms (flicker di 30fps).
- [ ] Landing: squash 15–20% + jaga volume (`lebar = 1 / tinggi^0,6`);
      bayangan berubah dengan ketinggian; kaki menggantung saat di udara.
- [ ] Kiri-kanan tidak cermin; berat pindah sisi min 1×; kepala putar min 1×.
- [ ] Brief gaya baru: 4 bagian template.md + signature features CHECKABLE
      (angka/kurva/frame, bukan kata sifat).
- [ ] Format short baru: formula 8 beat (§1b) + shot plan + look-match loop;
      VO Indonesia + caption kinetik (bukan English tanpa caption).
- [ ] Beat exploded view: ≤6 label dari Bima, nomor 01–06 atas ke bawah.
- [ ] "Prove the look on ONE still" sebelum bangun (frame tersulit, dikritik
      tertulis) — §3e.
- [ ] Timing ditulis sebagai data SEBELUM animasi (Fable #5); satu motion per
      shot.
- [ ] Tidak ada SFX sintetis / voice Kokoro / musik komposisi-kode di draf.

---

## 4. Edo (Edit) — potongan, dip-to-black, timing, assembly breakdown

Sumber: `/zach-d-films` (MIT) + pelajaran Fable (@flxrnc) + `claude-animated-shorts`
(MIT, bagian shot plan).

### Aturan inti

- **Whip cuts di beat caption.** Potong di beat caption (zach-d-films: 1 shot
  tiap 2–4 dtk, cut di beat caption, shot mekanisme paling panjang). Jangan
  potong di tengah kata.
- **Dip-to-black di belokan "But".** Satu dip-to-black per video, di belokan
  "But"/twist — bukan di tiap beat. (Contoh zach-d-films: dip di 6,2 dtk.)
- **Slow-mo impact.** Impact (tabrakan, slam, pecah) = slow motion + camera
  shake pendek + red force ripple (kalau gaya 3D dipakai) — atau slam
  fb_pro (4 frame sebelum kata) kalau format Remotion asli. Jangan dua-
  duanya di momen yang sama.
- **Timing sebagai data.** Edo menerima timing (beat dalam ms + frame) dari
  Tunas (§3f #5) dan memotong MENGIKUTI timing itu — bukan menebak dari
  dengar. Kalau timing berubah, semua yang bergantung padanya (caption,
  SFX, musik) ikut berubah — catat di paket.
- **Satu motion per shot.** Kalau satu shot punya 2 gerak utama, itu 2 shot
  — pecah, jangan ditumpuk.
- **Assembly breakdown (§3d):** cek snapshot terakit (1,0 dtk) + terurai +
  berlabel (3,8 dtk) tiap perubahan: tiap label di kanan objek + di dalam
  frame, nomor 01–06 dari atas ke bawah, tidak ada label yang menabrak objek.

### Checklist kerja (Edo)

- [ ] Potongan di beat caption; tidak ada potongan di tengah kata.
- [ ] Dip-to-black tepat 1×, di belokan "But"/twist.
- [ ] Impact: slow-mo + shake (+ ripple kalau 3D) ATAU slam fb_pro — bukan
      keduanya di momen yang sama.
- [ ] Timing dari Tunas dipakai sebagai data; perubahan timing dicatat +
      diteruskan ke caption/SFX/musik.
- [ ] Breakdown: snapshot 1,0 + 3,8 dtk dicek tiap perubahan; label rapi.

---

## 5. Kira (Koreksi / Anti-Slop) — audit motion + gaya + konsistensi

Sumber: `rossark-motion-skill` (MIT, §5 + §10) + `mg-styles-15` — `rubric.md`
(MIT) + `anidoodle` — craft bar + fresh-critic (Apache-2.0) + `claude-animated-shorts`
— look-match loop (MIT).

Audit hook 4 pembunuh (playbook viral §5) + audit copy (playbook Skyzee §1)
tetap jalan dulu; audit motion/gaya ini jalan SESUDAHNYA, di unit yang sama.

### 5a. MOTION.md gate — gerbang Kira sebelum render

Sebelum render, Kira memeriksa `MOTION.md` proyek (§3a):

- [ ] Part 2 terisi: path kode motion + art kit + sistem koordinat/pivot.
- [ ] Rig limits TERTULIS (apa yang rig tidak bisa) — dan tidak ada gestur
      draf yang melanggarnya (R8.4: gestur draf ≠ rig = tolak).
- [ ] Aturan pemilik dikutip + tanggal.
- [ ] Kalau `MOTION.md` belum ada / Part 2 kosong → tulis "MOTION.md
      incomplete — rig limits unverified" di laporan; render tetap boleh
      jalan, tapi gestur apa pun yang tidak ada di pose rig = flag.

### 5b. Alive checklist — 9 cek rossark (tiap video, dari stills + render)

Dari SKILL.md rossark §5 ("Before calling it alive, check"):

- [ ] Tidak ada yang beku saat karakter di layar, bahkan di pose "diam".
- [ ] Tidak ada momen di mana SEMUA bagian berhenti bersamaan.
- [ ] Kepala + ujung lengan tiba SETELAH badan (follow-through 60–150 ms).
- [ ] Kiri-kanan tidak cermin.
- [ ] Berat pindah dari satu sisi ke sisi lain min 1×.
- [ ] Kepala berputar min 1×, dan karakter blink saat putar.
- [ ] Landing squash + jaga volume.
- [ ] Yang di udara: kaki menggantung + bayangan berubah dengan ketinggian.
- [ ] Tiap prop masuk dari luar layar sudah bergerak, dan mata mengikuti prop.

Satu cek gagal = flag dengan frame + bagian yang dikutip (mis. "frame 1240:
tangan kiri + kanan simetris, pose manekin"). Jangan flag tanpa nomor frame.

### 5c. Ukur referensi dengan angka (rossark §10)

Kalau Tunas bekerja dari video referensi ("bikin kayak gini"), Kira yang
mengukur — bukan menebak dari sekali lihat:

1. Contact sheet di FULL fps (sheet 2 fps cuma menunjukkan pose; timing +
   follow-through + moving holds hanya kelihatan di full fps).
2. Ukur gerakan dengan angka: amplitudo (% dari ukuran subjek) + periode.
   Gerak 1–5% (jiggle, napas, float, sway) tidak kelihatan mata tapi justru
   yang bikin hidup. Yang terlihat diam mungkin tidak diam.
3. Sample warna dari piksel (bukan tebak); untuk state menyala, sample momen
   itu juga, lalu blend (jangan swap).
4. Ukur proporsi sebagai rasio satu unit (lebar kepala). "Terlihat melar"
   hampir selalu berarti satu rasio jauh dari referensi, bukan beberapa persen.
5. Bandingkan side-by-side di momen yang SAMA (render kita vs referensi).
   Jalankan pengukuran yang sama di render kita, bandingkan angkanya.
6. Yang dipublikasikan harus art ORISINAL — mengukur + meniru gambar orang
   persis untuk tes privat boleh; untuk publikasi, karakter + art harus
   original kita.

Tool ukur (`tools/track_edges.py`, `tools/sample_colors.py`, `tools/sheet.sh`
dari repo rossark) TIDAK dijalankan di sini (aturan §0 butir 5) — metodenya
diterjemahkan ke tool kita (ffmpeg/ffprobe + PIL + stills Remotion).

### 5d. Rubrik juri 7 dimensi (mg-styles-15)

Untuk tiap video/eksperimen gaya baru, Kira memberi skor 1–10 per dimensi
(5 = kerja pelajar yang kompeten; 6 = level template; 7 = profesional solid;
8 = kerja agensi high-end; 9 = shortlist penghargaan; 10 = terbaik di dunia).
Render pertama layak 5–7 — jangan inflate.

| Dimensi | Yang dinilai |
|---|---|
| style_fidelity | bentuk kanonik gaya langsung dikenali; tiap signature feature ada + benar |
| concept_wow | ada ide jelas, hook 0,5 dtk pertama, hero moment, end frame memuaskan |
| motion_craft | easing, spacing, overlap, anticipation, follow-through, arcs, transisi, motion blur; tidak ada gerak mati/gemetar |
| design_typography | komposisi, hierarki, grid, typesetting, palet, ruang negatif |
| finish_texture | lighting, tekstur, grain, glow, detail sesuai gaya; tanpa banding/aliasing/artefak |
| sound_sync | musikalitas, genre benar, sound design, sinkron gambar, mix + master (di kita: bed 88–96 BPM, SFX CC0 asli, loudnorm −14 LUFS) |
| technical | patuh spec, font termuat, tanpa glitch/clipping/popping |

Keluaran: tabel skor + 5–10 fix terurut dampak (tiap fix: timecode, apa yang
salah [teramati], kenapa penting, cara betulkan [teknik + angka]) + flag
kritis "reads as generic or AI-template". Minimal 1 fix harus menaikkan wow,
bukan cuma poles. Juri = agen/putaran BARU yang tidak ikut membangun (lihat
§5f).

### 5e. Craft bar anidoodle — tells gambar

"Apakah ilustrator manusia yang bangga akan ship ini?" — flag kalau ada:

- subjek dibangun dari elips;
- satu gaya di-recolour jadi gaya lain;
- hal yang fade-in bukannya digambar;
- sendi karet (rubber joints);
- karakter beda di tiap shot.

Tiap flag mengutip frame + bagiannya. Craft bar ini MELENGKAPI taksonomi slop
Kira R7.26 (lapis B: ketiadaan spesifisitas yang disengaja) — untuk GAMBAR
bergerak, bukan teks.

### 5f. Fresh-critic review — maks. 3 ronde + ledger

Formalisasi dari fresh-eyes test + reviewer terpisah (fb_pro round 7):

- Setelah storyboard, tiap scene, dan render penuh: kritik datang dari agen
  BARU yang tidak ikut membangun — ranked + timestamped problems + verdict.
- Perbaiki yang terbesar; kritik BARU memeriksa ulang; MAKSIMAL 3 ronde,
  tercatat di ledger.
- Approval adalah budget: 3 gate approval maksimal; habiskan di mana salah
  itu mahal. Katakan apa yang terverifikasi + apa yang tidak bisa.

### 5g. Audit konsistensi karakter — JUJUR "unverified"

Metode `character-consistency` anidoodle: satu karakter identik di semua
gaya/shot. **Character bible kita MASIH KOSONG** — jadi audit ini ditulis:
"character-consistency: unverified — no character bible" sampai bible itu
dibangun dari ~20 naskah/gambar lama. Jangan pernah blokir karena ini, jangan
pernah pura-pura cek sudah terjadi. (Sama seperti audit voice Kira:
"unverified — no sample available" sampai `voice-dna.md` dibangun.)

### 5h. Format keluaran audit motion (tambahan ke HOOK AUDIT + COPY AUDIT)

Satu unit per blok:

```
MOTION AUDIT: "<unit yang diaudit — video/beat/frame>"
MOTION.md: [lengkap / incomplete — rig limits unverified]
Alive: <cek 5b yang gagal + nomor frame, atau "lolos 9/9">
Referensi: <angka ukur §5c, atau "tidak ada referensi">
Rubrik: <skor 7 dimensi + 1 fix wow, atau "tidak dinilai">
Craft bar: <tell + frame, atau "tidak ada">
Konsistensi: <"unverified — no character bible" / lolos + bukti>
Rewrite: <perbaikan gerak/gaya, menjaga suara + rig limits>
```

### Checklist kerja (Kira)

- [ ] `MOTION.md` gate (§5a) dicek sebelum render; rig limits tertulis.
- [ ] Alive checklist 9 item (§5b) — semua flag pakai nomor frame.
- [ ] Referensi diukur dengan angka (§5c), bukan ditebak.
- [ ] Rubrik 7 dimensi dihitung untuk eksperimen gaya baru; skor tidak
      di-inflate; min 1 fix menaikkan wow.
- [ ] Craft bar tells (§5e) + fresh-critic maks. 3 ronde + ledger (§5f).
- [ ] Konsistensi karakter ditulis jujur "unverified" sampai bible ada (§5g).
- [ ] Gerak yang lolos audit tetap harus lolos gate skill fb_pro (R8.4 +
      tes stakes + skor hook) — audit ini MELENGKAPI, bukan menggantikan.

---

## 6. Sinta (QA) — dead-air gate + freezedetect + look-match + still

Sumber: `anidoodle` — dead-air gate + `gate.mjs`/`ship.mjs`/`verify-export.mjs`
(Apache-2.0) + Fable — quality checklist + `freezedetect` (@flxrnc) +
`claude-animated-shorts` — look-match loop + QA (`short_qa.py`) (MIT) +
`mg-styles-15` — `rubric.md` (MIT).

### 6a. Dead-air gate — sesuatu berubah tiap detik

Dari anidoodle ("No dead air"): **sesuatu harus berubah secara kasat mata
tiap detik; freeze tetap gagal.** Sejalan dengan catatan `claude-animated-shorts`:
flat holds terbaca freeze di QA (frozen span ≥12 frame) — tiap hold butuh
creeping push-in. Sinta menjalankan gate ini di tiap video:

- [ ] Tidak ada span diam ≥1 detik di video (kecuali jeda yang disengaja +
      dicatat di paket sebagai "intentional hold" + alasannya).
- [ ] Tiap hold (pose diam, panel diam, kamera diam) punya creeping push-in
      atau idle loop yang terlihat.
- [ ] Kalau ada span diam: sebutkan detik + frame-nya + apa yang seharusnya
      bergerak di sana.

### 6b. Freezedetect — deteksi frame beku ≥0,5 dtk (Fable)

Dari quality checklist Fable: sampling motion + flag interval diam. Perintah
yang langsung bisa dipakai di QA Sinta (ffmpeg sudah ter-install di sini):

```
ffmpeg freezedetect=n=-60dB:d=0.5
```

Jalankan pada render final; laporkan tiap interval beku ≥0,5 dtk (start +
durasi + apa yang terlihat di frame itu). Interval beku yang disengaja
(intentional hold, §6a) harus cocok dengan catatan paket — kalau tidak ada
di catatan = temuan. Perintah ini MELENGKAPI (bukan mengganti) QA stills +
ffprobe + loudnorm fb_pro.

### 6c. Look-match verification — skor angka, bukan kata sifat

Dari look-match loop `claude-animated-shorts` (§3b): verifikasi dengan skor
numerik per area (0–10): colour day / golden, lighting, ink, textures,
characters, depth, composition + daftar fix bernomor + nomor frame. Aturan:

- Skor dari side-by-side (render kita vs referensi) di momen yang sama —
  bukan dari ingatan.
- Tiap skor <7 = 1 fix bernomor + pemilik file-nya (cam/world/mat/char/post).
- Skor jangan di-inflate; ronde pertama 4–6 itu normal (bridge mulai dari
  5/3/4/5/4/7/4/6).

### 6d. Prove the look on ONE still — gate sebelum bangun

Dari anidoodle hukum 4: **buktikan look di SATU still dulu, baru bangun
end-to-end.** Still tersulit (frame paling kompleks), dikritik tertulis,
disetujui — baru bangun. Setelah itu, gate tambahan lebih mahal daripada
manfaatnya. Sinta menjalankan gate ini untuk tiap eksperimen gaya/format baru:

- [ ] Satu still (frame tersulit) di-render + dikritik tertulis (Kira ikut).
- [ ] Still lolos: gaya dikenali, karakter konsisten, teks terbaca, tidak ada
      tell craft bar (§5e).
- [ ] Kalau still gagal: perbaiki still-nya dulu — jangan bangun video penuh
      dari look yang belum terbukti.

### 6e. Rubrik juri + verify-export (mg-styles-15 + anidoodle)

- Rubrik 7 dimensi (§5d) dihitung Sinta untuk eksperimen gaya baru (skor +
  fix terurut dampak). Kira + Sinta memakai rubrik yang sama — jangan dua
  rubrik berbeda.
- Verify-export (anidoodle `verify-export.mjs` — metodenya, bukan tool-nya):
  cek file render: jumlah frame, durasi, skor, sinkron A/V, true peak setelah
  encode. Check yang tidak bisa melihat = FAIL (bukan "anggap lolos").
- `ship.mjs` (anidoodle) sebagai pola: SEMUA cek pada file yang persis
  dikirim (framecheck teks, verify-export, gate, motion + layer scan, locks,
  sound, cues, facts, review ledger, durasi) — satu tabel + critic sheet.

### Checklist kerja (Sinta)

- [ ] Dead-air gate: tidak ada span diam ≥1 dtk tanpa catatan intentional hold.
- [ ] Freezedetect dijalankan di render final; tiap interval ≥0,5 dtk
      dilaporkan + dicocokkan dengan catatan paket.
- [ ] Look-match: skor 0–10 per area dari side-by-side; tiap skor <7 = fix
      bernomor + pemilik file.
- [ ] Gate ONE still lolos sebelum bangun (eksperimen gaya/format baru).
- [ ] Rubrik 7 dimensi dihitung (sama dengan Kira); verify-export di file
      yang persis dikirim.
- [ ] Setiap keluaran QA diakhiri pertanyaan: **ship it, or change it?**
      (gerbang playbook viral §6 — tetap berlaku).

---

## 7. Bedjo (Koordinator) — alur 20 bagian + budget effort + character lock

Sumber: struktur 20 bagian Fable (@seeconvm) + 9 pelajaran @flxrnc + catatan
disk `claude-animated-shorts` + status character bible.

### 7a. Alur kantor dari struktur 20 bagian Fable

Struktur seeconvm (story beats → treatment → shot list → prompt → character
lock → motion → audio → trailer → export) dipetakan ke tahap kantor:

| Tahap Fable | Tahap kantor | Agen |
|---|---|---|
| Story beats (idea) | Ide + beats 5–8 baris | Rara (§1a) |
| Treatment | Treatment per beat (fakta + visual) | Rara + Bima (§2a) |
| Shot list | Shot plan + timing sebagai data | Tunas (§3b/§3f) |
| Prompt | Brief gaya checkable (template.md) | Tunas (§3c) |
| Character lock | Karakter dikunci sebelum motion | Tunas (§3a/§3e) |
| Motion | Akting + idle + follow-through | Tunas (§3a) |
| Audio | Bed 88–96 BPM + SFX CC0 + VO f33 | Tunas + Edo |
| Trailer/teaser | Teaser 20–55 dtk (playbook viral §3c/§4) | Tunas + Edo |
| Export | Render Remotion + mux + loudnorm | Bedjo (workspace) |
| Review | MOTION AUDIT + rubrik + dead-air + freezedetect | Kira + Sinta (§5–§6) |

Sebagian besar sudah ada di workflow kita — yang BARU adalah penamaan eksplisit
"character lock" dan "trailer" sebagai tahap. Tahap yang gagal = tahap sesudahnya
tidak jalan (aturan staged workflow kantor 6 Des 2026).

### 7b. Budget effort — pilih effort (Fable #1)

Tidak semua skill baru sama murahnya. Bedjo membagi effort SEBELUM tugas
dikirim:

| Usaha | Yang masuk | Cara jalan |
|---|---|---|
| Kecil–sedang | rossark acting + MOTION.md; rubrik juri 7 dimensi; dead-air gate + freezedetect; gate ONE still; brief gaya checkable | Langsung dipakai di video berikutnya |
| Sedang | mg-styles-15 (coba 1 gaya per eksperimen); anidoodle (coba 1–2 gaya gambar tangan); breakdown exploded view | 1 eksperimen per video, bukan semuanya sekaligus |
| Besar | claude-animated-shorts (dunia 3D lukis + karakter baru); zach-d-films (engine 3D baru di luar Remotion) | Uji SATU short dulu; bukan komitmen seri; butuh keputusan eksplisit Reisy sebelum jadi format tetap |

Jangan kirim tugas "bikin format baru" tanpa menulis effort-nya di brief.
Jangan janjikan seri baru dari 1 eksperimen.

### 7c. Character lock + character bible — yang masih kosong

- **Character lock:** Tunas + Blazer B SUDAH dikunci (Tunas: maskot; Blazer B:
  karakter foto/cover). Karakter baru TIDAK BOLEH muncul tanpa "prove the
  look on ONE still" (§6d) + dicatat di `MOTION.md` proyek.
- **Character bible MASIH KOSONG.** Sampai bible dibangun dari ~20 naskah/
  gambar lama, audit konsistensi Kira (§5g) tetap "unverified". Bedjo yang
  menjadwalkan pembangunan bible ini (bukan kerjaan 1 video) — dan jangan
  janjikan tanggalnya ke Reisy sebelum dikerjakan.
- **`voice-dna.md` juga masih belum ada** (playbook viral §3b) — audit voice
  Kira tetap "unverified — no sample available". Dua file ini (character
  bible + voice-dna) adalah utang dokumentasi yang sama: suara + wajah
  AksaraPikir yang belum ditulis.

### 7d. Peringatan disk (claude-animated-shorts)

Tiap bundle Remotion menyalin `public/` (~1,3 GB) ke folder temp dan tidak
menghapusnya. Render format baru (dunia 3D, banyak pass) mempercepat penuhnya
disk. Bedjo (workspace) yang mengatur TEMP + bersih-bersih — tanya Reisy dulu
sebelum menghapus folder bundle lama. Agen kantor tidak menghapus apa pun.

### Checklist kerja (Bedjo)

- [ ] Tiap paket: tahap Fable (§7a) ditulis + agen per tahap jelas.
- [ ] Effort ditulis di brief (§7b) — kecil/sedang/besar + apa yang diuji.
- [ ] Format baru (short 3D / kartun 3D) = 1 eksperimen dulu, bukan seri.
- [ ] Character lock dicatat; karakter baru lewat gate ONE still.
- [ ] Character bible + voice-dna dicatat sebagai utang (jangan dijanjikan
      tanggalnya).
- [ ] Tiap paket diakhiri: **ship it, or change it?** — dijawab Reisy, bukan
      diasumsikan.

---

## 8. Sumber — semua yang dipakai playbook ini

| # | Sumber | Lisensi | Dipakai untuk |
|---|---|---|---|
| 1 | rossark0/rossark-motion-skill — `SKILL.md` + `MOTION.md` | MIT | §3a Tunas, §5 Kira, §6 Sinta |
| 2 | mromidev/claude-animated-shorts — `SKILL.md` (`cartoon-3d-short`) | MIT | §1b Rara, §2 Bima, §3b Tunas, §6 Sinta |
| 3 | Vincentwei1021/mg-styles-15 — `template.md` + `rubric.md` + `README.md` (14 prompt) | MIT | §3c Tunas, §5d Kira, §6e Sinta |
| 4 | artemnovitckii/claude-animation-skills — `/zach-d-films` + `/breakdown` | MIT | §3d Tunas + Edo, §2d Bima, §4 Edo |
| 5 | alexgreensh/anidoodle — `SKILL.md` | Apache-2.0 | §3e Tunas, §5e–§5f Kira, §6a/§6d/§6e Sinta |
| 6 | Fable 5.2 — struktur 20 bagian @seeconvm + 9 pelajaran @flxrnc (playbook "Fable 5.2 Motion Playbook: One Prompt, One Film") | artikel publik (tool TIDAK dipakai) | §1a Rara, §2 Bima, §3f Tunas, §6b Sinta, §7 Bedjo |

File-file sumber ada di `~/workspace/skill-0xsoul/` (lihat
`~/workspace/skill-0xsoul/INDEX.md`). `mg-styles-15` di sini hanya sparse
checkout markdown + LICENSE (464 KB; demo + source 557 MB tidak di-clone).
`MOTION.md` proyek (Part 2: rig Tunas) ditulis builder saat wiring, di samping
`src/mascot/` di proyek Remotion — agen kantor hanya membaca + mengisinya.

---

## 9. YANG SENGAJA TIDAK DI-WIRING

Daftar ini supaya tidak ada yang mengira bagian-bagian di bawah ini "ketinggalan" —
semuanya sudah ada di skill fb_pro, sengaja ditolak, di luar top 5, atau tool-nya
tidak dipakai.

| Yang tidak di-wiring | Alasan (1 baris) |
|---|---|
| `remotion-dev/skills` (resmi Remotion) | SUDAH ADA: identik dengan koleksi konten-skills 6 Des (diff -rq) + tanpa file LICENSE. |
| GSAP (library) | Sudah ada intinya di fb_pro (aturan motion + easing); runtime GSAP tidak jalan di render Remotion — hanya angkanya yang transfer. |
| Lottie (library) | Sudah dicatat di fb_pro (via `@remotion/lottie`; aset gratis terlihat generik). |
| Three.js (library) | Sudah dipakai di ruangan 3D Kantor Live. |
| Manim | Deferred sejak Nov 2026 (bersama Blender, saat Remotion menang). |
| Theatre.js / Motion Canvas | Bukan skill (library/editor); kita sudah punya Remotion buat "explainer dari kode". |
| `mcp-for-blender` (Blender MCP) | Butuh Blender — Blender TIDAK ter-install; MCP server, bukan skill; fitur video berbayar (MiniMax H3 via fal.ai) = jalur yang Reisy pause. |
| `impeccable` | Vonis round-4 "do not chase" BERTAHAN setelah baca penuh (skill UI frontend; kosakatanya overlap ui-ux-pro-max yang sudah di-wiring). |
| `sakuga-vfx` | BARU+COCOK (terbatas) tapi TIDAK masuk top 5 — kosakata efek tergambar + koreografi beat anticipation→hit→follow-through→settle. Honorable mention, tidak di-wiring sekarang. |
| `hyperframes` | BARU+COCOK (terbatas) tapi TIDAK masuk top 5 — pustaka referensi + registry ~450 block + pola lint/check. Framework NO-migrasi (Remotion tetap); `reverse-any-video` + `style-sampling` = Pro berbayar. |
| `claude-animation-skills` — `/graph` | SUDAH ADA (count-up + big-number counter sudah ada di fb_pro §visualisasi angka). |
| `claude-animation-skills` — `/stick-figure` | Format stickman DITINGGALKAN atas keputusan Reisy (v3 "banyak ai slopnya", 20 Nov 2026). |
| `claude-animation-skills` — `/low-poly`, `/minecraft`, `/map-route` | Niche (gaya PS1, voxel, rute peta 3D) — tidak cocok buat video buku/ekonomi FB Pro. |
| `claude-animation-skills` — `/kurzgesagt` | SEBAGIAN BARU (teknik visualisasi skala) tapi tidak masuk top 5 — honorable mention. |
| `claude-animation-skills` — `/dan-koe`, `/minimalistic-graphics` | BARU (micro-visual dot-pohon + dot-tangga) tapi honorable mention — boleh dipakai Tunas tanpa wiring baru. |
| `anidoodle` — engine + musik komposisi-kode + narasi/word-timing | Tidak diadopsi: pipeline Remotion + VO f33 + NW alignment tetap; musik kita bed Mixkit 88–96 BPM. |
| `claude-animated-shorts` — SFX sintetis + musik march sintetis | Tidak diadopsi: fb_pro menang — SFX CC0 asli, bed Mixkit. |
| `claude-animation-skills` — voice Kokoro + word timing Parakeet | Tidak diadopsi: TTS f33 + NW alignment lebih baik. |
| `mg-styles-15` — audio sintetis + gaya 3D Render | Audio sintetis konflik fb_pro; 3D Render butuh Blender (tidak ter-install). |
| Fable 5.2 (tool) | TIDAK dipakai: bukan video generator (ngeluarin kode); butuh akses Claude + API $8/$40 per 1M token; workspace tidak punya akses/budget. Hanya pelajarannya (§3f, §7a). |
| Angka-angka repo ("60fps", skor juri 7,57–8,21, "496 not", "200.000 video viral") | Bukan fakta — klaim penulis, belum terverifikasi; tidak dipakai sebagai data. |
| Skrip repo apa pun (`install.sh`, `setup.sh`, `track_edges.py`, `gate.mjs`, `ship.mjs`, engine) | Tidak dijalankan tanpa review — konteks execution-risk di folder clone; metode diterjemahkan ke tool kita. |

---

## Cara pakai di dispatcher (untuk Bedjo — wiring)

- **Rara** ← §0 + §1 (story beats, formula short, uji kecocokan topik).
  fb_pro menang kalau bentrok (§0 butir 2).
- **Bima** ← §0 + §2 (treatment, fakta absurd + analogi, character lock,
  label breakdown).
- **Tunas** ← §0 + §3 (rossark acting + MOTION.md, format short 3D,
  15 gaya + brief checkable, zach-d-films + breakdown, anidoodle, Fable
  timing).
- **Edo** ← §0 + §4 (whip cuts, dip-to-black, timing sebagai data, assembly
  breakdown).
- **Kira** ← §0 + §5 (MOTION.md gate, alive checklist 9 item, ukur referensi,
  rubrik 7 dimensi, craft bar, fresh-critic, konsistensi "unverified").
- **Sinta** ← §0 + §6 (dead-air gate, freezedetect, look-match, gate ONE
  still, rubrik + verify-export, "ship it, or change it?").
- **Bedjo (koordinator)** ← §0 + §7 (alur 20 bagian, budget effort,
  character lock + bible, peringatan disk).
- **Trader/Investing TIDAK berubah** — tidak ada bagian playbook ini untuk
  lantai 2.
- **Yang tidak masuk dispatcher:** §8 (sumber) dan §9 (alasan) — itu referensi
  builder, bukan brief agen.
