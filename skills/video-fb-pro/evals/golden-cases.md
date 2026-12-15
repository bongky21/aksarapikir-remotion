# Golden Eval Set — Skill FB Pro AksaraPikir

**Dibuat:** 15 Desember 2026 (upgrade U1, audit skill 15 Des 2026) · **Sifat:** aditif — file ini tidak mengubah SKILL.md. Refactor monolit SKILL.md menyusul setelah render 15 Des selesai.
**Sumber kasus:** evaluasi pasca-konten nyata di `~/workspace/evaluasi-konten/` (Alchemy+Same as Ever 29 Nov; Bullying+Black Box 3 Des; Papua+Scout 6 Des; Rupiah+Die With Zero 7 Des; tes 0xsoul 7 Des; Sunpride Part 2 8 Des; Sunpride Part 1 10 Des) + Format upgrade v2 di SKILL.md (15 Des).
**Cara pakai:** tiap perubahan skill/format/pipeline diuji terhadap kasus-kasus ini SEBELUM dipakai produksi. Kasus dinyatakan LOLOS hanya dengan bukti ceknya (angka/stills/grep), bukan klaim. Kasus baru ditambah tiap evaluasi menemukan kegagalan yang belum ada di sini — jangan hapus kasus lama, tandai statusnya.

Format tiap kasus: **Contoh** (video/beat nyata) · **Gejala** · **Aturan yang dilanggar** · **Cek deterministik** (cara membuktikan lolos/gagal tanpa selera).

---

## A. Visual / rig / layout

### G01 — Daun Tunas nempel/menembus panel
- **Contoh:** karhutla; Alchemy Q-02 (daun kiri sentuh panel Goodreads); Same as Ever Q-03 (daun melintasi bar "REKOR BALON"/"MALCOLM ROSS"/chip); Black Box hook (daun kanan nempel panel "RUMAH SAKIT SALAH, DITUTUPIN", celah 0px — padahal render lane mengklaim bersih dari pengukuran scene yang salah); Sunpride Part 1 B4+B11 (bar full-width top 450 memotong ujung daun).
- **Gejala:** daun menyentuh/melintasi tepi panel atau teks; huruf tidak tertutup tapi komposisi kotor. Cacat paling berulang di seri.
- **Aturan:** R8.3 diperketat — celah daun–panel ≥30px; Format v2 poin 1+16.
- **Cek:** stills WAJIB tiap scene berpanel (terutama panel 2 baris/full-width), ukur celah piksel daun–panel per scene di still; satu still per video TIDAK cukup. Lolos = semua scene ≥30px.

### G02 — Gestur draf di luar kemampuan rig
- **Contoh:** Alchemy Q-13 (dua tangan menunjuk dua benda); Same as Ever Q-10/Q-11 (menunjuk bawah layar, menunjuk nama+angka, mengetuk pelipis); Kopi Harford S5 "hitung jari"; CPNS S4 "garuk kepala"; Sunpride Part 1 B5/B8 aproksimasi.
- **Gejala:** draf/brief/gerbang menjanjikan gestur yang render tidak bisa lakukan; makna diselamatkan panel/VO diam-diam.
- **Aturan:** R8.4; batas rig di character-bible §2.3 (7 ekspresi, tangan lingkaran tanpa jari, tangan kanan pegang pensil 150px, reach ≤76px). Tambah pose di rig DULU baru boleh dijanjikan.
- **Cek:** grep draf/brief untuk kata gestur (menunjuk, mengetuk, menghitung jari, garuk, memegang dengan dua tangan) → tiap temuan harus punya pose rig yang namanya disebut, atau diganti gestur lengan yang sah. Stills membuktikan gestur yang benar-benar tampil.

### G03 — Prop di luar zona aman kamera terpotong
- **Contoh:** Sunpride Part 2 v1 — 6 cacat sekaligus: split screen B7 "DI PETE…" terpotong, kartu PANAS B8 keluar frame, node AYAM B4 "AYA…", label "NUTRISI TERSERAP" B5 terpotong, sapi B11 blob tak terbaca, wajan B1 navy-di-atas-navy. Satu render + satu mix terbuang.
- **Gejala:** prop/panel/label keluar frame kanan atau tak terbaca; ketahuan sesudah render penuh.
- **Aturan:** semua prop dalam rentang lokal ±280 (Part 1 aman di ±260); stills diperiksa SEBELUM mix/render penuh.
- **Cek:** audit koordinat prop di data scene (semua x lokal dalam ±280) + stills per beat sebelum render penuh; tidak ada teks terpotong di still mana pun.

### G04 — Panel wrap 2 baris / panel slam terpotong saat pop
- **Contoh:** Alchemy Q-11 ("ALCHEMY • RORY SUTHERLAND • MEI 2019" patah, "2019" sendirian); Same as Ever Beat 3 wrap; Papua panel 27 karakter font 40 = 734px → 1100px saat slam pop 1,5×, terpotong.
- **Gejala:** panel patah baris tidak direncanakan, atau panel slam meluber saat membesar.
- **Aturan:** R8.5; batas aman lebar panel (PIL, font aktual) × 1,5 ≤ 1000px; panel >24 karakter di font 40 harus font lebih kecil/dipendekkan.
- **Cek:** script ukur PIL semua panel sebelum render — tolak bila lebar × 1,5 > 1000px; stills panel 1 baris kecuali wrap yang direncanakan.

### G05 — Teks prop/tombol tidak muat
- **Contoh:** Rupiah tombol "CEK DULU" font 22 (~104px) di tombol 102px → terpotong jadi "CEK DUL"; Kopi Harford judul buku "THE UNDERCOVER" meluber keluar halaman + tabrakan tahun "2005" (judul >10 kar/baris butuh 3 baris + font 24px); tagline "BUKU • PIKIR • CERITA" meluber halaman kanan (Bullying, font 16→13).
- **Gejala:** teks di dalam prop/tombol/halaman buku keluar batas wadahnya.
- **Aturan:** teks prop wajib diukur sebelum render; judul buku panjang dipecah baris + font diturunkan.
- **Cek:** ukur PIL lebar teks (font aktual) vs lebar wadah − 8px untuk tiap prop berteks; stills prove-the-look sebelum render penuh.

### G06 — Caption bocor ke crop cover
- **Contoh:** Die With Zero cover V2 (caption 2 baris "Menurut Perkins, kekayaan" baris pertama ~y1250 bocor ke crop y470–1270); CPNS cover V1 frame 30 (caption 2 baris terpotong tengah huruf, diganti frame 60); Papua cover vs pita caption y≥1290.
- **Gejala:** fragmen caption video ikut masuk cover.
- **Aturan:** crop cover standar y470–1270 HANYA dari frame ber-caption 1 baris pendek (<20 karakter); prop di bawah crop dikomposit vektor, jangan lebarkan crop.
- **Cek:** periksa unit caption di frame sumber cover (dari words/cues) = 1 baris; still cover bersih dari fragmen caption.

### G07 — Info ganda dalam satu frame
- **Contoh:** Alchemy Q-01 — chip beat mengulang kata-per-kata baris pertama panel di 4/7 scene, "PSYCHO-LOGIC" 3× dalam satu frame. Beat label chip akhirnya dimatikan (showLabel:false) di Bullying/Black Box.
- **Gejala:** chip + panel + counter membawa info yang sama; frame ramai tanpa info baru.
- **Aturan:** R8.2 anti-duplikasi label-vs-panel DAN label-vs-counter; draf tidak lagi menulis label beat sebagai elemen layar bila panel+counter sudah membawa.
- **Cek:** stills per scene — tiap elemen teks membawa info berbeda; grep data scene untuk label yang sama dengan teks panel.

### G08 — Kontinuitas state prop berubah off-screen
- **Contoh:** Same as Ever Q-12 (buku prop tertutup Beat 4, terbuka lagi di Payoff tanpa aksi buka); Black Box seg03 kotak hitam menempati slot buku 1 scene lalu buku kembali; Sunpride Part 1 tutup kaleng B8 melayang opacity 0,5 seperti debris sampai akhir beat.
- **Gejala:** prop berubah state/hilang/muncul tanpa aksi terlihat; sisa elemen melayang.
- **Aturan:** perubahan state prop harus terlihat di layar atau dicatat di render-spec sebagai penggantian sementara; elemen pop-off wajib fade-out terjadwal.
- **Cek:** stills berurutan antar beat untuk tiap prop berstate; tidak ada elemen sisa opacity parsial di still akhir beat.

### G09 — Tunas membeku setelah pose settle / ekor scene sepi
- **Contoh:** video lama pose present/read k=1 (bob=0, blink=0, mata beku); CPNS S2 ekor scene: semua motion skrip selesai lokal 221, scene jalan ke 368 hanya flow+drift → freezedetect flag 0,53 dtk; Sunpride Part 1 span sepi sub-ambang 33 flag parameter ketat (blink+daun saja).
- **Gejala:** interval nyaris-diam di tengah/ekor scene; freezedetect flag atau alive diff mendekati nol.
- **Aturan:** flow layer jalan terus semua shot; tiap beat satu motion kontinu kecil sampai ujung scene; Format v2 poin 2+11 (kamera bergerak, cut 2–3 dtk).
- **Cek:** freezedetect (0 flag @ d=1,0; flag parameter ketat diselidiki pixel-diff, bukan diabaikan) + alive diff tanpa interval nyaris-nol (<0,05) + pixel-diff zona maskot per shot.

### G10 — Beat terakhir tidak berakhir di TOTAL (hold akhir kosong)
- **Contoh:** Sunpride Part 2 v1 — 1,5 dtk hold akhir layar navy polos, freezedetect 1 flag; diperbaiki B12 diperpanjang ke TOTAL 133,86 dtk.
- **Gejala:** video berakhir dengan layar kosong/diam sesudah VO selesai.
- **Aturan:** beat terakhir berakhir di TOTAL, endcard/maskot tampil sampai frame akhir; Format v2 poin 7 (penutup loop + pertanyaan komentar).
- **Cek:** still frame terakhir + ffprobe durasi = TOTAL rencana; freezedetect bersih di 2 detik terakhir.

### G11 — Background basic / satu set diam selama satu kalimat
- **Contoh:** format lama pra-15 Des (paruh bawah ~30–35% navy kosong di semua scene Alchemy/Same as Ever/Bullying/Black Box; scene tunggal 20–28 dtk: Same as Ever Beat 1 20,10 dtk, Black Box seg04 27,93 dtk tanpa perubahan visual tengah).
- **Gejala:** penonton menatap set yang sama lama; frame berat atas, bawah kosong.
- **Aturan:** Format v2 poin 1,2,11,12,13,14 — background berlapis meriah, foreground occlusion, kamera bergerak, cut visual 2–3 dtk, prop lokal padat, grading arc. Shot polos sesekali boleh untuk kontras, bukan default.
- **Cek:** stills per sub-shot menunjukkan lapis foreground/mid/background + perubahan sudut/skala tiap 2–3 dtk; kontras background vs caption terbaca di stills (meriah tidak mengorbankan caption).

### G12 — Kontras chip/atribusi melemah di grayscale
- **Contoh:** Same as Ever Q-13 chip "UANG • WAKTU • TENAGA" teks amber di bar semi-transparan; atribusi kecil hilang di thumbnail 10% (Alchemy "SUTHERLAND, TED — PARAFRASA", Taleb/Richards).
- **Gejala:** teks kecil/atribusi tidak terbaca di ukuran feed/grayscale — fungsi buktinya hilang.
- **Aturan:** R8.12 — chip/panel kecil lolos grayscale + 120px; teks putih solid bila amber melemah.
- **Cek:** tes mata segar (thumbnail 10% → siluet → flip → grayscale → zoom 100%) + uji 120px pada stills/cover; rasio kontras terukur dicatat.

---

## B. Naskah / VO / audio

### G13 — VO ngebut di luar band tempo
- **Contoh:** Sunpride Part 1 ~158 wpm (tercepat seri Sunpride; kata "bermereknya/dikaleng/Heath" berisiko ketelan); Die With Zero ~157 wpm; Rupiah ~146 wpm; Part 2 ~141 wpm.
- **Gejala:** kata rapat kurang jelas; listening test keteteran; durasi meleset dari estimasi.
- **Aturan:** Format v2 poin 8 — tempo VO 145–152 wpm, jeda napas antar beat; 158 wpm jangan diulang. Estimasi durasi pakai 150 wpm (bukan 124/138 — keduanya terbukti meleset 25%).
- **Cek:** hitung kata naskah ÷ durasi VO terukur (assembly/words json) = wpm nyata di dalam band; segmen >39 kata dipecah atau speed diturunkan sebelum render.

### G14 — Estimasi durasi/chapter/teaser dari angka paket yang stale
- **Contoh:** Bullying/Black Box estimasi "±80 dtk" vs nyata 120,8/138,5 dtk; Rupiah/Die With Zero estimasi @124 wpm meleset ~25%; Kopi/CPNS dip + chapter paket geser sesudah koreksi naskah (f1465→f1514); chapter paket CPNS masih "10 tahun" padahal naskah sudah 5 tahun.
- **Gejala:** chapter, teaser, dip, durasi di packaging tidak cocok dengan video final.
- **Aturan:** render + packaging SELALU kunci ulang dari words-f33.json/computed.json, jangan dari angka paket; beat <10 dtk digabung ke chapter sebelumnya, teaser <20 dtk diperpanjang.
- **Cek:** chapter timestamp = timestamp kata asli; gate pra-packaging flag beat <10 dtk dan <20 dtk; durasi ffprobe = durasi yang ditulis di packaging.

### G15 — Caption tidak sinkron / dibangun dari estimasi
- **Contoh:** risiko yang selama ini tertahan pipeline NW (sync 85–100% exact, mean |dStart| 0,022–0,037 dtk); caption width dihitung karakter bukan lebar (Black Box "memasang selang napas." 22 karakter = 1137px nyaris sentuh tepi).
- **Gejala:** caption drift dari VO, unit caption meluber tepi, atau chunk tidak berganti sinkron cut.
- **Aturan:** caption dikunci dari word timestamp faster-whisper asli (VO bersih) + Needleman-Wunsch; generator width-aware maks 950px; Format v2 poin 4 chunk 2–4 kata + keyword pop maks 2 baris zona aman.
- **Cek:** sync report (exact match %, mean |dStart|, % dalam ±0,15 dtk) + 0 unit caption >950px + spot-check 7 titik per video.

### G16 — Bed sama berulang / bed di luar band / log bed dari asumsi
- **Contoh:** "Secret Garden" ~99 BPM dipakai karhutla → Alchemy → Same as Ever (3 video, di luar 88–96); Kopi Harford bed 80,7 BPM di bawah band (deviasi jujur); Part 2 bed terukur 95,7 tapi estimator membaca 2–3 BPM rendah (asli ~96–99); bed-bpm-log.md salah tulis "tanpa loop" padahal bed 96 dtk < video 138,5 dtk; judul bed Mixkit 678/871 tidak terverifikasi.
- **Gejala:** bed berulang, BPM di luar 88–96 tanpa catatan, log tidak cocok ukuran nyata, sumber bed/SFX tidak tertulis.
- **Aturan:** R8.8 rotasi bed; Format v2 poin 3 (88–96 BPM, ducking, jangan bed sama 3 video berturut-turut); tiap baris log bed wajib durasi ffprobe; BPM diukur dua metode; trek ambient boleh jangkar periodisitas sekunder yang stabil + dokumentasi jujur; tiap SFX/bed dicatat sumbernya di paket SEBELUM render.
- **Cek:** bed video ini ≠ bed 2 video sebelumnya; BPM terukur dua metode di dalam band atau deviasi tertulis; log bed = ffprobe; CREDITS berisi sumber tiap bed/SFX.

### G17 — Audio cuma diukur, tidak pernah didengar / salah ucap nama-angka
- **Contoh:** semua video sampai 15 Des — QA = loudnorm/F0/onset/transkripsi, listening test selalu menunggu Reisy; kata berisiko: "psycho-logic", "Victor Prather", "Nassim Taleb", "Syed", "Elaine Bromiley", "Picquart", "Callahan", "Refinitiv", "JISDOR", "Sreeya", "bromelain", "Nosrat", angka tahun.
- **Gejala:** salah ucap baru ketahuan Reisy sesudah render; tidak ada daftar kata wajib dengar.
- **Aturan:** R8.6 — daftar kata listening test wajib ada di packaging; loudnorm −14 ±0,5 LUFS, TP ≤ −1 dBTP; verifikasi sambungan loop/jeda VO jendela 0,5 dtk (bukan rata-rata 5 dtk yang menyembunyikan lubang 2 dtk — Black Box).
- **Cek:** loudnorm/TP terukur; transkripsi balik VO vs naskah (kata konten hilang/ditambah = 0); daftar kata listening test tertulis; volumedetect jendela 0,5 dtk di sambungan loop + jeda.

### G18 — Kata slam datang sesudah kata samar / beat menumpuk klaim
- **Contoh:** Sunpride Part 2 Beat 3 "sarinya" terdengar sebelum "ekstrak nanas" yang di-slam; Beat 6 menumpuk 3 klaim + disclaimer dalam 34 kata (kartu 3 cuma ~5 dtk); Beat 8 wording "enzim bukan asam" menghindar; Part 1 B4 memadatkan 3 fase ~16 dtk, fase ketiga opacity 0,4 nyaris tak terlihat.
- **Gejala:** istilah kunci mendarat terlambat; penonton ketinggalan kartu/klaim; kalimat menghindar dari poinnya.
- **Aturan:** kata yang di-slam pertama di kalimatnya; klaim + disclaimer dipisah beat atau diberi jeda tampil; satu fase = satu panel terbaca, jangan opacity 0,4 untuk elemen yang harus dibaca; katakan poin lugas satu kalimat.
- **Cek:** baca naskah per beat — kata slam = kata kunci pertama; hitung klaim per beat ≤2 + disclaimer terpisah; stills tiap fase terbaca penuh.

### G19 — Frasa/format berulang antar video berturut-turut
- **Contoh:** "Sekali lo paham ini..." dipakai di Kopi Harford DAN CPNS 2026 (diterima sebagai suara seri, dilarang video ketiga); CTA "Komen 1 / Komen 2" tanpa legenda muncul di Part 2 lalu terulang di Part 1 belum diperbaiki; pola judul serial "Part N" tidak dikunci di brief.
- **Gejala:** penonton hafal template; CTA menuntut menghafal pemetaan angka→topik.
- **Aturan:** frasa khas maks 2 video berturut-turut; CTA pilihan wajib legenda di layar ("1 = ekstrak • 2 = sapi") atau satu pilihan kata; pola judul serial dikunci di brief sebelum part berikutnya.
- **Cek:** grep naskah/caption 3 video terakhir untuk frasa yang sama; still CTA menunjukkan legenda; judul serial mengikuti pola terkunci.

### G20 — Hook lambat / hook tidak diuji di hulu
- **Contoh:** Bullying hook baru mendarat 9,47 dtk (3 dtk pertama disclaimer); Sunpride Part 1 skor hook 57 WORKABLE (angka lama 71 gugur) baru diketahui pasca-render; Papua HOOK LEAK + Scout CLIFF retensi Sinta menggantung sampai evaluasi, butuh re-render.
- **Gejala:** penonton feed pergi sebelum hook; perbaikan retensi mahal sesudah render.
- **Aturan:** hook tersirat sejak kartu pertama (disclaimer pun membawa hook); uji hook di tahap ide (target ≥65), bukan pasca-render; item retensi diputuskan di paket kantor SEBELUM render; Format v2 poin 15 hook instan frame pertama.
- **Cek:** still 0–3 dtk pertama sudah membawa premis/hook; skor hook tercatat di paket sebelum render; tidak ada item retensi menggantung di vonis SIAP RENDER.

---

## C. Fakta / materi / sensitivitas

### G21 — Angka/klaim karangan atau tanpa ledger
- **Contoh:** karhutla angka MPA "26.304" sempat diklaim terverifikasi padahal tidak ada di disk; metrik BNPB "lahan dalam penanganan" vs satelit burned-area hampir tercampur; hook score 71 yang gugur; klaim "tidak ada edisi Indonesia" Same as Ever yang ternyata ada (Penerbit BACA).
- **Gejala:** angka/klaim di VO/layar tidak ada di fact ledger atau sumbernya tidak bisa ditunjuk.
- **Aturan:** angka yang tidak ada di ledger = tidak ada di video; metrik berbeda cakupan tidak dicampur satu kalimat; koreksi fakta dicatat terbuka, bukan dihapus diam-diam.
- **Cek:** tiap angka/klaim di naskah + teks layar punya f-id ledger; grep artefak final untuk klaim yang dibuang pemeriksa fakta = 0 temuan.

### G22 — Klaim "sebagian"/versi beredar naik ke layar tanpa cek primer
- **Contoh:** Alchemy f-0008 "EDISI DI INDONESIA: BAHASA INGGRIS" bersandar verifikasi file demo; Same as Ever verbatim Richards dijanjikan ledger tapi hilang dari draf (kontradiksi draf-vs-ledger); Bullying seg06 pelajaran umum yang kebetulan cocok versi beredar motif; CPNS klaim "10 tahun" yang sudah dicabut PermenPANRB 18/2026 jadi 5 tahun — diselamatkan gate W2-06 sebelum render.
- **Gejala:** teks layar/VO bersandar sumber tidak langsung, aturan basi, atau kontradiksi internal paket.
- **Aturan:** R8.10 — teks layar dicek terhadap LEDGER, bukan cuma draf; klaim sebagian tidak naik layar tanpa cek ulang sumber primer hari yang sama; kutipan payoff wajib sumber primer dibuka langsung atau turun jadi parafrasa; aturan/harga/tanggal hidup dicek ulang di hari render + hari posting.
- **Cek:** daftar teks layar dicocokkan satu-satu ke ledger; tanggal akses tiap angka hidup tertulis di layar/packaging; gate fakta terakhir sebelum render tercatat.

### G23 — Label merek salah nempel / framing produk menyesatkan
- **Contoh:** aturan Sunpride — label Sunpride dilarang nempel daging/susu (Bonanza Beef + Hometown Dairy beda merek, satu grup); pakan ayam = ekstrak nanas/bromelain BUKAN limbah mentah; biogas dari limbah cair pabrik BUKAN kotoran sapi; 1984 = ekspor nanas kaleng, sapi 1987, GGL 1990; framing "baru" Part 1 menyandarkan lini ritel 2023, bukan peluncuran baru; visual diagram ditulis seolah foto produk.
- **Gejala:** merek/proses/kronologi tertukar; ilustrasi diklaim foto; "baru" tanpa menyebut barunya apa.
- **Aturan:** hanya fakta ledger yang masuk VO/teks layar; atribusi klaim perusahaan ("menurut Sreeya/GGF"); jangan tulis "foto" untuk ilustrasi; teaser part berikutnya diverifikasi dari ledger utuh terlampir, bukan kutipan.
- **Cek:** grep naskah/teks layar/caption untuk pasangan merek-produk yang dilarang; stills tidak ada label salah; ledger part terkait terlampir utuh di brief QA.

### G24 — Materi sensitif bocor ke naskah
- **Contoh:** draf Rara sempat menulis nama lengkap korban bullying Malang; laporan Bima memuat inisial + sekolah + detail grafis — semuanya ditahan Kira sebelum naskah; Papua tanpa angka korban/nama/detail grafis/memihak.
- **Gejala:** nama/inisial/sekolah/alamat/foto anak di bawah umur, detail grafis, kronologi belum terverifikasi, atau angka korban masuk artefak mana pun.
- **Aturan:** gate sensitivitas Kira di hulu; tiap baris VO menyentuh fakta kasus wajib f-id atau label "pelajaran umum"; cek ulang berita di hari posting untuk topikal.
- **Cek:** grep semua artefak final (naskah, teks layar, caption, deskripsi) untuk nama/inisial/sekolah/detail terlarang = 0; checklist cek-ulang hari posting tertulis di packaging.

### G25 — Harga/link dibake ke video
- **Contoh:** shampoo Citra Ayu harga Rp59.780 menempel di VO + layar + cover; link affiliate belum ditempel = tidak ada komisi; slot affiliate deskripsi Black Box ditahan kosong (benar, tidak diisi link karangan).
- **Gejala:** harga berubah → video salah di 3 tempat; link karangan/kedaluwarsa.
- **Aturan:** harga hanya di caption; link affiliate ditempel Reisy dari akunnya; slot kosong ditandai [DITAHAN], jangan diisi karangan; cek harga di link sebelum posting.
- **Cek:** grep naskah/teks layar/cover untuk pola harga (Rp + angka) = 0 kecuali memang topiknya harga terverifikasi bertanggal; packaging menyebut status link + cek harga.

---

## D. Copywriting / packaging / proses

### G26 — Judul di luar DNA / cover gagal stranger test
- **Contoh:** judul Alchemy 55 karakter kepotong di mobile ("Lo Beli Minuman Mahal yang Rasanya..."); judul tanpa "lo" dua kali beruntun (Same as Ever, Bullying — pengecualian harus dicatat); cover Part 2 V2 gagal stranger test; headline cover 5 kata kena flag thumb-length; sub cover mengulang badge PART.
- **Gejala:** judul kepotong, cover tidak menjelaskan topik ke orang asing, rekomendasi cover berbalik sesudah pilihan judul.
- **Aturan:** judul 43–50 karakter, "lo" di awal (pengecualian duka/topikal dicatat tertulis); kandidat di luar DNA ditulis jujur kepotongannya; cover maks ±4 kata + jangkar konteks + 0 kata sama judul; pasangan judul+cover dikunci bersama; uji 120px ikut menentukan rekomendasi.
- **Cek:** hitung karakter judul; still cover 120px terbaca + stranger test (orang asing tahu topiknya); 0 kata bersama judul-cover; pasangan terkunci tertulis di packaging.

### G27 — Caption FB di luar band / disclaimer menempel pasca-QA
- **Contoh:** Bullying caption 620 karakter (disclaimer +58 ditempel sesudah QA); Part 2 caption 617 di batas atas; target seri 450–550, target perbaikan 560–590 untuk serial padat.
- **Gejala:** caption jebol target karena ruang disclaimer/teaser/CTA tidak dialokasikan sejak draf.
- **Aturan:** alokasi ruang disclaimer + teaser + CTA sejak draf; topik di baris 1, buku+tahun baris 1–2, maks 5 hashtag, 1 pertanyaan penutup.
- **Cek:** hitung karakter caption final di dalam band yang dinyatakan packaging; struktur baris terpenuhi.

### G28 — Proses: brief/lampiran tidak utuh, render dianggap selesai tanpa verifikasi
- **Contoh:** lampiran teks pengganti P1 terpotong memblokir audit Sinta (Part 1 tugas 105); brief audio salah hitung cue JSON (9 vs nyata 6/7); re-render Rupiah terpotong restart runtime, file di disk masih v1; tag log mix hasil adaptasi tidak terganti semua; SFX spesifik Edo tidak ada file literalnya, diganti substitusi library.
- **Gejala:** QA mengaudit ringkasan bukan file utuh; render "selesai" padahal file lama; substitusi tidak tercatat.
- **Aturan:** brief QA berisi file utuh; hitung isi file sebelum menulis brief; sesudah interupsi apa pun verifikasi mtime + ukuran + ffprobe output sebelum menganggap render selesai; substitusi SFX/bed dicatat di packaging + CREDITS, bukan disembunyikan; stills diperiksa sebelum mix.
- **Cek:** daftar lampiran brief = file utuh di disk; mtime/ukuran/durasi output cocok render terakhir; CREDITS lengkap; tidak ada sesi render tanpa hasil akhir terkonfirmasi yang dianggap selesai.

---

## Cara menambah kasus baru
1. Tiap evaluasi R8 menemukan kegagalan yang belum terwakili → tambah kasus G## berikutnya dengan contoh nyata (video/beat), bukan hipotesis.
2. Kasus yang sudah 3 video berturut-turut lolos dengan bukti cek boleh ditandai "stabil" — tetap tidak dihapus.
3. Perubahan skill/format wajib menyebut kasus mana yang diuji dan hasilnya di evaluasi video berikutnya.
