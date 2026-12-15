# Index Skill Skyzee — 12 skill gratis dari post X @SkyzeeReal (6 Des 2026)

> Dikumpulkan 6 Des 2026 dari daftar di post X @SkyzeeReal. Semua repo di-clone
> `--depth 1` ke `~/workspace/skill-skyzee/<nama-pendek>/` — **hanya dibaca file
> markdown-nya, tidak ada script/code yang dijalankan, tidak ada install
> pip/npm, tidak ada wiring ke kantor atau ke skill mana pun.**
> Total: **12 skill, ~96 MB** (di luar 31 MB sumber mentah `_src-*`, lihat bawah).
>
> Pembanding yang dipakai buat pemetaan: `~/workspace/custom-skills/fb_pro_book_videos/SKILL.md`
> (837 baris, ronde 1–7 + R8), `~/workspace/konten-skills/INDEX.md` (22 repo skill
> viral 6 Des 2026), `~/workspace/konten-skills/wiring/playbook-lantai-konten-viral.md`.
>
> **Catatan keamanan (jujur):** setelah kloning selesai, hasil eksekusi kena
> execution-risk check — konten clone (script, hook git, package.json) bisa
> menjalankan kode saat diproses biasa. Sejak titik itu semua pemrosesan shell/git
> pada konten clone DIHENTIKAN; sisanya diselesaikan hanya dengan baca file biasa
> (muse.read). Yang TIDAK sempat dilakukan karena itu: bersih-bersih folder sumber
> mentah `_src-marketingskills/` (13 MB) + `_src-anthropics/` (18 MB) — keduanya
> masih ada di `~/workspace/skill-skyzee/` sebagai sumber mentah, isinya sudah
> disalin ke folder tujuan masing-masing. Tidak ada script dari repo mana pun yang
> dijalankan (termasuk `search.py` ui-ux-pro-max dan script verifikasi anatomy).

## Tabel ringkas — 12 skill + vonis

| # | Skill | Sumber | SKILL.md | Ukuran | Lisensi | Vonis |
|---|---|---|---|---|---|---|
| 1 | copywriting | coreyhaines31/marketingskills (subdir skills/copywriting) | 1 | 80K | MIT | **SUDAH ADA** di konten-skills — belum di-wiring |
| 2 | frontend-design | anthropics/skills (subdir skills/frontend-design) | 1 | 24K | Apache-2.0 | **BARU + COCOK** (terbatas — web/artifact) |
| 3 | pptx | anthropics/skills (subdir skills/pptx) | 1 | 1,3M | Apache-2.0 | **BARU TAPI NGGAK COCOK** |
| 4 | webapp-testing | anthropics/skills (subdir skills/webapp-testing) | 1 | 32K | Apache-2.0 | **BARU + COCOK** (internal — QA Kantor) |
| 5 | blender-skills | EL4CTEO/blender-skills | 28 | 14M | MIT | **BARU TAPI NGGAK COCOK** |
| 6 | remotion-skills | remotion-dev/skills | 14 | 1,9M | ⚠️ **TIDAK ADA LICENSE** | **SUDAH ADA** di konten-skills — klaim 6 Des masih benar |
| 7 | gsap-skills | greensock/gsap-skills | 8 | 452K | MIT | **SUDAH ADA** (inti) — sisanya nggak cocok |
| 8 | motion-design | LottieFiles/motion-design-skill | 1 | 256K | MIT | **SUDAH ADA** di fb_pro (diadopsi penuh) |
| 9 | anatomy | wheresryan22/anatomy | 1 | 40M | MIT | **BARU + COCOK** (format baru — eksperimen) |
| 10 | algorithmic-art | anthropics/skills (subdir skills/algorithmic-art) | 1 | 64K | Apache-2.0 | **BARU TAPI NGGAK COCOK** |
| 11 | canvas-design | anthropics/skills (subdir skills/canvas-design) | 1 | 5,6M | Apache-2.0 | **BARU + COCOK** (terbatas — cover/Etsy) |
| 12 | ui-ux-pro-max | nextlevelbuilder/ui-ux-pro-max-skill | 13 (7 unik) | 32M | MIT | **BARU + COCOK** (terbatas — Kantor + brand) |

Catatan lisensi: 5 skill anthropics berlisensi **Apache-2.0** (bukan MIT) —
`LICENSE.txt` ada di tiap subdir skill. Apache-2.0 mengizinkan pakai ulang
dengan syarat atribusi + sertakan NOTICE; jangan salin verbatim tanpa
mencantumkan lisensinya. `remotion-skills` tanpa LICENSE = referensi/bacaan
saja, jangan salin verbatim atau distribusi ulang.

## Per skill — isi + vonis + pemetaan

### 1. copywriting — SUDAH ADA (di konten-skills, belum di-wiring)

- **Isi (2–3 kalimat):** Copywriting konversi buat halaman web (homepage,
  landing, pricing, feature): diagnosis dulu situasinya (A blank/slop, B suara
  asli sudah ada, C edit poin) lalu tulis dengan three-question gate (bisa
  dibayangkan? bisa dibuktikan benar/salah? lolos swap test lawan kompetitor?).
  Punya daftar hitam "No AI Tells" (dilarang: "It's not X, it's Y", daftar
  negasi, "The result? …", em-dash di copy pendek) + aturan "klaim yang ditolak
  harus menyebut bukti apa yang akan membukanya".
- **Bukti sudah ada:** repo `marketingskills` (53 skill, MIT, 13 MB) sudah
  dikumpulin 6 Des di `~/workspace/konten-skills/github/marketingskills/` dan
  dicatat di `konten-skills/INDEX.md` sebagai LUMAYAN — `copywriting` disebut
  sebagai cadangan Kira (`copy-editing`) dan Rara/Bima/Bedjo. Tapi TIDAK masuk
  playbook wiring 6 Des (playbook §9 tidak menyebutnya).
- **Yang BARU dari skill ini (belum ada di fb_pro):** diagnosis 3 situasi,
  three-question gate, blacklist AI-tells yang konkret + self-check, dan aturan
  "declined claim names its unlock" (klaim yang ditolak harus dikasih jalan
  bukaannya). Skill fb_pro sudah punya copywriting video (STAKES, hook, arc,
  but/so, packaging) — tapi itu copywriting NASKAH video, bukan copy halaman/
  caption/iklan. Ini melengkapi, bukan menduplikasi.
- **Dipakai buat apa:** Kira (audit anti-slop: blacklist AI-tells + swap test),
  Tunas (caption FB + teks cover + CTA), copy affiliate (shampoo, produk hijab),
  listing Etsy (judul + deskripsi produk digital). Semua butuh adaptasi Bahasa
  Indonesia dulu — skill ini berbahasa Inggris dan berorientasi halaman web.
- **Pakai: comot mekaniknya (gate + blacklist + diagnosis), jangan impor mentah.**

### 2. frontend-design — BARU + COCOK (terbatas — web/artifact)

- **Isi:** Panduan desain UI yang khas dan disengaja (bukan template): ground
  desain di subject matter, tipografi sebagai pembawa kepribadian, struktur
  sebagai informasi, daftar "default AI" yang harus dihindari (background krem
  + serif + aksen terracotta, kartu SaaS seragam, label ALL-CAPS di mana-mana,
  "WORD — fragment"), proses dua pass (rencana → review lawan brief → bangun →
  kritik diri).
- **Belum ada di mana pun:** `frontend` 0 hit di fb_pro; tidak ada di
  konten-skills. Skill fb_pro mengatur VIDEO, bukan halaman web.
- **Dipakai buat apa:** Kantor Live (artifact web fullstack) — tiap kali ada
  perubahan tampilan kantor, checklist anti-template ini bisa dipakai buat
  menilai hasilnya; juga buat artefak web lain (mis. landing page AksaraPikir
  kalau suatu hari dibuat). BUKAN buat video FB Pro.
- **Cocok karena:** kecil (24K, 71 baris SKILL.md), langsung bisa dipakai
  sebagai checklist review, tanpa dependensi.

### 3. pptx — BARU TAPI NGGAK COCOK

- **Isi:** Membuat/mengedit/menganalisis file .pptx/.potx via pptxgenjs +
  script Python (baca teks slide, thumbnail grid, tambah/hapus slide, terapkan
  tema, validasi), plus panduan "structured decks" dan Design Ideas (palet
  berani per topik, satu warna dominan 60–70%, motif visual tunggal, daftar
  larangan khas AI: accent line di bawah judul, color bar dekoratif, background
  krem default).
- **Kenapa nggak cocok:** Reisy tidak punya workflow slide deck — tidak ada
  yang minta presentasi. Carousel AksaraPikir sudah diputuskan "cukup
  penjelasannya aja" (29 Nov). CPNS belajar pakai dokumen + latihan soal, bukan
  deck. Jangan maksa.
- **Yang masih bisa dicomot (tanpa skill-nya):** bagian Design Ideas + daftar
  larangan AI-nya relevan sebagai referensi buat desain cover (palet
  content-informed, satu motif, jangan default biru). Simpan sebagai bahan kalau
  suatu hari Reisy minta deck (mis. pitch AksaraPikir).

### 4. webapp-testing — BARU + COCOK (internal — QA Kantor)

- **Isi:** Toolkit testing aplikasi web lokal pakai Playwright (Python):
  `with_server.py` buat mengelola server, pola reconnaissance-then-action
  (tunggu networkidle → screenshot/inspeksi DOM → identifikasi selector →
  eksekusi), contoh skrip (element discovery, static HTML, console logging).
- **Belum ada di mana pun:** `webapp-testing` 0 hit di fb_pro; tidak ada di
  konten-skills.
- **Dipakai buat apa:** verifikasi Kantor Live — selama ini beberapa klik TIDAK
  bisa diverifikasi otomatis (tombol "Periksa status pekerja", toggle "Lihat
  arahan tugas", ketukan karakter 3D, gestur kamera) dan Reisy diminta cek
  sendiri di HP. Playwright bisa menutup lubang QA itu buat build kantor
  berikutnya. Ini kerjaan INTERNAL Bedjo, bukan konten buat Reisy.
- **Catatan jujur:** belum dicek apakah Playwright terinstall di VM ini —
  jangan klaim bisa jalan sebelum dicek. Skill ini juga TIDAK menyentuh video,
  trading, atau CPNS.

### 5. blender-skills — BARU TAPI NGGAK COCOK

- **Isi:** 28 skill Blender 5.2 LTS+ (dverifikasi di 5.3): core (routing +
  API 5.x), modeling, sculpting, retopology/UV, PBR materials, texturing,
  baking, geometry nodes, character rigging (Rigify), facial shapekeys,
  animation, clothing, hair, lighting/lookdev, stylized NPR (toon/cel),
  environment, simulation, video editing, export (Unity/Unreal/Roblox/Godot),
  asset QA, workflow recipes. Dijalankan via blender-mcp (live) atau headless
  CLI; tiap skill punya script Python + validasi.
- **Kenapa nggak cocok:** Blender TIDAK terinstall di VM ini, dan animasi 3D
  sudah diputuskan tidak dikejar (fb_pro: "Blender and Manim NOT installed",
  "full 3D character animation is NOT possible this way"). Skill ini butuh
  Blender 5.2+ (+ opsional blender-mcp) — prasyaratnya tidak ada.
- **Yang transferable (tanpa Blender):** prinsip lighting/lookdev + stylized
  NPR buat ilustrasi flat — tapi itu sudah tercakup di fb_pro §Images
  (style block, palet, shading dua-tone). Jangan kejar skill ini kecuali Reisy
  suatu hari minta 3D beneran.

### 6. remotion-skills — SUDAH ADA (klaim 6 Des masih benar — terverifikasi)

- **Isi:** 14 skill resmi Remotion (v4.0.548): best-practices, create, markup,
  captions, render, studio, maps, elements, multimedia, docs, upgrade,
  interactivity, saas, license. `remotion-captions` = tipe `Caption` JSON +
  transcribe/display/import; `remotion-markup` = aturan markup React
  (useCurrentFrame sekecil mungkin, interpolate + Easing, tanpa CSS
  transition/animation).
- **Verifikasi 6 Des 2026:** (a) `diff -rq` clone baru vs
  `~/workspace/konten-skills/github/skills/` — **identik, hanya file .git
  internal yang beda** (config/index/logs). (b) **TIDAK ADA file LICENSE** —
  dikonfirmasi lagi di clone baru (README hanya menyebut skill
  `/remotion-license` yang isinya info lisensi Remotion-nya sendiri, bukan
  lisensi repo skill). (c) Isi sebagian besar sudah ada di fb_pro:
  `@remotion/captions`, `@remotion/google-fonts`, `@remotion/media-utils`,
  `@remotion/transitions` sudah TERINSTALL di proyek (ronde 2, 20 Nov);
  `remotion-captions`/`remotion-markup` sudah dibaca sebagai playbook.
  Playbook §9 mencatat SKIP total dengan alasan yang sama — alasan itu masih
  berlaku.
- **Yang belum dipakai (dan belum dibutuhkan):** remotion-elements, remotion-maps,
  remotion-studio, remotion-interactivity, remotion-multimedia, remotion-upgrade.
  Kalau suatu hari ada kebutuhan itu, baca dari koleksi yang sudah ada — jangan
  clone ulang.
- **Vonis: jangan wiring, jangan kumpulin ulang.**

### 7. gsap-skills — SUDAH ADA (inti) — sisanya nggak cocok buat video

- **Isi:** 8 skill resmi GreenSock (MIT): gsap-core (to/from/fromTo, easing,
  stagger, matchMedia), gsap-timeline, gsap-scrolltrigger, gsap-react,
  gsap-plugins, gsap-frameworks, gsap-performance, gsap-utils.
- **Bukti sudah ada:** fb_pro menyebut GSAP 5× (ronde 2): "GSAP/Anime.js for
  the existing SVG rig … only their NUMBERS transfer; GSAP useful for
  prototyping outside render". Angka/easing GSAP sudah dikutip sebagai referensi
  timing.
- **Sisanya nggak cocok:** ScrollTrigger, React, plugins, frameworks — semuanya
  soal animasi web interaktif (DOM/SVG di browser), bukan render offline
  Remotion (frame-by-frame, tanpa jam real-time). Tidak ada yang bisa dieksekusi
  di pipeline video Reisy.
- **Vonis: inti sudah ada; jangan wiring sisanya.**

### 8. motion-design — SUDAH ADA (di fb_pro, diadopsi penuh)

- **Isi:** Prinsip motion design LottieFiles buat animasi UI: 3 pilar
  (emotional intent, visual narrative, motion craft), 4 arketipe motion
  personality (Playful/Premium/Corporate/Energetic), tabel durasi + easing,
  prinsip Disney (anticipation, follow-through, arcs, squash & stretch,
  staging, secondary action, exaggeration), choreography (1/3 rule, stagger),
  checklist 8 langkah.
- **Bukti sudah ada:** seluruh §Motion design di fb_pro (2026-11-20) adalah
  adopsi skill ini — dikonversi ke frame 30fps (caption pop 3–4 frame, keyword
  pop 6–9 frame, entrance 8–11 frame, dst.) + R1–R12 ronde 3. Clone baru ini
  sumber yang SAMA.
- **Yang (sedikit) baru:** catatan Creator MCP buat export file MP4/GIF/Lottie
  — tidak relevan (tidak ada Creator MCP di sini, render video lewat Remotion).
- **Vonis: sudah ada; jangan wiring ulang.**

### 9. anatomy — BARU + COCOK (format baru — eksperimen, bukan drop-in)

- **Isi:** Skill yang menjelaskan ide teknis dengan MEMBANGUN bendanya sebagai
  objek isometrik interaktif (bukan diagram kotak-panah): satu kit
  (`kit/iso-kit`, `lathe.mjs`, `tube.mjs`, `audit.mjs`, `gl.mjs`), 8 contoh
  lengkap (dial indicator ~300 baris, desk computer, arcade cabinet, Raptor
  engine test stand, ripple tank, test rig, spot plate, turning dial). Aturan
  craft yang ketat: solids bukan wireframe, painter's order yang dibuktikan
  audit (bukan disetel mata), detail kecil yang purposeful, semua garis
  berakhir di sesuatu, audit geometri sampai nol + line check sampai nol,
  4× close-up tiap junction. Output: halaman HTML standalone / SVG / PDF A4.
  ~20k★ (19.426★ Okt 2026), MIT.
- **Belum ada di mana pun:** tidak ada di fb_pro maupun konten-skills. Yang
  terdekat: fb_pro §Data viz (round 3 lane 9, chart animation) dan §Images
  (flat illustration) — keduanya TIDAK punya konsep "objek adalah penjelasan".
- **Dipakai buat apa:** (a) VIDEO — figur SVG statis dari kit ini bisa
  dirender jadi gambar lalu masuk Remotion sebagai ilustrasi diagram ekonomi
  yang jauh lebih hidup daripada flat illustration biasa (contoh: inflasi
  sebagai mesin, bunga majemuk sebagai tangki, scarcity sebagai rak yang
  menipis). (b) WEB — figur interaktif buat landing page AksaraPikir /
  halaman penjelasan. (c) CPNS — diagram konsep statistik/SKD? (masih jauh;
  jangan dijanjikan).
- **Caveat jujur (baca sebelum pakai):** berat (40 MB, 202 file); tier Figure
  ~1 jam per figur (Hero 2–4 jam, Epic 6+ jam — jangan mulai Epic); butuh Node
  20.10+ + headless Chrome buat verifikasi; gaya visualnya (isometrik teknis
  Linear-style) BEDA dari style block flat AksaraPikir — jadi ini format
  eksperimen yang butuh 1 figur uji dulu, bukan drop-in. ⚠️ Peringatan
  keamanan: Gen Agent Trust Hub memberi MEDIUM (satu script membaca log
  percakapan agent lokal — corpusiq.io, Okt 2026); baca laporan itu dulu
  sebelum dipakai di produksi.

### 10. algorithmic-art — BARU TAPI NGGAK COCOK

- **Isi:** Seni generatif p5.js dalam dua langkah: (1) tulis "algorithmic
  philosophy" (manifesto gerakan: Organic Turbulence, Quantum Harmonics, dst.
  — 4–6 paragraf), (2) ekspresikan lewat kode p5.js (seeded randomness pola
  Art Blocks, flow field, partikel, noise). Output: .md + .html viewer
  interaktif + .js.
- **Kenapa nggak cocok buat video:** output-nya halaman web interaktif dengan
  draw loop berbasis waktu nyata — tidak cocok dengan render frame-by-frame
  Remotion (masalah yang sama seperti GSAP: jam real-time vs nomor frame).
  fb_pro sudah punya seeded randomness via noise2D (R6).
- **Yang transferable:** pola "philosophy dulu, baru kode" + seeded randomness
  sebagai disiplin kreatif. Cocoknya cuma eksperimen web-art (mis. halaman
  interaktif AksaraPikir) — niche, bukan prioritas.

### 11. canvas-design — BARU + COCOK (terbatas — cover/Etsy)

- **Isi:** Seperti algorithmic-art tapi buat seni visual statis: (1) tulis
  "design philosophy" (gerakan visual: Brutalist Joy, Chromatic Silence,
  dst.), (2) ekspresikan di kanvas jadi satu halaman PDF/PNG yang sangat
  visual (pola berulang, bentuk sempurna, teks minimal sebagai aksen),
  lalu satu pass pemolesan ("bukan tambah grafik, tapi rapikan yang ada").
- **Belum ada di mana pun:** tidak ada di fb_pro maupun konten-skills.
  Yang terdekat: fb_pro §Images (style block + template cover) — tapi itu
  template produksi, bukan metode "philosophy dulu".
- **Dipakai buat apa:** (a) arah seni cover — metode "philosophy dulu" bisa
  mempertajam brief cover Tunas (cover sekarang dibuat dari template +
  title.py; philosophy bisa jadi lapisan ide sebelum template). (b) Produk
  digital Etsy — wall art adalah kategori top Etsy (riset 11 Nov), dan skill
  ini memang menghasilkan poster art siap jual; TAPI Reisy belum putuskan buka
  toko, jadi jangan oversell — ini opsi kalau toko dibuka.
- **Caveat:** gaya bahasanya hype ("masterpiece", "museum quality",
  "meticulously crafted" diulang-ulang) — saring; ambil metodenya, bukan
  bahasanya. Output-nya poster statis, bukan frame video.

### 12. ui-ux-pro-max — BARU + COCOK (terbatas — Kantor + brand)

- **Isi:** 7 skill unik (13 file SKILL.md karena duplikat di `.claude/skills/`
  dan `cli/assets/skills/`): ui-ux-pro-max (inti: 80 style, 194 palet produk,
  74 font pairing, 141 guideline UX, 105 ikon, 20 preset GSAP, 25 jenis chart,
  23 stack — dicari via `scripts/search.py`), design (logo, CIP, ikon SVG,
  mockup), ui-styling (komponen, token, Tailwind, dark mode), design-system
  (design token), brand (identitas visual, palet, tipografi, logo, tone),
  slides (deck + formula copy), banner-design (hero banner, iklan, social
  graphics). Ada README berbahasa Indonesia (README.id.md).
- **Belum ada di mana pun:** tidak ada di fb_pro maupun konten-skills.
- **Dipakai buat apa:** (a) KANTOR LIVE — design-system + ui-styling buat
  merapikan UI kantor (saat ini kantor dibangun tanpa design token formal);
  brand skill buat memformalkan brand AksaraPikir (sekarang brand cuma logo +
  warna di MEMORY.md, belum ada token tipografi/spasi/aturan pakai logo).
  (b) banner-design buat banner/cover sosial (banner YouTube sudah ada, tapi
  belum ada sistemnya). (c) slides — sama caveat-nya seperti pptx (belum ada
  kebutuhan deck).
- **Caveat:** 32 MB / 816 file — paling berat kedua; pakai PER SKILL (brand +
  design-system + ui-styling dulu), jangan seret semuanya. Isinya database
  searchable, bukan playbook naratif — kualitasnya tergantung query; hasil
  search harus diverifikasi sebelum dipakai (aturan skill-nya sendiri bilang
  begitu).

## Top 5 yang paling worth diterapin (urutan prioritas)

1. **copywriting** (marketingskills) — Paling langsung. Mekanik barunya
   (diagnosis 3 situasi, three-question gate, blacklist AI-tells, "declined
   claim names its unlock") masuk ke Kira (audit anti-slop) + Tunas (caption,
   teks cover, CTA) + copy affiliate/listing Etsy. Sudah ada di koleksi,
   tinggal wiring + adaptasi Indonesia.
2. **ui-ux-pro-max → brand + design-system + ui-styling** — Buat Kantor Live
   + formalkan brand AksaraPikir jadi design token (warna, tipografi, spasi,
   aturan logo). Dampak terbesar buat "kantor" sebagai produk. Ambil 3 skill
   itu saja, bukan 32 MB-nya.
3. **anatomy** — Format baru paling menarik: diagram ekonomi sebagai mesin
   isometrik ("objek adalah penjelasan"). Uji 1 figur dulu (mis. satu konsep
   dari video yang sudah ada) sebelum dijadikan format. Perhatikan peringatan
   Trust Hub MEDIUM + biaya waktu ~1 jam/figur.
4. **frontend-design** — Checklist anti-template (24K) buat semua artefak web
   (kantor, landing page). Kecil, langsung pakai, tanpa dependensi.
5. **webapp-testing** — Menutup lubang QA Kantor Live yang nyata (klik/tombol
   yang selama ini tidak terverifikasi otomatis). Internal Bedjo; cek dulu
   Playwright terinstall atau belum.

Honorable mention: **canvas-design** (arah seni cover + opsi wall art Etsy
kalau toko dibuka). Bukan top 5 karena dampaknya tidak langsung ke video.

## Gap yang masih bolong (jujur)

1. **Skill khusus Facebook Pro: TETAP TIDAK ADA.** Sama seperti koleksi 6 Des —
   tidak satu pun dari 12 skill ini soal FB Pro, FB Insights, atau monetisasi FB.
2. **Skill viral Bahasa Indonesia: TETAP NOL.** Semua 12 skill ini berbahasa
   Inggris (ui-ux-pro-max punya README Indonesia, tapi skill-nya Inggris).
   Adaptasi Indonesia tetap kerja manual.
3. **Tidak ada yang baru buat lantai Trader.** 12 skill ini semuanya soal
   konten/desain/video/web — tidak ada yang menyentuh trading/investing.
   (Untuk trader, koleksi yang berlaku tetap `~/workspace/trader-skills/`.)
4. **Tidak ada yang baru buat CPNS.** pptx/slides paling dekat pun hanya soal
   file presentasi, bukan materi SKD/SKB.
5. **Tidak ada skill musik/sound tren FB Reels.** Sama seperti 6 Des.

## Yang sengaja TIDAK diapa-apakan

- Tidak ada wiring ke kantor/skill (tugas ini koleksi saja).
- Tidak ada kode dijalankan, tidak ada install (sesuai brief + notice keamanan).
- Folder sumber mentah `_src-marketingskills/` + `_src-anthropics/` masih ada
  (31 MB) — belum dibersihkan karena pemrosesan shell pada konten clone
  dihentikan setelah notice keamanan. Isi keduanya sudah disalin ke folder
  tujuan masing-masing; folder `_src-*` hanya duplikat sumber.
- LICENSE disalin ke tiap folder tujuan (copywriting/LICENSE,
  frontend-design/LICENSE.txt, pptx/LICENSE.txt, webapp-testing/LICENSE.txt,
  algorithmic-art/LICENSE.txt, canvas-design/LICENSE.txt; LICENSE sudah ada di
  dalam blender-skills/, gsap-skills/, motion-design/, ui-ux-pro-max/,
  anatomy/). `remotion-skills/` TANPA LICENSE — sengaja tidak dibuat-buat.
