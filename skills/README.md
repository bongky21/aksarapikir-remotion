# AksaraPikir Skills — Repo Skill Rapi

Kumpulan skill, playbook, dan wiring **milik AksaraPikir** dalam satu tempat, supaya bisa dipakai sewaktu-waktu tanpa bongkar folder kerja yang tersebar. Disusun 15 Desember 2026.

Semua isi repo ini file teks (Markdown/YAML/JSON/Python kecil), total ±1,2 MB. Tidak ada clone pihak ketiga di sini — koleksi pihak ketiga (±800 MB di mesin lokal) hanya dicatat sebagai daftar referensi di file INDEX tiap bidang (nama repo, sumber, lisensi, dipakai untuk apa). Tidak ada kredensial, token, atau data pribadi.

## Peta folder

| Folder | Isi | Pakai untuk |
|---|---|---|
| `video-fb-pro/` | Skill utama video FB Pro (termasuk Format upgrade v2: background meriah, cut 2–3 detik, caption chunk + keyword pop, satu format gabungan) + `evals/golden-cases.md` (28 kasus kegagalan nyata jadi tes regresi) | Produksi video buku/topikal FB Pro AksaraPikir |
| `custom-skills/` | Skill custom lain: affiliate product videos, product photo rendering, eligibility verification, trading level verification | Video affiliate, foto produk, verifikasi kelayakan, cek level trading |
| `konten-viral/` | INDEX koleksi viral-skills + playbook wiring lantai konten | Hook, retensi, packaging, strategi FB |
| `animasi/` | INDEX koleksi animasi @0xsoul + playbook wiring (rossark motion, cartoon-3d-short, mg-styles-15, anidoodle, dll) | Akting karakter, scene kartun 2D di dunia 3D, transisi, sound gate |
| `desain/` | INDEX koleksi Skyzee + playbook wiring (frontend-design anti-template, webapp-testing QA, dll) | Cover/packaging anti-template, QA web artifact |
| `trader/` | INDEX koleksi trader-skills + playbook lantai trader + addendum Hummingbot + audit koleksi | Analisis trading (analisis saja, bukan eksekusi order) |
| `brand/` | Character bible (Maskot Tunas + Blazer B), design tokens, launch kit, script build logo/banner | Konsistensi karakter + identitas visual |
| `evals/` | Evaluasi pasca-konten per video (aturan wajib: tiap konten dievaluasi) | Belajar dari video sebelumnya sebelum bikin berikutnya |
| `rencana-upgrade-skill-2026-12-15.md` | Audit gap skill + rencana upgrade terprioritas | Arah pengembangan skill berikutnya |
| `MANIFEST.md` | Daftar tiap file: sumber asli, tanggal, status | Lacak asal + kesegaran tiap file |

## Urutan baca

1. **Mau bikin video FB Pro:** `video-fb-pro/SKILL.md` → `brand/character-bible.md` → `video-fb-pro/evals/golden-cases.md` (cek jangan ulangi kegagalan lama) → playbook wiring di `animasi/` + `konten-viral/` sesuai kebutuhan beat.
2. **Mau riset/analisis trading:** `trader/wiring/playbook-lantai-trader-belajar-lagi.md` → `trader/INDEX.md` untuk referensi pack-nya.
3. **Mau upgrade skill:** `rencana-upgrade-skill-2026-12-15.md` → evaluasi terakhir di `evals/`.

## Prinsip yang mengikat di semua skill

- **Satu format gabungan** — tiap referensi baru dibedah, kelebihannya dilebur, kelemahannya dicatat sebagai larangan. Tidak ada jalur gaya terpisah.
- **Jalur gratis** — tidak ada langkah berbayar; render cloud pakai GitHub Actions repo publik / Colab gratis / lokal.
- **Fact ledger** — klaim/angka hanya masuk naskah kalau terverifikasi; teks layar dicocokkan ke ledger.
- **Evaluasi wajib** — tiap konten selesai dievaluasi tertulis sebelum serah terima.
- **Arsip langsung** — tiap video selesai langsung dirapikan ke koleksi + Google Drive.

## Cara pakai sewaktu-waktu

- **Baca langsung:** buka file Markdown di repo ini (GitHub web atau clone lokal).
- **Clone:** `git clone https://github.com/bongky21/aksarapikir-remotion.git` lalu buka folder `skills/` (repo terpisah belum bisa dibuat dari connector, 403 izin buat repo)
- **Di mesin Bedjo:** salinan kerja ada di `~/workspace/aksarapikir-skills/`; file asli yang dipakai produksi tetap di lokasi asalnya (lihat MANIFEST) — repo ini salinan rapi, perbarui berkala dari file asli.
