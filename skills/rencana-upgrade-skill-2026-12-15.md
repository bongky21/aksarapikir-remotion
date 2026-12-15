# Audit Gap Skill Bedjo vs Praktik AI Agent Canggih — Rencana Upgrade

**Tanggal:** 15 Desember 2026 · **Pemicu:** Reisy — "lo banyak belajar deh djo, ai agent lain udah canggih2 lo masih jadul nih skillnya"
**Metode:** inventaris file nyata di workspace + riset web praktik terkini (Des 2026), prioritas repo/dokumentasi primer. Riset teks saja; produksi 2 video hari ini tidak diganggu.

---

## 1. Inventaris: yang kita punya, per bidang

### Video (FB Pro) — KUAT di aturan, LEMAH di eksekusi terukur
- `~/workspace/custom-skills/fb_pro_book_videos/SKILL.md` — **859 baris**, 7 ronde riset + evaluasi R8 + Format upgrade v2 (15 Des: background meriah berlapis, cut 2–3 detik ilmu @Cupang1997, caption chunk+pop, satu format gabungan, kelemahan referensi dilarang ikut).
- Koleksi pendukung besar: `konten-skills/` (22 repo viral), `skill-skyzee/` (12 skill), `skill-0xsoul/` (~705 MB, 10 repo: rossark-motion, claude-animated-shorts/cartoon-3d-short, mg-styles-15, anidoodle, hyperframes, sakuga-vfx).
- Bukti hasil: 24 video terarsip, evaluasi pasca-konten tertulis per video di `evaluasi-konten/`.
- **Jadul/kosong:** skill fb_pro adalah **monolit 859 baris** — standar Agent Skills terkini merekomendasikan body SKILL.md <500 baris / <5.000 token dengan detail di `references/` (progressive disclosure). Monolit = agent membaca semuanya tiap kali, aturan lama dan baru bertumpuk, risiko pilih aturan basi. Tidak ada **eval/golden set** untuk skill: perubahan skill tidak pernah diuji regresi, hanya dinilai dari video berikutnya. Tidak ada **component library scene** yang reusable — tiap video generator-nya ditulis ulang (gen_part1.py, gen_part2.py, dst).

### Karakter — KOSONG (gap paling terlihat)
- Maskot Tunas: rig SVG terbatas (7 ekspresi, tangan lingkaran, pensil di tangan kanan), aturan tersebar di skill + memori.
- Blazer B "fresh": master + multi-view ada, tapi **character bible kosong** — tidak ada descriptor verbatim, reference sheet terkurasi, pose/expression library. Akibat nyata: cover masih frame-Tunas, bukan close-up Blazer B seperti brief.
- Praktik terkini (workflow konsistensi karakter AI): character bible ditulis **sebelum** generate apa pun — descriptor 40–70 kata yang dicopy verbatim tiap prompt, reference sheet 5–9 gambar, identity block terpisah dari scene block, keyframe-first lalu animate. Kita belum punya satu pun dari itu sebagai dokumen resmi.

### Riset/fakta + copywriting — KUAT
- Fact ledger boleh/jangan per video, Kira anti-slop, Sinta QA, hook/STAKES, enumerasi counter layar. Ini di atas rata-rata pipeline AI video publik yang umumnya tanpa fact-check sama sekali.
- **Gap:** tidak ada skill viral **Bahasa Indonesia** (semua referensi Inggris/Mandarin; transfer retensi Shorts/TikTok ke FB Pro belum teruji dengan data sendiri karena belum ada video terkonfirmasi terposting + analytics loop). Copywriting kuat di aturan, lemah di **pengukuran**: hook tidak pernah di-A/B test.

### Audio — CUKUP, belum terverifikasi telinga
- VO f33 terkunci, caption sinkron timestamp faster-whisper + Needleman-Wunsch, loudnorm −14 LUFS, bed rotasi 88–96 BPM, sound design + ducking (baru di format v2).
- **Gap:** audio tidak pernah listening test oleh Bedjo (temuan evaluasi berulang); tidak ada metrik otomatis (mis. WER transkripsi balik VO vs naskah) untuk menangkap salah ucap nama/angka sebelum Reisy dengar.

### Render/infra — TITIK TERLEMAH
- Render lokal ±55 menit/video di VM 1,5 CPU. Render paralel GitHub (coldframe) keblokir: snapshot push connector maks 16 MiB UTF-8 tanpa biner, proyek 55,8 MiB; workflow tidak bisa di-trigger dari connector.
- **Preview-first belum jadi kebiasaan:** praktik Remotion + coding agent terkini = iterasi di Studio/stills, render penuh hanya setelah preview benar. Kita masih render penuh lalu QA — kegagalan mahal.
- AI video generator region-blocked untuk Bedjo (403, Okt 2026) — jalur Veo/Kling/Runway tidak tersedia langsung; referensi Cupang membuktikan kualitasnya, tapi juga drift-nya.

### Multi-agen — KUAT secara konsep, belum terukur
- Kantor Live 21 agen, workflow bertahap Ide+Riset → Produksi → Koreksi → QA, status jujur, vonis gerbang. Ini setara pola pipeline publik terkini (AgentCut 6 agen MIT; OpenDirector 9 agen; OpenMontage 12 pipeline/500+ skill AGPL-3.0; VideoAgents 119 agen GPL-3.0) — bedanya mereka mengorkestrasi **API video berbayar**, kita mengorkestrasi teks + render kode sendiri.
- **Gap:** tidak ada manifest pipeline deklaratif (YAML stage + gate + kriteria lulus) yang bisa diaudit; tidak ada eval per agen; hasil kantor teks-only maks 60rb karakter.

### Affiliate — ADA fondasi, belum jadi sistem
- Skill `affiliate_product_videos`, `product_photo_rendering`, karakter Blazer B, 1 video affiliate beneran (shampoo Citra Ayu). Belum ada komisi pertama.
- Praktik terkini TikTok Shop: hybrid — produk asli difilmkan/difoto nyata, AI mengerjakan hook variants + scene tanpa produk + caption; 3 hook × 1 body untuk testing; disclosure AI wajib; produk di layar harus sama dengan yang diterima pembeli. Volume menang: batching produk + template script 80% reusable.

### Trading — KUAT di disiplin, kosong di bukti
- Playbook trader, triple-barrier, kill switch, budget checker, Hummingbot dipelajari + diadopsi sebagian, vonis matematis jujur. Analisis-only, tidak eksekusi.
- **Gap:** expectancy N=0, belum ada backtest offline dari candle historis, trial demo belum dievaluasi. Ini gap bukti, bukan gap skill.

### CPNS — cukup untuk fase dokumen
- Materi SKD/SKB, bukti akreditasi, kartu unggah. Gap berikutnya: sistem latihan spaced-repetition + tryout terukur, bukan skill baru.

---

## 2. Praktik agent canggih terkini (dengan sumber)

1. **Agent Skills jadi standar terbuka** (Anthropic Okt 2025, open standard Des 2025, 70+ platform): SKILL.md + `scripts/` + `references/` + `assets/`, progressive disclosure 3 tahap, body ideal <500 baris. Skill yang bagus punya **evaluation evidence** (skenario PASS/FAIL, baseline vs revised). Riset awal: skill terkurasi fokus membantu; manfaat menyusut bila agent harus memilih dari banyak skill mirip.
2. **Remotion + coding agent = video sebagai software:** frame adalah fungsi deterministik React; Remotion merilis **official agent skills** (`npx remotion skills add`, 15 skill: best-practices, create, markup, studio, render, docs). Aturan emas: **preview first, render after** — iterasi stills/Studio, jangan render MP4 penuh untuk iterasi.
3. **Render cloud terdistribusi itu murah dan cepat — di Lambda:** contoh terukur resmi Remotion: video 1 menit $0,017–0,021 dan ±16–19 detik; 10 menit HD $0,103–0,108 ±1 menit (compute saja, di luar S3/egress/logs; lisensi gratis untuk individu/tim ≤3). Ini beda kelas dari coldframe GitHub yang kita perjuangkan.
4. **Pipeline multi-agen video publik** (AgentCut MIT, OpenDirector, OpenMontage AGPL-3.0 27rb+ stars, VideoAgents GPL-3.0): pola bersama = stage director skill per tahap, manifest deklaratif, human sign-off gates, storyboard/character/location agent terpisah, render worker. Lisensi AGPL/GPL = ambil polanya, jangan copy kodenya ke produk komersial tanpa paham kewajiban.
5. **Konsistensi karakter = disiplin, bukan model:** character bible dulu, descriptor verbatim, reference sheet, keyframe-first, identity block vs scene block, QC drift sebelum publish.
6. **Retention engineering terukur:** keputusan lanjut/nonton terjadi di 3 detik pertama; cut 1,5–3 detik untuk edukasi/lifestyle; pattern interrupt tiap 3–5 detik; caption dinamis menaikkan watch time (klaim vendor bervariasi, arahnya konsisten); struktur hook 0–0,8s visual interrupt → 0,8–2s specificity anchor → 2–3s open loop. Angka persisnya dari blog/vendor — perlakukan sebagai hipotesis untuk diuji dengan analytics sendiri, bukan hukum.
7. **Eval agent = golden dataset + regression gate:** dataset kasus terkurasi berversi, deterministic checks murah tiap perubahan, LLM-as-judge untuk rubrik, gate memblokir regresi. Ini pembeda pilot vs production.
8. **Affiliate AI UGC 2026:** hybrid produk nyata + AI variants, 3-hook test matrix, disclosure, product proof file, batching mingguan.

---

## 3. Rencana upgrade terprioritas

### Langsung terapkan sendiri (tanpa biaya/keputusan Reisy)

**U1. Refactor skill fb_pro jadi progressive disclosure + golden eval set** — *hari ini–minggu ini, effort sedang, dampak tinggi.*
Pecah 859 baris jadi SKILL.md ramping (<500 baris: aturan inti + format v2) + `references/` per topik (hook, rig, audio, packaging, evaluasi, arsip riset ronde 1–7) + `scripts/` QA deterministik (cek loudnorm, freezedetect, sinkron caption, kontras stills, ukuran file). Buat golden set 20–30 kasus dari kegagalan nyata (daun nempel panel, VO 158 wpm, frasa berulang, label Sunpride di daging, angka karangan) — tiap perubahan skill diuji ke kasus itu sebelum dipakai. Ini upgrade "agent canggih" paling mendasar: skill berhenti jadi tumpukan catatan, jadi sistem yang bisa diuji.

**U2. Preview-first + component library scene** — *minggu ini, effort sedang, dampak tinggi ke kecepatan.*
Adopsi pola Remotion official skills: stills per beat/sub-shot wajib lolos sebelum render penuh; ekstrak komponen reusable (background berlapis, foreground occlusion, caption chunk+pop, kartu sitasi, progress bar, diagram lingkaran) jadi library bersama, bukan ditulis ulang per video. Render gagal ketahuan di stills menit-an, bukan sesudah 55 menit.

**U3. Character bible Tunas + Blazer B** — *hari ini–minggu ini, effort kecil–sedang, dampak tinggi ke konsistensi + cover.*
Dokumen resmi: descriptor verbatim, reference sheet terkurasi dari aset yang sudah ada, pose/expression library sesuai rig, aturan cover close-up Blazer B. Reisy cukup memilih/menyetujui versi finalnya sekali.

**U4. QA audio otomatis (WER balik)** — *minggu ini, effort kecil.*
Transkripsi balik VO final pakai faster-whisper, bandingkan ke naskah, tandai kata yang meleset (nama, angka, istilah) sebelum listening test Reisy. Menutup temuan evaluasi berulang "audio tidak pernah dicek".

**U5. Manifest pipeline kantor deklaratif** — *minggu ini, effort sedang.*
Stage + gate + kriteria lulus tertulis per divisi (pola OpenMontage, tanpa copy kode AGPL), supaya vonis SIAP RENDER/PERBAIKI bisa diaudit dan tidak bergantung ingatan koordinator.

**U6. Sistem affiliate hybrid siap jalan** — *minggu ini, effort sedang, dampak langsung ke komisi pertama.*
Product proof file per produk, template script 80% reusable, 3 hook × 1 body, checklist disclosure + harga/link. Tinggal menunggu produk + link dari Reisy.

**U7. Backtest offline Setup A dari candle historis** — *minggu ini, effort sedang.*
Menjawab expectancy yang sekarang N=0 dengan data, tetap analisis-only. Prasyarat sebelum uang asli apa pun.

**U8. Latihan CPNS spaced-repetition + tryout terukur** — *setelah dokumen submit, effort kecil.*

### Butuh keputusan/biaya Reisy (seminimal mungkin)

**U9. Render cloud beneran: Remotion Lambda** — *keputusan + akun AWS + biaya ±$0,02/menit video.*
Ini lompatan kecepatan terbesar yang tersedia: render menit-an, bukan 55 menit. Butuh akun AWS atas nama Reisy + billing + access key via Secure Vault. Alternatif gratis tetap coldframe GitHub dengan restrukturisasi (kode via snapshot, aset di Drive, trigger on:push) — lebih rapuh, tetap butuh satu aksi Reisy. Rekomendasi: Lambda bila Reisy oke biaya receh per video; coldframe bila mutlak gratis.

**U10. AI video generation untuk scene tertentu** — *keputusan + biaya API.*
Region-blocked untuk Bedjo; jalur realistis: Reisy generate klip sendiri (AI Studio/fal.ai) untuk b-roll/scene yang tidak bisa digambar kode, Bedjo rakit. Risiko drift konsistensi (pelajaran Cupang) — pakai hanya dengan character bible + keyframe-first. Bukan pengganti format gabungan.

**U11. Analytics loop FB Pro** — *butuh Reisy posting + berbagi angka retensi.*
Tanpa data retensi asli, semua aturan hook/cut adalah hipotesis pinjaman. Satu video terposting + kurva retensinya lebih berharga dari 10 skill baru.

---

## 4. Yang TIDAK dianjurkan (hype/jebakan)

- Mengadopsi OpenMontage/VideoAgents utuh: lisensi AGPL/GPL, butuh API berbayar + GPU, mengganti sistem yang sudah jalan dan teruji untuk Reisy.
- Mengejar fotorealisme AI video sebagai format utama: drift, biaya per klip, region block, dan bertabrakan dengan konsistensi brand.
- Menambah koleksi skill lagi sebelum yang ada di-refactor + dievaluasi: riset menunjukkan manfaat menyusut saat pilihan skill mirip menumpuk. Kita sudah punya ~800 MB koleksi; masalahnya bukan kurang bahan, tapi kurang sistem.
- Blender MCP / 3D penuh: belum ada kebutuhan yang membenarkan effort-nya untuk format sekarang; cartoon-3d-short adalah jembatan yang cukup.

---

## Sumber utama

- Remotion official agent skills + preview-first: https://twelve-pages.com/guides/creative-media/remotion-and-coding-agents-programmatic-video
- Remotion Lambda cost example (resmi): https://www.remotion.dev/docs/lambda/cost-example
- AgentCut (MIT): https://github.com/calderbuild/agentcut
- OpenDirector: https://github.com/seme-org/open-director
- VideoAgents (GPL-3.0): https://github.com/AgenticsWorld/VideoAgents
- OpenMontage deep dive (AGPL-3.0): https://guancyxx.cn/en/blog/openmontage-agentic-video-production-system
- Character consistency workflow: https://domer.io/blog/consistent-ai-character-video-workflow-guide
- Agent Skills standard + progressive disclosure: https://theaiengineering.com/articles/agent-skills
- Agent eval/golden dataset: https://www.conceptualise.de/en/blog/ai-agent-evaluation-testing-harness
- Retention engineering: https://techvea.com/blog/viral-retention-psychology-editing-2026
- AI TikTok Shop affiliate workflow: https://imggen.si/articles/ai-tiktok-shop-videos-affiliate-workflow-rules/
