# Playbook Wiring Skyzee — Copywriting + Brand + QA Kantor

> Disusun 6 Des 2026, dari 4 skill post X @SkyzeeReal yang disetujui Reisy
> ("Ya, wiring top 5-nya", 20:01 WIB).
> Melengkapi `~/workspace/custom-skills/fb_pro_book_videos/SKILL.md` (838 baris) dan
> `~/workspace/konten-skills/wiring/playbook-lantai-konten-viral.md` (543 baris) — BUKAN
> menggantikan. Kalau ada aturan yang bentrok, skill fb_pro yang menang.
> Siap dimuat ke brief subagent: Kira (§1), Tunas (§2), Bedjo + Tunas + Sinta (§3 brand).
> §4–§5 adalah BUILDER-side (Bedjo saat membangun/mengedit artefak) — TIDAK dimuat ke
> brief agen kantor.

## 0. Aturan adaptasi — berlaku untuk SEMUA bagian

Format Reisy yang tidak boleh dilanggar bagian baru ini: video FB Pro Remotion asli,
vertikal 1152×2048, ≥1 menit, caption kinetik kata-per-kata, VO perempuan f33, buku +
pelajaran hidup, enumerasi cuma di counter layar, judul 43–50 karakter ("lo" di 3 kata
pertama), cover ≤5 kata, 0 kata sama dengan judul (aturan stranger test: cover harus
lolos tes 0,5 detik orang asing — lihat skill fb_pro), naskah Bahasa Indonesia gaul,
angka/fakta di layar harus lolos fact ledger.

Empat adaptasi wajib (skill-skill ini ditulis untuk landing page/web Inggris, bukan
FB Pro Reisy):

1. **Bahasa Indonesia gaul.** Semua mekanik di bawah ini diterjemahkan ke Bahasa
   Indonesia + register "gue/lo" AksaraPikir. Daftar kata BAN Inggris di §1 berlaku
   untuk copy BERBAHASA INGGRIS saja (listing Etsy, deskripsi YouTube Inggris) —
   jangan diterapkan mentah ke naskah Indonesia.
2. **fb_pro menang kalau bentrok.** Tiga bentrokan sudah diputuskan (lihat §7):
   em dash (fb_pro: cap 1–2 per naskah — BAN total marketingskills TIDAK dipakai);
   contrast reveal "Bukan X, tapi Y" (fb_pro: "Bukan" diizinkan tepat 1× per naskah
   sebagai snap hook — di luar itu BAN); colon reveal (BAN — fb_pro round 5 sudah
   mengadopsinya, selaras dengan marketingskills).
3. **Semua angka dari repo lain adalah klaim penulis, belum terverifikasi.** Di playbook
   ini angka-angka itu ditandai (klaim penulis). Jangan jadikan fakta di naskah/video,
   jangan dikutip ke Reisy sebagai data. Contoh: klaim "positioning lebih jelas =
   +81% konversi" (Founding Marketing Ch. 3, dikutip skill copywriting) dan angka
   katalog ui-ux-pro-max (80 style, 194 palet, 74 pasangan font, 141 panduan UX) —
   semuanya klaim penulis.
4. **Jangan salin verbatim dari skill Apache-2.0 tanpa atribusi.** Lima skill
   anthropics berlisensi Apache-2.0 (frontend-design, webapp-testing + 3 skill lain
   yang tidak dipakai). Playbook ini menulis ULANG mekaniknya dalam Bahasa Indonesia
   + adaptasi, bukan menyalin teksnya. Kalau satu hari nanti ada yang menyalin
   verbatim, sertakan atribusi + NOTICE sesuai Apache-2.0. Skill MIT (copywriting,
   ui-ux-pro-max) juga dikutip sumbernya di §6. Skill remotion tanpa LICENSE tidak
   dipakai sama sekali (lihat §7).

---

## 1. Kira (Koreksi / Anti-Slop) — audit copywriting

Sumber: `copywriting` — SKILL.md + `references/ai-tells.md`
(coreyhaines31/marketingskills, MIT, v2.3.6). Mekaniknya MELENGKAPI taksonomi slop
Kira yang sudah ada di skill fb_pro (R7.26 lapis A/B, R7.28 QA 5-scan, R7.31 tes mata
segar) — bukan menggantikan. Audit hook 4 pembunuh (playbook viral §5) tetap jalan
dulu; audit copy ini jalan SESUDAHNYA, di unit yang sama.

### 1a. Diagnosis 3 situasi — tulis dulu, satu baris + bukti

Sebelum mengoreksi satu baris pun, tentukan situasi drafnya. Diagnosis menentukan
seberapa banyak Kira boleh mengubah.

| Situasi | Yang dikasih | Tugas Kira |
|---|---|---|
| **A. Kosong / slop** | Permintaan satu baris, atau company-speak generik tanpa sudut pandang | Bangun argumen dari brief + fact ledger. Bebas soal sudut — TIDAK BOLEH mengarang fakta/angka/pelanggan/hasil |
| **B. Suara asli ada** | Draf dengan sudut, opini, atau suara yang dikenali — walau eksekusinya kasar | PULIHKAN. Jaga argumen + kosakatanya; perbaiki lead yang terkubur, baris kabur, AI tells, dan struktur. Jangan ganti sudutnya dengan sudut yang Kira sukai |
| **C. Edit poin** | "Perbaiki judul ini", "rapikan caption ini" | Ubah HANYA yang diminta + minimum di sekitarnya supaya nyambung. Sisanya tidak disentuh |

Tulis diagnosis satu baris dengan bukti ("B: draf berargumen melawan agensi dengan
suara founder, pakai kata 'ship' dan 'stuff'") sebelum menulis koreksi.

**Baca selera dari input (B dan C).** Kosakata adalah pilihan suara — kalau Tunas
menulis "catet" dan "muat", jangan di-upgrade jadi "dokumentasikan" dan "akomodasi".
Di mana penulis menghabiskan kata adalah pilihan prioritas — jaga penekanannya. Yang
tidak ditulis adalah pilihan ruang lingkup — jangan tambah bagian yang tidak diminta.
Sudutnya adalah positioning — perdalam, jangan ganti.

### 1b. Three-question gate — tiap unit copy harus lolos 3 pertanyaan

Jalankan SETIAP unit (judul, teks cover, caption, CTA, satu kalimat naskah) lewat
tiga pertanyaan ini:

1. **Bisa dibayangkan?** Ada gambar/scene/objek spesifik di kepala pembaca — bukan
   abstraksi. ("Dompet tipis" bisa dibayangkan; "terbaik di kelasnya" tidak.)
2. **Bisa dibuktikan benar/salah?** Klaim yang bisa difalsifikasi adalah klaim;
   "terbaik", "terdepan", "revolusioner" tanpa isi adalah dekorasi.
3. **Lolos swap test?** Bisakah kompetitor/kreator lain menulis kalimat yang sama
   persis tanpa mengubah apa pun? Kalau ya — GAGAL, tulis ulang dari fakta.

Penilaian: 3 lolos = simpan. 2 lolos = pertajam yang lemah. 1 atau 0 = tulis ulang
dari fakta, atau tandai `[NEED: ...]` apa yang kurang (angka, nama, mekanisme,
pembeda) — jangan dikarang.

### 1c. Klaim harus bisa didukung — dan klaim yang ditolak menyebut pembukanya

Tulis hanya klaim yang didukung bahan sumber (fact ledger Bima). Kalau satu klaim
yang diminta TIDAK didukung: jangan tulis, jangan diam-diam membuangnya. Tulis di
laporan Kira: klaimnya apa, kenapa tidak didukung, alternatif terdekat yang DIDUKUNG,
dan **bukti apa tepatnya yang akan membuka klaim aslinya** (mis. "butuh export review
pelanggan", "butuh kebijakan garansi tertulis", "butuh studi/dataset yang bisa
dikutip"). Klaim yang ditolak dengan jalur buka = action item; tanpa jalur buka =
jalan buntu. Di ledger, klaim seperti ini dicatat `unverified` + kolom unlock-nya —
sejalan dengan R7.13–R7.18 (verifikasi kutipan, tes 8 pertanyaan angka, klaim kosong,
pencarian klaim-kebalikan).

### 1d. No AI Tells — blacklist adaptasi Indonesia

Pola-pola di bawah ini membuat copy terbaca seperti hasil mesin. Aturan dari
`references/ai-tells.md` (MIT), diadaptasi — yang berbenturan dengan fb_pro sudah
diputuskan di §0.

**BAN (tell walau sekali):**

1. **Contrast reveal** — "Bukan X, tapi Y." / "Bukan karena X. Karena Y." /
   "Bukan cuma X, tapi Y." / "Kurang X, lebih Y." — ADAPTASI INDONESIA: "Bukan"
   diizinkan TEPAT 1× per naskah sebagai snap hook (aturan fb_pro yang dikunci).
   Di luar 1× itu, BAN. Perbaiki: nyatakan Y langsung + alasan/biayanya.
2. **Daftar negasi** — "Tanpa X, tanpa Y, tanpa Z." / "Tanpa biaya setup, tanpa
   template, tanpa nunggu IT." Perbaiki: katakan apa yang TERJADI, sesuai urutan.
   Satu ketiadaan yang memang nilai jual ("Tanpa kartu kredit") boleh dinyatakan
   sekali, polos, di dekat CTA.
3. **Trailing pile-on** — klaim lengkap, lalu koma, lalu rentetan tambahan
   ("...data yang lo punya, tanpa ekspor, tanpa spreadsheet, tanpa salinan kedua.").
   Perbaiki: akhiri kalimat saat klaim utama selesai.
4. **Pertanyaan retoris yang menjawab klaim sendiri** — "Hasilnya? 3× lebih cepat."
   / "Kenapa ini penting? Karena..." Perbaiki: hapus pertanyaannya, simpan jawabannya.
   Pengecualian: pertanyaan FAQ asli + pertanyaan dari suara pembaca soal kebutuhannya
   ("Butuh kirim screenshot?") — itu bukan tell.
5. **Colon reveal** — "Bagian terbaiknya: dia belajar." / "Satu kata: cepat."
   (Sudah BAN di fb_pro round 5.) Perbaiki: tulis sebagai kalimat biasa.
6. **Em dash di copy pendek** — ADAPTASI: fb_pro menang, cap 1–2 per naskah (bukan
   BAN total seperti marketingskills). Di judul/cover/subhead: nol.

**CAP (sekali per bagian, lebih dari itu = tulis ulang bagiannya):**

- **Fragment drumbeat** — "Simpel. Cepat. Beres." (tumpukan fragmen buat punch
  buatan). Gabung jadi satu kalimat penuh yang membawa fakta.
- **Reflexive threes** — semua serba tiga ("Cepat, aman, dan skalabel.").
  Pakai jumlah item sebanyak faktanya: satu, dua, atau empat.
- **Uniform rhythm** — semua kalimat 12–18 kata, semua paragraf sama panjang.
  Variasikan dengan sengaja: kalimat panjang, lalu pendek.
- **Dodging "is/has"** — versi Indonesia: hindari "merupakan" / "menjadi sebuah".
  Pakai kata kerja sebenarnya ("Melacak tiap kontrak..." bukan "Merupakan pusat...").
- **Abstract subjects** — "Platform ini memberdayakan tim..." (tidak ada yang
  berbuat apa-apa). Perbaiki: jadikan pelanggan subjeknya ("Tim lo kirim eksperimen
  tanpa isi tiket.").
- **Synonym cycling** — menyebut hal yang sama dengan kata berbeda-beda di satu
  halaman (dashboard, antarmuka, portal, hub) supaya tidak mengulang kata.
  Perbaiki: pilih kata yang dipakai pelanggan, ulangi itu. (Selaras dengan aturan
  fb_pro: ulangi kata yang benar, jangan putar sinonim.)

**Kosakata — berlaku untuk copy BERBAHASA INGGRIS (listing Etsy, deskripsi YT
Inggris). Jangan terapkan mentah ke naskah Indonesia:**

- **BAN:** delve, tapestry, testament to, realm, embark, beacon, multifaceted,
  paradigm, synergy, myriad, plethora, meticulous, intricate, utilize, leverage
  (sebagai kata kerja), supercharge, turbocharge, game-changer, "ever-evolving
  landscape", "plays a crucial role".
- **CAP (dua dalam satu paragraf = tulis ulang):** seamless, robust, streamline,
  empower, elevate, unlock, unleash, harness, foster, enhance, optimize,
  cutting-edge, innovative, revolutionary, transformative, holistic, comprehensive,
  pivotal, crucial, vital, powerful, next-level, world-class, best-in-class,
  landscape, navigate, ecosystem, journey (kecuali harfiah).
- **CAP (intensifier kosong):** truly, genuinely, incredibly, deeply,
  fundamentally, significantly, simply, actually, literally, quietly.
- Jangan menukar kata BAN dengan sinonim — ganti dengan FAKTA yang diwakilinya
  ("robust" → "uptime 99,99% selama dua tahun"; "seamless" → "impor data Stripe
  sekitar 90 detik").

**Hedges, puffery, weasels:**

- **Hedge stacks (CAP):** "bisa membantu berpotensi mengurangi..." — nyatakan yang
  diketahui, atau beri ruang lingkup jujur.
- **Importance puffery (BAN):** "menandai momen penting", "mendefinisikan ulang
  kategori" — nyatakan faktanya, biar pembaca yang menilai.
- **Weasel sources (BAN):** "para ahli sepakat", "penelitian menunjukkan",
  "dipercaya pemimpin industri" — sebut sumber/namanya, atau potong.
- **Invented labels (CAP):** "pajak integrasi", "jebakan pertumbuhan" — hanya
  pakai istilah yang akan didefinisikan dan dipakai di seluruh situs/video.

### 1e. Second-generation tells — lapis baru audit Kira

Ini muncul di copy yang SUDAH dibersihkan dari tells di atas — kata-kata BAN-nya
hilang, tapi draf tetap terbaca seperti hasil mesin karena model menukar satu set
kebiasaan dengan kebiasaan lain. Lapisan ini MELENGKAPI taksonomi slop Kira R7.26
lapis B ("ketiadaan spesifisitas yang disengaja") — untuk TEKS, bukan gambar.

| Tell | Contoh (✗) | Perbaiki |
|---|---|---|
| **Wisdom-shaped sentences** (BAN) | "Alat yang bagus tidak menghalangi." | Kalimat berbentuk wawasan yang tak ada yang membantah. Ganti dengan fakta spesifik yang dimaksudnya, atau potong |
| **Performed cleverness** (CAP) | "Inbox lo, minus ributnya." | Pasangan kata tak terduga demi terdengar cerdas. Simpan satu kalau brand memang playful DAN benar; kalau tidak, katakan hal polosnya |
| **Staccato bursts** (CAP) | "Cepat. Simpel. Dan langsung jalan." | Tiga kalimat pendek beruntun lalu satu panjang, sebagai alat ritme. Gabung jadi kalimat yang membawa fakta |
| **Perfect balance** (CAP) | Tiap bagian: satu heading, dua kalimat, tiga bullet; tiap manfaat bobotnya sama | Penulis sungguhan menghabiskan lebih banyak kata untuk yang dipedulikannya. Biarkan bagian terkuat memanjang, yang terlemah menyusut/hilang |
| **Omniscient casual** (CAP) | Nada santai yang tahu semua jawaban dan tidak pernah mengakui batas | Nada santai + kepastian total = terbaca hasil mesin. Beri ruang lingkup jujur pada klaim; sebut siapa produk/video ini BUKAN untuknya |
| **Self-narration** (BAN) | "Inilah kenapa ini penting." / "Di sinilah jadi menarik." / "Intinya sederhana." | Kalimat yang mengomentari copy-nya sendiri. Hapus; kalau poinnya butuh bantuan, tambah detail |
| **Tidy closers** (BAN) | "Karena tim lo pantas dapat yang lebih baik." | Baris penutup yang seimbang dan bisa dikutip untuk menutup halaman apa pun. Akhiri dengan angka, pelanggan bernama, penawaran, atau CTA |
| **Reflexive specificity** (CAP) | Tiap klaim punya statistik bundar yang mencurigakan rapi / anekdot pelanggan yang terlalu pas | Spesifisitas yang ditiru sebagai gaya. Tiap angka dan cerita harus nyata + bersumber; tandai celahnya `[NEED: proof]` |

### 1f. Decompose-and-lock + ration the punch + leave-it-alone test

- **Decompose-and-lock.** Jangan tulis satu halaman/naskah dalam sekali jalan.
  Pecah jadi unit bernama (judul, subhead, CTA, tiap baris caption, tiap kalimat
  naskah). Tiap unit: buat 2–3 kandidat, simpan yang terbaik, perbaiki cacat
  terburuknya, lalu KUNCI. Baris yang sudah bagus dikunci dari awal. Rakit sekali,
  baca utuh untuk alur.
- **Ration the punch.** Sebagian besar baris harus polos, spesifik, deklaratif.
  Satu naskah dapat 1–2 momen punchy (biasanya judul + satu bagian). Kalau tiap
  baris berusaha "nendang", tidak ada yang nendang — dan tumpukan alatnya terbaca AI.
- **Leave-it-alone test.** Sebelum menyerahkan, cek tiap perubahan: apakah terukur
  lebih baik, atau cuma beda? Kembalikan perubahan yang tidak bisa diberi alasan.
  Paling penting di situasi B dan C.

### 1g. Self-check sebelum serah (Kira)

1. Cari pola BAN: "bukan ", "tanpa ", "?", ":" dan "—" di judul/cover/copy pendek;
   cek tiap temuan lawan pola 1–6 di §1d.
2. Baca tiap kalimat >20 kata; kalau ada >2 koma, cek trailing pile-on.
3. Hitung CAP per bagian (fragmen, tiga serangkai, kosakata CAP).
4. Baca keras-keras; tandai bagian yang terdengar seperti siaran pers / postingan
   LinkedIn.
5. Swap test untuk judul, subhead, dan tiap heading bagian.
6. Scan second-generation tells (§1e); cek baris terakhir tiap bagian (tidy closer?);
   bandingkan panjang bagian (kalau semua sama panjang = perfect balance).
7. Kalau perbaikan butuh info yang tidak ada (angka, pelanggan, mekanisme), tandai
   `[NEED: ...]` — jangan mengarang, jangan menulis menghindar.

### 1h. Format keluaran audit copy (tambahan ke format HOOK AUDIT playbook viral §5)

Satu unit per blok:

```
COPY AUDIT: "<unit yang diaudit>"
Diagnosis: A/B/C — <satu baris + bukti>
Gate: Bayangkan [lolos/lemah/gagal] | Buktikan [lolos/lemah/gagal] | Swap [lolos/lemah/gagal]
AI Tells: <pola + kata pemicu yang dikutip, atau "tidak ada">
Second-gen: <tell + kutipan, atau "tidak ada">
Klaim ditolak: <klaim> — <kenapa> — <alternatif didukung> — <unlock: bukti apa>
Rewrite: <versi perbaikan, menjaga suara>
```

### Checklist kerja (Kira)

- [ ] Diagnosis 3 situasi ditulis 1 baris + bukti, SEBELUM koreksi.
- [ ] Tiap unit lolos three-question gate (3 lolos / 2 pertajam / ≤1 tulis ulang).
- [ ] Klaim ditolak dicatat + alternatif didukung + unlock-nya (masuk ledger).
- [ ] Audit AI tells + second-gen tells — semua flag mengutip kata pemicu.
- [ ] Rewrite menjaga suara (cek `voice-dna.md` kalau ragu; atau "voice unverified").
- [ ] Hook yang lolos audit copy tetap harus lolos gate skill fb_pro (tes stakes
      1 kalimat + skor hook + audit 4 pembunuh) — audit ini MELENGKAPI, bukan
      menggantikan.

---

## 2. Tunas (Produksi / Naskah) — tulis copy yang lolos gate

Sumber: `copywriting` — SKILL.md (coreyhaines31/marketingskills, MIT). Bagian ini
dipakai Tunas SAAT MENULIS, bukan cuma saat dikoreksi. Semua aturan §1 berlaku
sebagai cermin — Tunas menulis dengan gate yang sama dengan yang dipakai Kira
mengoreksi.

### 2a. Diagnosis dulu, lalu tulis

Sebelum menulis caption/cover/CTA, tulis diagnosis 1 baris (situasi A/B/C, lihat
§1a). Situasi B paling sering di sini: naskah Tunas sendiri sudah punya suara
("gue/lo", "catet", "muat") — jaga kosakata itu, jangan di-upgrade ke bahasa
formal. Situasi A (topik baru dari nol): bangun argumen dari brief + fact ledger;
kebebasan sudut, TIDAK BOLEH mengarang fakta.

### 2b. Three-question gate saat menulis

Tiap unit yang ditulis harus lolos §1b SEBELUM diserahkan ke Kira: bisa dibayangkan?
bisa dibuktikan benar/salah? lolos swap test? Kalau satu unit gagal 2 dari 3
pertanyaan, tulis ulang dari fakta saat itu juga — jangan serahkan ke Kira dengan
harapan "nanti dibetulkan".

### 2c. Caption FB

- Baris 1: kata topik + "lo" (aturan fb_pro) — dan harus lolos gate: spesifik,
  bisa dibayangkan, tidak bisa ditulis kreator lain begitu saja.
- Tiap baris caption = satu ide (aturan fb_pro: satu ide per kalimat). Jangan
  tumpuk 2 klaim dalam satu baris.
- Tanpa em dash di caption pendek (fb_pro: cap 1–2 per naskah — caption dihitung
  sebagai bagian dari naskah). Tanpa colon reveal. Tanpa "Bukan" kedua.
- CTA penutup = formula copywriting: **[kata kerja aksi] + [apa yang didapat]**.
  Untuk video kita CTA-nya sudah dikunci formatnya: pertanyaan penutup pengundang
  komentar ("Paling kaget yang mana? Komen 1 kalau X, komen 2 kalau Y.").
  Jangan CTA generik ("Klik di sini", "Pelajari lebih lanjut", "Submit") — itu
  gagal swap test.
- Klaim di caption HANYA dari fact ledger; klaim "sebagian" tidak naik ke caption
  tanpa cek ulang sumber primer di hari yang sama (R8.10).

### 2d. Teks cover

- ≤5 kata (fb_pro), tiap kata lolos gate + swap test. Tanpa em dash. Tanpa colon
  reveal. Tanpa "Bukan" kedua.
- Cover = emosi/rasa penasaran, judul = konteks (fb_pro). Jangan duplikasi judul;
  cover harus lolos stranger test 0,5 detik (orang asing yang belum lihat judul
  bisa jawab "ini video tentang apa + apa yang mengejutkan").
- Satu aksen jenuh saja di cover (fb_pro); teks cover tidak boleh jadi daftar
  negasi ("Tanpa X, tanpa Y").

### 2e. Copy affiliate (hijab / shampoo / produk)

- Klaim produk HANYA dari foto/sumber asli (aturan fb_pro product photo: identitas
  produk tidak boleh diubah; jangan generate produk dari teks saja).
- **Harga TIDAK dibakar ke VO / angka layar / sub cover** (aturan shampoo 23 Nov
  2026 — harga Rp59.780 nempel di 3 tempat dan jadi utang). Harga cuma di caption.
  Kalau harga berubah, yang dibetulkan cuma caption.
- Klaim yang tidak didukung sumber produk → tulis unlock-nya di paket (mis.
  "butuh foto label belakang"), jangan karang manfaatnya.
- CTA affiliate: [kata kerja aksi] + [apa yang didapat] — mis. "Cek keranjang
  kuning" hanya untuk TikTok Shop; di FB Pro arahkan ke link di bio/komentar
  (aturan yang sudah ada).

### 2f. Copy listing Etsy (reading journal $7 / book club kit $9)

- Bahasa Inggris — jadi blacklist kosakata §1d BERLAKU PENUH (delve, tapestry,
  leverage, seamless, robust, "best-in-class", dan kawan-kawan: BAN/CAP).
- Judul listing + deskripsi lolos three-question gate; angka (jumlah halaman,
  ukuran A4, harga) harus benar dari file PDF-nya — jangan dibulatkan seenaknya.
- Struktur listing: headline (transformasi) → apa yang didapat (isi + jumlah
  halaman) → cara pakai (3–4 langkah) → apa yang TIDAK termasuk (jujur) → CTA
  ("Download + print").
- Jangan klaim "terbaik"/"paling lengkap" tanpa pembanding yang bisa dicek
  (gagal pertanyaan 2 + 3).

### 2g. Build-a-writer — TIDAK membangun persona baru

Skill copywriting menyuruh "bangun penulis dulu" sebelum rewrite situasi A
(siapa yang menulis, apa yang dia kuasai, apa opininya, apa yang dia potong).
Untuk kita: **penulisnya SUDAH dikunci — narator AksaraPikir ("gue/lo", gaul,
buku • pikir • cerita)**. Jangan bangun persona baru. Yang dipakai dari bagian
ini:

- **Uneven density.** Bagian yang penulis pedulikan paling panjang. Jangan ratakan
  semua beat sama panjang (itu perfect balance = tell).
- **Mixed register.** Istilah teknis yang tepat di satu kalimat, kata polos di
  kalimat berikutnya. Jangan poles semua kata ke level yang sama.
- **Honest limits.** Kalau penulis tidak tahu, lewati atau katakan. Menyebut siapa
  produk/video ini BUKAN untuknya adalah versi kuat dari ini.
- **Opinions that cost something.** Opini sungguhan itu spesifik dan ada yang bisa
  tidak setuju ("Kebanyakan checklist onboarding itu kerjaan sibuk. Punya kita tiga
  langkah."). "Kami percaya kualitas" tidak ada harganya.
- **Jangan pernah mengarang pengalaman.** Opini dan penekanan boleh dibangun;
  anekdot, pelanggan, dan hasil TIDAK BOLEH dikarang. Yang tidak ada → tandai
  `[NEED: founder story]` / `[NEED: proof]`.

### Checklist kerja (Tunas)

- [ ] Diagnosis 1 baris ditulis sebelum menulis.
- [ ] Tiap unit (judul/cover/caption/CTA) lolos three-question gate.
- [ ] 2–3 kandidat per judul/CTA (bukan 1) — tiap kandidat pakai sudut BERBEDA.
- [ ] Tidak ada AI tell (§1d–§1e) di draf yang diserahkan.
- [ ] Klaim ditolak + unlock-nya tercatat (bukan dibuang diam-diam).
- [ ] Harga affiliate TIDAK di VO/layar/cover — cuma di caption.
- [ ] Copy Etsy berbahasa Inggris lolos blacklist kosakata §1d.

---

## 3. Brand + design token AksaraPikir (dipakai semua agen lantai Konten)

Sumber: `brand` + `design-system` + `ui-styling`
(nextlevelbuilder/ui-ux-pro-max-skill, MIT, v2.15.0). Tiga skill ini diambil dari
repo yang sama (13 file SKILL.md / 7 unik — yang dipakai HANYA 3 ini; 4 sisanya
di §7). Bagian ini dimuat sebagai referensi bersama untuk Bedjo (koordinator),
Tunas, dan Sinta — supaya cover, packaging, dan artefak kantor memakai SATU
sistem visual yang sama, bukan hex yang diingat-ingat.

### 3a. Design token AksaraPikir — tiga lapis

Struktur dari `design-system` (MIT): Primitive (nilai mentah) → Semantic (alias
tujuan) → Component (khusus komponen). **Jangan pakai hex mentah di komponen —
selalu lewat token.** Semantic layer memungkinkan ganti tema (siang / malam hutan)
tanpa mengubah komponen.

**Primitive — nilai mentah (sumber: MEMORY.md + skill fb_pro; sudah dikunci Reisy):**

| Token | Nilai | Asal |
|---|---|---|
| `--aksara-navy-deep` | `#10233f` | Navy kantor + papan brand (dikunci) |
| `--aksara-navy` | `#1F2A44` | Navy palet skill fb_pro + background video |
| `--aksara-amber` | `#E8A82C` | Amber brand (kadang ditulis `#e9a13b` di file lama — samakan ke `#E8A82C`) |
| `--aksara-sage` | `#8FAE8B` | Sage brand + blazer Blazer B |
| `--aksara-cream` | `#F1E8D7` | "Warm cream" di style block fb_pro — DIKUNCI 6 Des 2026 dari sampling warna cover asli (warna terang dominan di cover-rupiah-v1.png + cover-papua-v1.png, di samping navy `#1F2A44` + sage). BUKAN `#F4F1EA` (ciri template AI menurut frontend-design §4) |
| `--aksara-white` | `#FFFFFF` | Teks di atas navy |

**Semantic — alias tujuan:**

| Token | Nilai | Dipakai untuk |
|---|---|---|
| `--color-bg-primary` | `var(--aksara-navy)` | Background video / halaman gelap |
| `--color-bg-board` | `var(--aksara-navy-deep)` | Papan brand kantor |
| `--color-surface` | `var(--aksara-cream)` | Permukaan terang (kartu, panel) |
| `--color-accent` | `var(--aksara-amber)` | Aksen jenuh SATU-SATUNYA (highlight box cover, tagline, CTA) |
| `--color-leaf` | `var(--aksara-sage)` | Aksen sekunder (blazer, tunas, daun) |
| `--color-text-on-dark` | `var(--aksara-white)` | Teks di atas navy |
| `--color-text-on-light` | `var(--aksara-navy)` | Teks di atas cream/putih |
| `--color-text-muted` | sage gelap / navy 60% | Teks sekunder (tentukan hex-nya saat token ditulis) |

**Component — khusus komponen (contoh awal; tambah saat build):**

| Token | Nilai | Dipakai untuk |
|---|---|---|
| `--board-bg` | `var(--color-bg-board)` | Papan nama AksaraPikir di kantor |
| `--board-text` | `var(--color-text-on-dark)` | Teks papan |
| `--board-tagline` | `var(--color-accent)` | Tagline "BUKU • PIKIR • CERITA" di papan |
| `--button-primary-bg` | `var(--color-accent)` | Tombol utama (Kasih tugas, Kirim) |
| `--button-primary-text` | `var(--aksara-navy-deep)` | Teks di tombol amber — TERVERIFIKASI 6 Des 2026: amber `#E8A82C` vs navy-deep `#10233f` = 7,55:1; vs navy `#1F2A44` = 6,84:1 — LOLOS WCAG AA 4,5:1 |
| `--card-bg` | `var(--color-surface)` | Kartu agen / kartu tugas |
| `--chip-bg` | sage 20% / navy 10% | Chip status (antre / jalan / selesai) |

**Aturan token (dari `design-system`, MIT):**

1. Jangan pakai hex mentah di komponen — selalu `var(--...)`.
2. Semantic layer yang memungkinkan ganti tema; component token memungkinkan
   kustomisasi per komponen.
3. Pakai format HSL kalau butuh kontrol opacity (bukan hex + alpha acak).
4. Dokumentasikan tujuan tiap token (tabel di atas adalah dokumentasinya).
5. Validasi: tidak ada nilai hardcode yang lolos (cek manual saat build —
   `validate-tokens.cjs` dari skill tidak dijalankan tanpa review, lihat §0
   soal execution-risk).

### 3b. Tipografi (dari `brand` — typography-specifications.md, MIT)

- **Keluarga font:** 1–2 keluarga saja, jelas berbeda. UI kantor: Inter/system-ui
  (sans). Cover video: Extra Bold/Black 800–900, condensed sans-serif, ALL CAPS
  (aturan fb_pro — tetap berlaku). Video Remotion: DejaVu Sans Bold sebagai
  pengganti Inter (stub yang sudah ada) — Inter asli tersedia via
  `@remotion/google-fonts` (sudah terinstall di proyek).
- **Skala (base 16px, rasio 1,25):** Display 61px/700, H1 49px/700, H2 39px/600,
  H3 31px/600, Body 16px/400, Small 14px/400, Caption 12px/400.
  Line-height: heading 1,1–1,3; body 1,5–1,6; teks kecil 1,4–1,5.
- **Mobile (<768px):** H1 32px, H2 24px, H3 20px, body tetap 16px.
- **Bobot:** heading 600–700, body 400, link 500, tombol 600.
- **Tracking:** display −0,02em; heading 0; body 0; ALL CAPS +0,05em.
- **Panjang baris:** body 65–75 karakter optimal; jangan justify (rata kiri).
- **Aksesibilitas:** body min 16px, teks kecil min 14px, caption min 12px
  (jarang dipakai); kontras teks:background min 4,5:1 (AA); teks besar (24px+
  atau 18,66px+ bold) min 3:1. Jangan ALL CAPS untuk teks panjang. Jangan bobot
  tipis (<400) di ukuran kecil.

### 3c. Spacing, radius, motion (Kantor Live)

- **Spacing:** skala basis 4px — 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64. Jangan
  angka ajaib (mis. 13px, 27px) di komponen.
- **Radius:** konsisten PER KOMPONEN, bukan satu radius untuk semua (satu radius
  di semua kartu = ciri template AI, lihat §4). Kartu agen/tugas, tombol, dan chip
  boleh beda radius — catat di token komponen.
- **Motion (UI kantor):** satu momen orkestrasi (page-load / reveal), bukan
  fade-slide di tiap kartu (aturan frontend-design §4). Motion yang menjawab aksi
  user (buka/tutup/konfirmasi) boleh — dan harus menunjukkan apa yang berubah.

### 3d. Logo Tunas Buku — aturan pakai

Logo: tunas hijau dari buku terbuka amber di atas navy (file:
`~/workspace/brand/logo-aksara-v2-tunas-icon.png` + `logo-aksara-v2-tunas-lengkap.png`).
Tagline: "BUKU • PIKIR • CERITA" (amber, di atas navy).

- Versi: primer (lengkap, horizontal/stacked), sekunder (singkatan), ikon (mark saja).
- **Jangan:** stretch/distort; ubah warna (papan brand TIDAK PERNAH ikut tema
  hijau — aturan yang sudah dikunci Reisy 29 Nov 2026); tambah efek; taruh di
  background ramai; kecilkan sampai tidak terbaca.
- Clear space minimum di sekeliling logo; ukuran minimum = masih terbaca di
  ukuran tayang (cek 120px seperti cover).
- Papan brand kantor: navy `#10233f`, teks putih, tagline amber — SELALU begitu,
  siang/malam, tema apapun.

### 3e. Suara brand (voice)

- Suara tulisan: Bahasa Indonesia gaul, "gue/lo", narator yang ramah + penasaran
  (bukan formal, bukan korporat). Ini SUDAH dikunci di fb_pro — bagian ini hanya
  menegaskan, bukan membangun persona baru (lihat §2g).
- Tagline + nama brand TIDAK BOLEH mengandung "Reisy" (keputusan 5 Nov 2026).

### 3f. File sumber kebenaran (BELUM ADA — dibuat builder saat wiring)

Alur dari skill `brand` (MIT), diadaptasi ke workspace kita:

```
docs/brand-guidelines.md        → sumber kebenaran (ditulis sekali, dari §3a–§3e)
        ↓ sync (builder, manual — skrip repo TIDAK dijalankan tanpa review)
assets/design-tokens.json       → definisi token (primitive → semantic → component)
assets/design-tokens.css        → variabel CSS (di-import artefak web)
```

Catatan jujur: file-file ini BELUM ADA di workspace. Yang ada sekarang cuma logo +
warna di MEMORY.md. Builder (Bedjo) yang menulis `docs/brand-guidelines.md` +
token JSON/CSS dari tabel §3a–§3c saat wiring — agen kantor hanya MEMBACA tokennya,
bukan menulis file-nya. Skrip repo (`sync-brand-to-tokens.cjs`,
`inject-brand-context.cjs`, `validate-asset.cjs`, `extract-colors.cjs`) TIDAK
dijalankan tanpa review — konteks execution-risk (lihat §0).

---

## 4. Frontend-design — checklist anti-template (BUILDER)

Sumber: `frontend-design` (anthropics/skills, Apache-2.0). Bagian ini BUILDER-side:
dipakai Bedjo saat membangun/mengedit artefak web (Kantor Live, landing page, halaman
apapun). TIDAK dimuat ke brief agen kantor — agen kantor tidak menulis kode artefak.

### 4a. Lima ciri default AI — JANGAN dipakai kecuali brief memintanya

Kalau sebuah desain memakai salah satu di bawah ini TANPA alasan yang ditulis di
brief, itu default, bukan pilihan — revisi:

1. Background cream hangat (~`#F4F1EA`) + serif display kontras tinggi + aksen
   terracotta/lempung hangat (~`#D97757`).
2. Background nyaris-hitam + SATU aksen hijau-asam / vermilion terang.
3. Layout koran: hairline rules, border-radius nol, kolom padat seperti koran.
4. **SaaS-card kit:** konten dipotong jadi kartu-kartu bundar identik, satu
   border-radius untuk semua tanpa peduli hierarki, bayangan abu lembut yang sama
   (`rgba(0,0,0,.1)`) di tiap kartu, gradient wash sebagai dekorasi.
5. **Template chrome** yang muncul apapun subjeknya: label eyebrow ALL-CAPS yang
   di-tracking lebar di atas tiap heading; string meta disambung middle dot
   ("A · B · C"); label "WORD — fragment" dengan em dash berspasi; near-black
   (`#0B0B0B`, `#111`) sebagai pengganti hitam; font monospace untuk label data
   kecil; "→" ditempel di teks link/tombol.

### 4b. Proses 2 pass (wajib sebelum menulis kode)

**Pass 1 — rencana desain singkat dari brief:**

- Warna: 4–6 hex BERNAMA (pakai token §3a untuk AksaraPikir — jangan palet baru
  tiap halaman).
- Tipografi: keluarga font + perannya (§3b).
- Layout: konsep layout 1 kalimat + wireframe ASCII; arah alignment (kiri/tengah/
  rata); mana yang jadi hero.
- Prinsip: apa yang membuat halaman ini unik (1–3 kalimat).

**Review lawan brief SEBELUM membangun:** kalau ada bagian rencana yang terbaca
seperti default generik yang akan dihasilkan untuk brief serupa — revisi bagian
itu, tulis APA yang diubah + KENAPA. Baru setelah rencana lolos review, tulis kode
mengikuti rencana yang sudah direvisi.

**Pass 2 — bangun + kritik sendiri:** kritik hasil sendiri sambil membangun;
screenshot untuk review kalau lingkungan mendukung (satu gambar = 1000 token).
Kualitas dasar tanpa diumumkan: responsif sampai mobile, focus keyboard terlihat,
reduced motion dihormati, kontras aksesibel, palet harmonis. Prinsip Chanel:
sebelum selesai, lepas satu aksesori.

### 4c. Tipografi & struktur (ringkas — detail di §3b)

- Hero = hal paling khas dari subjeknya (headline, gambar, animasi, demo, momen
  interaktif) — pilih dengan sengaja. Angka besar + label kecil + aksen gradient
  adalah treatment DEFAULT — pakai hanya kalau memang paling cocok.
- Tipografi membawa personalitas halaman. 1 keluarga atau 2 (kalau 2, harus jelas
  beda). Pilih dengan sengaja, bukan keluarga default.
- Panjang baris <80 karakter (serif boleh sedikit lebih panjang + line-height
  lebih besar).
- JANGAN: aksen 1 kata di headline (italic/bold/warna beda); ALL CAPS untuk label;
  label tipografi yang tidak perlu di atas konten.
- Struktur visual = informasi: outline/border/penomoran/eyebrow/divider/label
  mengkodekan info, bukan dekorasi. Penomoran (01/02/03) HANYA kalau kontennya
  memang urutan (proses bertahap / timeline) — kalau bukan urutan, jangan pakai.
- Tulis dari sudut pandang user akhir ("Kelola notifikasi", bukan "konfigurasi
  webhook"). Nama aksi yang sama di seluruh alur ("Terbitkan" → toast "Diterbitkan").
  Error/kosong = arahan cara memperbaiki, bukan permintaan maaf, dan tidak pernah
  kabur.

### 4d. Checklist build (Bedjo, tiap edit artefak)

- [ ] Rencana 2-pass ditulis + direview lawan brief (§4b) sebelum kode.
- [ ] Tidak ada 1 pun dari 5 ciri default §4a tanpa alasan tertulis di brief.
- [ ] Warna/font/spacing dari token §3 (bukan hex/angka baru).
- [ ] Tipografi: ≤2 keluarga, baris <80 karakter, tanpa aksen 1 kata / ALL CAPS
      label yang tidak perlu.
- [ ] Penomoran hanya untuk urutan asli.
- [ ] Motion: 1 momen orkestrasi, bukan fade-slide tiap section.
- [ ] Responsif mobile + focus keyboard + reduced motion + kontras AA.
- [ ] Copy di UI: bahasa user, active voice, CTA = apa yang terjadi saat dipakai.

---

## 5. Webapp-testing — QA internal Kantor Live (BUILDER)

Sumber: `webapp-testing` (anthropics/skills, Apache-2.0). Bagian ini BUILDER-side:
dipakai Bedjo untuk menguji artefak web lokal (Kantor Live) dengan Playwright.
TIDAK dimuat ke brief agen kantor — agen kantor tidak menjalankan browser.

### 5a. Status Playwright — BELUM TERINSTALL (dicek 6 Des 2026)

Hasil cek di mesin ini (6 Des 2026, 20:xx WIB):

- Tidak ada binary CLI `playwright` (`which playwright` kosong).
- Modul Python `playwright` TIDAK ADA (`import playwright` gagal).
- Tidak ada cache browser `~/.cache/ms-playwright`.
- Modul Node `playwright` tidak bisa di-resolve.

**Artinya: skill ini BELUM BISA dipakai sebelum install.** Prasyarat (sekali):

```bash
pip install playwright
playwright install chromium
```

(atau jalur npm: `npm i -D playwright` + `npx playwright install chromium` —
pilih SATU jalur, Python sesuai skill ini.) Download browser ~150–300 MB.
**Verifikasi ulang setelah install** (cek lagi 4 poin di atas) sebelum
menjadwalkan QA otomatis pertama. Jangan janjikan QA otomatis sebelum install
ini selesai.

### 5b. Pola kerja — reconnaissance-then-action

1. Navigasi + tunggu `networkidle` (PENTING: jangan inspeksi DOM sebelum
   `networkidle` di aplikasi dinamis — itu jebakan paling umum).
2. Screenshot / inspeksi DOM → kenali selector dari state yang sudah di-render.
3. Eksekusi aksi dengan selector yang ditemukan (deskriptif: `text=`, `role=`,
   CSS, atau ID).
4. Selalu tutup browser setelah selesai; pakai `sync_playwright()`; Chromium
   headless.

**Helper script repo:** `scripts/with_server.py` ADA di clone
(`~/workspace/skill-skyzee/webapp-testing/scripts/with_server.py`) — mengelola
lifecycle server (satu/lebih server) + menjalankan skrip otomatisasi. Pakai
sebagai black box: jalankan `--help` dulu, panggil langsung. **Jangan baca
source-nya sebelum perlu** (skrip besar, mengotori konteks) dan **JANGAN jalankan
skrip repo tanpa review** — konteks execution-risk (lihat §0). Contoh pakai ada
di `examples/` (element_discovery.py, static_html_automation.py,
console_logging.py).

### 5c. Checklist QA Kantor Live — yang selama ini tidak terverifikasi otomatis

Ini lubang QA nyata dari riwayat build Kantor Live (Des 2026): hal-hal yang
selama ini hanya "diminta Reisy cek sendiri di HP" karena probe audit tidak bisa
mengkliknya. Tiap item = SATU skrip Playwright dengan assert eksplisit
(elemen terlihat + bisa diklik + hasil yang diharapkan muncul) + screenshot
sebelum/sesudah + log console dicek:

- [ ] Klik karakter 3D di ruangan (Lantai 1 + Lantai 2 bursa) → kartu agen yang
      benar terbuka.
- [ ] Gestur kamera: drag (orbit), pinch zoom, pan dua jari / klik-kanan
      (desktop) → kamera bergerak + focus lock lepas saat pan.
- [ ] Tombol "Periksa status pekerja" → hasil cek tampil inline di kartu tugas
      (bukan no-op diam).
- [ ] Toggle "Lihat arahan tugas" → teks arahan muncul/tersembunyi.
- [ ] Gelembung aktivitas 3D: agen yang sedang kerja menampilkan judul tugas
      ASLI dari server; yang lain bergantian ngobrol.
- [ ] Pemilih lantai (Lantai 1 Konten / Lantai 2 Divisi Trader) → ruangan +
      kartu + papan tugas ganti dengan benar.
- [ ] Kartu agen collapse default: hanya tombol "Kasih tugas ke X" yang terlihat;
      form terbuka setelah 1 ketukan.
- [ ] Mode malam (malam hutan / bursa) → tema berubah, papan brand tetap navy +
      tagline amber.
- [ ] Kirim tugas dari form → tugas muncul di papan dengan status antre/jalan +
      hasil tampil setelah selesai.
- [ ] Tidak ada console error di semua halaman di atas (cek log console).

### 5d. Batasan

- Skill ini untuk artefak web LOKAL (Kantor Live). Bukan untuk video Remotion
  (QA video tetap pipeline fb_pro: stills + ffprobe + loudnorm).
- Jangan pakai untuk situs login / media sosial / apa pun yang butuh kredensial.
- Untuk HTML statis: baca file HTML langsung untuk cari selector; kalau gagal /
  tidak lengkap, perlakukan sebagai aplikasi dinamis (§5b).

---

## 6. Sumber — semua yang dipakai playbook ini

| # | Sumber | Lisensi | Dipakai untuk |
|---|---|---|---|
| 1 | coreyhaines31/marketingskills — `copywriting` (SKILL.md v2.3.6 + `references/ai-tells.md`) | MIT | §1 Kira, §2 Tunas |
| 2 | anthropics/skills — `frontend-design` | Apache-2.0 | §4 Builder |
| 3 | anthropics/skills — `webapp-testing` | Apache-2.0 | §5 Builder |
| 4 | nextlevelbuilder/ui-ux-pro-max-skill — `brand` (v1.0.0, claudekit) | MIT | §3 Brand |
| 5 | nextlevelbuilder/ui-ux-pro-max-skill — `design-system` (v1.0.0, claudekit) | MIT | §3 Token |
| 6 | nextlevelbuilder/ui-ux-pro-max-skill — `ui-styling` (v1.0.0, claudekit) | MIT | §3 Token + §4 (prinsip komponen) |

File-file sumber ada di `~/workspace/skill-skyzee/` (lihat `~/workspace/skill-skyzee/INDEX.md`).
Skill `copywriting` punya skill saudara yang TIDAK dikumpulkan (`copy-editing`,
`cro`, `emails`, `popups`, `ab-testing`, `design-skills`) — jangan rujuk mereka
sebagai sumber; yang dipakai hanya `copywriting` + `ai-tells.md`.
Repo ui-ux-pro-max punya skrip Node/Python (`sync-brand-to-tokens.cjs`,
`generate-tokens.cjs`, `search.py`, dll.) — TIDAK dijalankan di playbook ini
(lihat §0 soal execution-risk); token ditulis manual oleh builder.

---

## 7. YANG SENGAJA TIDAK DI-WIRING

Daftar ini supaya tidak ada yang mengira bagian-bagian di bawah ini "ketinggalan" —
semuanya sudah ada di skill fb_pro, sengaja ditolak, atau diputuskan terpisah.

| Yang tidak di-wiring | Alasan (1 baris) |
|---|---|
| `remotion-dev/skills` (resmi Remotion) | SKIP total: repo tanpa file LICENSE + isinya sebagian besar sudah ada di skill fb_pro (verifikasi 6 Des: clone baru identik dengan yang sudah ada). |
| `anatomy` (diagram isometrik) | BUKAN wiring — eksperimen terpisah: uji 1 figur dulu sebelum dijadikan format (opsi Reisy yang tidak dipilih 6 Des). |
| `pptx` (slide) | Tidak cocok: kita tidak bikin slide; konsep carousel sudah ditutup Reisy ("cukup penjelasannya aja", 29 Nov 2026). |
| `blender-skills` (Blender 3D) | Tidak cocok: Blender TIDAK terinstall; pipeline video kita Remotion (Blender disampingkan bareng Manim sejak Nov 2026). |
| `algorithmic-art` (generative art p5.js) | Tidak cocok: tidak ada pipeline p5.js; visual video/cover pakai PIL + Remotion. |
| `gsap-skills` (GSAP) | Sudah ada intinya di fb_pro (aturan motion + easing); runtime GSAP tidak jalan di dalam render Remotion — hanya angkanya yang transfer. |
| `motion-design` (LottieFiles, 12 prinsip Disney) | Sudah ada di fb_pro — diadopsi penuh 20 Nov (§Motion design + R1–R12). |
| `design-system` — bagian SLIDE system | Tidak dipakai: slide = pptx (di atas); yang di-wiring cuma arsitektur token-nya (§3a). |
| ui-ux-pro-max — 4 skill lain (`ui-ux-pro-max` inti, `slides`, `banner-design`, `design`) | Di luar persetujuan: Reisy setuju HANYA 3 skill (brand, design-system, ui-styling). Inti (51 style/194 palet) terlalu luas; slides/banner/design bukan kerjaan kita. |
| `copywriting` — framework struktur halaman (homepage/landing/pricing/feature) | Tidak dipakai: kita tidak bangun landing page; yang di-wiring cuma mekaniknya (diagnosis, gate, AI tells, klaim+unlock). |
| `copywriting` — BAN em dash total | DITOLAK: fb_pro menang — cap 1–2 per naskah (keputusan round 5, 21 Nov 2026). |
| `copywriting` — BAN contrast reveal mentah | DIADAPTASI: "Bukan" diizinkan tepat 1× per naskah sebagai snap hook (aturan fb_pro yang dikunci); di luar itu BAN. |
| `copywriting` — "build a writer" (bangun persona baru) | DIADAPTASI: persona narator SUDAH dikunci (gue/lo, AksaraPikir); yang dipakai cuma uneven density, mixed register, honest limits, opini yang cost something (§2g). |
| Skill saudara copywriting (`copy-editing`, `cro`, `emails`, `popups`, `ab-testing`) | Tidak dikumpulkan — bukan sumber playbook ini. |
| Angka-angka repo (klaim +81% konversi, 80 style, 194 palet, dst.) | Bukan fakta — klaim penulis, belum terverifikasi; tidak dipakai sebagai data. |
| Skrip repo apa pun (`.cjs`/`.py` dari ui-ux-pro-max, `with_server.py`, `search.py`) | Tidak dijalankan tanpa review — konteks execution-risk di folder clone; token + checklist ditulis manual. |

---

## Cara pakai di dispatcher (untuk Bedjo — wiring)

- **Kira** ← §0 + §1 (diagnosis, gate, AI tells, second-gen tells, format COPY AUDIT).
  fb_pro menang kalau bentrok (§0 butir 2).
- **Tunas** ← §0 + §2 (diagnosis, gate saat menulis, caption/cover/CTA/affiliate/Etsy).
- **Bedjo (koordinator) + Tunas + Sinta** ← §0 + §3 (brand token — dipakai saat
  menulis brief cover, packaging, dan saat memeriksa konsistensi brand).
- **Builder (Bedjo, di luar kantor)** ← §3f + §4 + §5 (tulis brand-guidelines +
  token JSON/CSS; checklist anti-template tiap edit artefak; QA Playwright setelah
  install).
- **Trader/Investing TIDAK berubah** — tidak ada bagian playbook ini untuk lantai 2.
- **Yang tidak masuk dispatcher:** §4, §5, §7 (alasan), dan semua file sumber
  (§6) — itu referensi builder, bukan brief agen.
