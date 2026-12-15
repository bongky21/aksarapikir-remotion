# Playbook Belajar Lagi — Lantai Trader Kantor AksaraPikir

> Disusun 7 Des 2026, atas perintah Reisy (11:02 WIB): skill divisi trading dinilai
> masih kurang — divisi belajar lagi dari GitHub + sumber lain + statistika, lalu terapin.
> HANYA bagian baru/terbaru. Melengkapi dokumen yang sudah ada — BUKAN menggantikan:
> `~/workspace/trader-skills/riset-crypto-pemula.md` (briefing starter),
> `~/workspace/goals/trial-3-hari-trading-crypto-demo-binance/files/trial-3-hari-crypto-demo-binance.md`
> (trial 4–6 Des), `plan-instrumen-lain-*.md` (fase 2),
> `~/workspace/goals/trial-3-hari-trading-crypto-demo-binance/files/riset-plan-uang-asli-5jt.md`
> (vonis 10%/hari, task 56). Kalau ada aturan yang bentrok, aturan lantai yang sudah
> disepakati (risiko 1%, pagar harian/mingguan, stop wajib, paper/demo default) yang menang.
> Siap dimuat ke brief subagent tiap agen lantai Trader (Taka, Nadia, Damar, Sari, Rangga,
> Wira, Putri). Investing hanya disebut di §8 — sisanya tidak berubah.
>
> Sumber: 31 repo `~/workspace/trader-skills/` (audit 7 Des 2026,
> `~/workspace/trader-skills/audit-koleksi-skill-trading.md`, 48 SKILL.md dibaca) +
> 33 sumber baru (riset 7 Des 2026 — skill GitHub, paper akademik, artikel; daftar
> lengkap di §11). Rumus di playbook ini dikutip dari sumbernya; yang belum terverifikasi
> penuh ditandai.

## 0. Aturan adaptasi — berlaku untuk SEMUA agen

Aturan lantai yang TIDAK BOLEH dilanggar bagian baru ini: analisis/riset/rencana/evaluasi
saja — TIDAK eksekusi order, TIDAK terhubung akun trading, TIDAK janji profit, TIDAK
sinyal beli ("beli sekarang"); Reisy yang memutuskan dan mengeksekusi sendiri; paper/demo
default; stop-loss wajib; risiko maks 1% per trade; pagar rugi harian 2% / mingguan 5% /
pause −10% / stop −20%; pasar Reisy sekarang: crypto spot BTC/ETH (fase 2: XRP/SOL/TRX/
ADA/LINK/BNB/AVAX, semua bersyarat); venue Reisy: aplikasi Binance — platform luar,
BUKAN PAKD (lihat §0.1B; prasyarat lama "whitelist OJK" jadi trade-off, bukan syarat
mutlak — keputusan ada di Reisy); jam trading trial
19.00–21.00 WIB, flat-by 21.30 WIB; modal kerja Rp5.000.000 (uang asli) / Rp10.000.000
(virtual trial — jangan campur angkanya).

### 0.1 KOREKSI FEE — baca ini dulu, angka lama ada yang dobel-hitung

Struktur fee Indodax Pro (pasar IDR) yang berlaku sejak **25 Nov 2026** — terverifikasi
tiga arah 7 Des 2026: blog resmi Indodax ("Informasi Penyesuaian Biaya Bursa",
25 Nov 2026, PMK 50/2025, migrasi bursa ke ICEx) + tabel rincian dari Indodax Help Center
(via Top100CEX) + cek silang CoinEdition 1 Des 2026:

|  | Maker | Taker |
|---|---|---|
| Beli (service + bursa) | 0,1111% | 0,2111% |
| Jual (service + bursa + PPh 0,21%) | 0,3211% | 0,4211% |
| **Round-trip all-in** | **0,4322%** | **0,6322%** |

**PPh 0,21% SUDAH ada di dalam angka jual — JANGAN ditambah lagi 0,21% di atas
round-trip.** Dokumen riset task 56 menulis "round-trip maker 0,4322%/taker 0,6322% +
PPh 0,21%" — baca sebagai all-in (PPh termasuk), bukan 0,4322% + 0,21% = 0,6422%.
Audit koleksi sempat mengulang kekeliruan yang sama (0,6322% + 0,21% ≈ 0,84%) — SALAH,
dikoreksi di sini. Angka benar per round trip: maker Rp4.322 / taker Rp6.322 per
Rp1.000.000 notional. Bursa sekarang **ICEx** (bukan CFX — bursa IDR naik dari 0,00555%
jadi 0,0111% saat migrasi 25 Nov 2026); dokumen lama yang menulis CFX sudah kedaluwarsa
untuk urusan fee. Min order Pro Rp25.000; order Rp10.000–24.999 diarahkan ke Lite
(dikenakan fee taker). **Spread/slippage pasangan IDR TIDAK punya angka terverifikasi** —
semua hitungan fee di playbook ini BELUM termasuk spread/slippage; biaya riil lebih
besar. Fee berubah — cek ulang di halaman fee Indodax sebelum dipakai untuk keputusan.

**KOREKSI VENUE 7 Des 2026 11:26 WIB: Reisy trading pakai aplikasi Binance — angka
Indodax di §0.1 ini dan §9.1–9.4 BUKAN lagi dasar hitungan; dasar hitungan sekarang
§0.1B (Binance). Angka Indodax dipertahankan sebagai pembanding + opsi PAKD.**

### 0.1B KOREKSI VENUE (7 Des 2026, 11:26 WIB) — Reisy trading di Binance, BUKAN Indodax

Reisy mengoreksi 11:23 WIB: dia trading pakai aplikasi Binance. **Semua hitungan
Indodax di §0.1 dan §9.1–9.4 SEKARANG HANYA PEMBANDING** (opsi PAKD) — dasar
hitungan venue Reisy adalah Binance di bawah ini.

**Fee spot Binance (tier Regular, terverifikasi 7 Des 2026 dari 7 sumber independen
yang membaca halaman fee resmi Binance Sep–Nov 2026 — MEXC 7 Sep, TradingPrimer
5 Sep + 17 Okt, Toolworks Nov + screenshot binance.com/en/fee/trading 7 Nov,
Backcom 20 Nov, CountRoom 17 Nov, Dexsheet Des, AlphaPoint Okt 2026):**
maker 0,10% = taker 0,10% per sisi; **pulang-pergi 0,20%**; bayar pakai BNB: diskon
25% → 0,075%/sisi, pulang-pergi 0,15%. **Maker = taker di tier Regular — aturan
lama "utamakan maker" TIDAK BERLAKU di Binance** (maker baru lebih murah di VIP 1:
0,090%, butuh volume 30 hari ≥ US$1jt + ≥5 BNB — jauh di luar modal Reisy). Yang
berlaku: utamakan diskon BNB. Pair USDC: taker 0,095% (0,07125% pakai BNB).
Fee dipotong dari aset yang diterima. Fee bisa berubah — cek di aplikasi sebelum
keputusan uang asli.

**Pajak — INI YANG MEMBALIKKAN VONIS (PMK 50/2025, berlaku 1 Agt 2025, terverifikasi
7 Des 2026 dari teks PMK via DJP + Mobee + InfoHukum + PenyuOnCore + kajian PKN STAN):**
- PPh Pasal 22 final atas PENJUALAN (dan swap): **0,21% di PAKD dalam negeri
  (dipotong otomatis platform)** vs **1% di platform luar negeri** — dari NILAI
  TRANSAKSI KOTOR, bukan dari untung; rugi pun tetap kena; beli tidak kena PPh;
  penyerahan aset kripto tidak kena PPN.
- **Binance BELUM ditunjuk DJP sebagai pemungut** (tidak ada bukti per 7 Des 2026;
  kajian PKN STAN memakai Binance sebagai contoh platform yang TIDAK ditunjuk;
  Nov 2026 pemerintah baru "berencana menunjuk" platform luar). **Jadi Reisy wajib
  menghitung, menyetor, dan melaporkan sendiri PPh 1% itu lewat SPT Masa PPh
  Unifikasi (bulanan, via Coretax)** — Pasal 20–22 PMK 50/2025. Tidak ada potongan
  otomatis bukan berarti bebas kewajiban.
- PPN atas jasa platform (12% × 11/12 dari fee) hanya untuk platform PKP Indonesia —
  Binance global bukan PKP, jadi tidak ada PPN atas fee Binance.

**Biaya per trade (notional Rp1jt, stop 5%, target 1,5R, 1R = Rp50.000):**

| Venue | Fee RT | Pajak/trade | Total/trade | Dalam R |
|---|---|---|---|---|
| Binance standar + PPh 1% | Rp2.013 | Rp10.125 | **Rp12.138** | **0,2428R** |
| Binance BNB + PPh 1% | Rp1.509 | Rp10.125 | **Rp11.634** | **0,2327R** |
| Binance standar TANPA pajak | Rp2.013 | Rp0 | Rp2.013 | 0,0403R |
| Tokocrypto taker (PAKD) | Rp6.598 | sudah termasuk | Rp6.598 | 0,1320R |
| Tokocrypto maker (PAKD) | Rp4.586 | sudah termasuk | Rp4.586 | 0,0917R |
| Indodax taker (PAKD) | Rp6.375 | sudah termasuk | Rp6.375 | 0,1275R |
| Indodax maker (PAKD) | Rp4.362 | sudah termasuk | Rp4.362 | 0,0872R |

(Metode: fee per sisi dihitung dari nilai transaksi sisi itu; rata-rata menang/kalah
pada p=50%. Angka Indodax dihitung ulang dengan metode yang sama — beda <1% dari
angka lama Rp6.322/Rp4.322, tidak mengubah vonis lama.)

**Tiga fakta yang mengubah segalanya:**
1. **Pajak 1% (Rp10.125) = 5× fee Binance (Rp2.013) = 83% dari total biaya.**
   Fee Binance memang termurah — tapi pajaknya yang menentukan.
2. **Binance + pajak (Rp12.138) hampir 2× LEBIH MAHAL dari Indodax taker (Rp6.375)
   dan Tokocrypto taker (Rp6.598).** Binance hanya "lebih murah" kalau PPh 1%-nya
   TIDAK dibayar — dan itu bukan rencana yang bisa dipakai (kewajiban hukum nyata,
   DJP punya jalur penunjukan + pertukaran data CARF; utang pajak + denda bisa datang
   belakangan).
3. **Fee drag 10 trade/hari di Binance + pajak = Rp121.380/hari (2,43% modal) —
   LEBIH BESAR dari target Rp100rb/hari itu sendiri.** Biaya harian saja sudah
   melampaui target.

**Aturan baru yang mengikuti:**
- **Stop 2% DIBLOKIR di Binance + pajak** (biaya 0,60R/trade = 60% jatah risiko).
  Stop default tetap 5%; stop 8% lebih murah biaya (0,15R) tapi butuh gerak 12% ke
  target — jarang intraday.
- **Prefer BNB, bukan prefer maker.** Diskon BNB 25% menghemat Rp504/trade
  (0,01R) — kecil, tapi satu-satunya tuas fee yang ada di tier Regular.
- **Jurnal Wira wajib mencatat pajak 1% per penjualan** (Rp) + venue — tanpa ini
  expectancy bersih di Binance tidak bisa dihitung (§7).
- **Demo Binance TIDAK memotong fee/pajak** (dana virtual) — jurnal demo WAJIB
  menghitung fee + pajak simulasi; kalau tidak, expectancy demo menipu (lihat §0.1C).
- **Prasyarat "exchange whitelist OJK" DICABUT sebagai syarat mutlak** — diganti
  trade-off tiga opsi di §0.1C. Keputusan venue ada di Reisy; divisi menyajikan angka.

### 0.1C Trade-off venue + OJK (keputusan Reisy, bukan divisi)

1. **Tetap Binance:** fee termurah (Rp2.013/trade), likuiditas global, pair terbanyak,
   aplikasi yang sudah dipakai + demo resmi; TAPI: di luar pengawasan OJK (tidak ada
   perlindungan hukum Indonesia, tidak ada jalur pengaduan OJK), situs diblokir OJK
   (Satgas PASTI Juni 2026, 228 platform — akses aplikasi bisa terganggu sewaktu-waktu),
   pajak 1% setor sendiri tiap bulan (beban administrasi + risiko denda kalau lalai),
   insiden keamanan akhir Okt 2026 dilaporkan (jeda penarikan; Binance menyatakan
   menanggung kerugian pengguna).
2. **Pindah ke Tokocrypto (PAKD, milik Binance):** izin penuh OJK KEP-17/D.07/2026
   (25 Mei 2026; sebelumnya S-14/D.07/2025), pajak 0,21% dipotong otomatis, perlindungan
   OJK, deposit rupiah mudah, Proof of Reserves; TAPI: biaya taker Rp6.598/trade
   (≈3,3× Binance tanpa pajak; ≈ setara Indodax), pair lebih sedikit (400+), belum ada
   futures, deposit QRIS/e-wallet 2%, penarikan IDR Rp10.000. Biaya: maker 0,10% /
   taker 0,20% pair IDR (belum termasuk pajak + bursa); total jual taker 0,4322% /
   maker 0,3322% (jadwal fee 18 Jun 2026); bursa ICEx sejak Jun 2026.
3. **Hybrid (demo di Binance, uang asli di PAKD):** memecah likuiditas + membingungkan
   jurnal; BUKAN rencana default — hanya kalau Reisy yang meminta.

**Demo Trading Binance — terverifikasi resmi (FAQ + blog binance.com, demo.binance.com):**
mode demo spot ADA (dana virtual, bisa di-reset; akses aplikasi: [More] → [Demo
Trading] atau Trade → ⋯ → Demo Trading). Peringatan Binance sendiri: chart, harga
order book, dan eksekusi di demo BISA BERBEDA dari live — tidak ada slippage, fill
selalu dapat. **Expectancy demo melebih-lebihkan expectancy live.** Putri wajib
mencatat ini di evaluasi trial.

### 0.2 Tiga adaptasi wajib (sumber-sumber ini ditulis untuk pasar lain)

1. **Semua skill asal bicara saham AS / IDX / India / perps — bukan crypto spot
   Indonesia.** Yang dipakai adalah matematika + metodologinya (rumus, gate, checklist),
   BUKAN contoh pasarnya. Ganti: USD/₹ → Rp; jam NYSE/NSE/IDX → 24/7 crypto + jendela
   trial 19.00–21.30 WIB; fee IDX/India/perps → fee Binance §0.1B (pembanding PAKD:
   Indodax §0.1, Tokocrypto §0.1B); lot 100 lembar →
   fractional crypto; sesi bursa harian (252 hari) → crypto 24/7 (365 hari).
2. **Skill perps (bytx-skills, superior-skills, senpi-skills, hypergrok) TIDAK dipakai
   untuk eksekusi.** Leverage, margin, likuidasi, funding TIDAK ADA di spot. Yang boleh
   dicomot hanya logika gate + metodologi (sebagai TEKS) — jangan jalankan CLI/MCP-nya,
   jangan install `bytx-trader`, jangan sambungkan API key exchange apa pun.
3. **Semua angka dari repo/sumber lain adalah klaim penulis atau contoh, belum tentu
   berlaku buat Reisy.** Di playbook ini tiap angka diberi sumber + status verifikasi.
   Jangan jadikan fakta di rencana, jangan dikutip ke Reisy sebagai data tanpa label.

### 0.3 Bahasa statistik yang baru (dipakai semua agen mulai sekarang)

- **R (satuan risiko):** 1R = risiko yang siap hilang di satu trade (Rp50.000 di modal
  Rp5jt, risiko 1%). Semua hasil dicatat dalam R, bukan cuma rupiah — supaya trade
  beda ukuran bisa dibandingkan. (Tharp; Agentlik `position-sizing`, MIT)
- **Expectancy bersih-fee (E):** rata-rata R per trade SETELAH fee. E ≤ 0 = jangan trade.
- **Win rate selalu dilaporkan bersama N dan intervalnya** — "win rate 60%" tanpa N
  tidak ada artinya. (Wilson interval, §1.7)
- **Vonis ada dua jenis, jangan dicampur:** vonis **disiplin/proses** (bisa dari 20 trade
  + 1 bulan) vs vonis **edge statistik** (butuh 100+ trade, §1.8). Trial 3 hari (maks
  ~6 trade) TIDAK BISA memvonis edge sama sekali — hanya disiplin.

## 1. Rumus inti — lembar contekan semua agen

Semua rumus di sini dikutip dari sumber di §11. Agen wajib menulis rumus yang dipakai +
angka masukannya di setiap hasil, supaya bisa dicek ulang.

### 1.1 Expectancy dalam R (Tharp; Agentlik, LuxAlgo, PineConnector)

```
E(R) = (P_menang × rata-rata menang dalam R) − (P_kalah × rata-rata kalah dalam R)
     = ΣR_i / N
```

- **E bersih-fee = E kotor − biaya round-trip dalam R.** Biaya dalam R = fee Rp ÷ Rp50.000.
- **Gate Putri (diadopsi dari Racoya `stockstats`): E(R) ≥ 0,1 setelah semua friction
  (fee + spread + slippage) untuk lanjut.** Di bawah 0,1 = belum terbukti, bukan "rugi".
- Contoh yang sudah ada di briefing lama (masih benar): target 1,5R, win rate 40% →
  E kotor = 0,4×1,5 − 0,6×1 = 0 (impas). **Itu impas KOTOR — setelah fee jadi negatif.**
  (Agentlik `position-sizing`, MIT; Racoya `stockstats` — lisensi cek dulu sebelum copy.)

### 1.2 Break-even win rate (Nadia, Sari)

```
Break-even WR (kotor) = 1 / (1 + b),  b = reward/risk
Break-even WR (bersih fee) → selesaikan: p×b − (1−p)×1 − fee_R = 0
```

- Target 1,5R: break-even kotor = 1/2,5 = **40%**.
- Target 1,5R, stop 5%, taker (fee 0,126R): break-even bersih = 1,126/2,5 = **45,0%**.
- Target 1,5R, stop 5%, maker (fee 0,086R): break-even bersih = **43,5%**.
- Target 1,5R, stop 2%, taker (fee 0,316R): break-even bersih = **60,6%** — stop ketat
  menaikkan break-even karena notional (dan fee) membesar. (MidasFlow, Agentlik)

### 1.3 R-multiple (Tharp; Agentlik, LuxAlgo)

```
R-multiple (long) = (Exit − Entry) / (Entry − Stop AWAL)
```

- Stop awal TIDAK BOLEH diubah setelah entry — kalau stop digeser, R-nya tidak jujur.
- Target dicatat dalam R sebelum entry; hasil dicatat dalam R bersih fee.
  (Agentlik `position-sizing`, MIT; LuxAlgo; TradeOnPurpose.)

### 1.4 SQN — System Quality Number (Tharp; Agentlik)

```
SQN = √N × mean(R) / stdev(R),  N dicap 100
```

- Band Tharp: <1,6 buruk (matikan) · 1,6–1,9 di bawah rata-rata · 2,0–2,4 rata-rata ·
  2,5–2,9 bagus · 3,0–5,0 excellent · 5,1–6,9 superb · ≥7 holy grail.
- SQN butuh stdev R — Wira wajib mencatatnya, bukan cuma rata-rata.
  (Agentlik `position-sizing`, MIT — dibaca langsung.)

### 1.5 Kelly criterion — plafon teori, BUKAN target (Rangga)

```
f* = p − (1−p)/b,  b = avg win / avg loss
```

- Contoh: p=50%, b=1,5 → f* = 16,7% per trade. p=45% → 8,3%. p=55% → 25%.
- **Aturan divisi: Kelly HANYA dari Wilson lower bound win rate (bukan point estimate),
  lalu pakai ¼ Kelly — dan tetap TIDAK BOLEH melewati 1% risiko/trade.** 1% itu ≈
  Kelly/8 sampai Kelly/25 — sangat konservatif, dan itu benar buat pemula.
  (MidasFlow `midasflow-risk-sizing` — lisensi belum terlihat, cek LICENSE sebelum copy;
  `kelly-criterion` agiprolabs, MIT — paling lengkap + Wilson CI; MinimalistTrading;
  Ryan O'Connell; Pasindu `quant-finance-strategy-risk` — ambil rumusnya saja, buang
  bagian futures/leverage-nya.)
- **Kalau expectancy bersih ≤ 0, Kelly = 0: JANGAN TRADE.** Kelly tidak pernah
  membenarkan trade yang expectancy-nya negatif.
- Bertaruh 2× Kelly → pertumbuhan jangka panjang ≈ nol. Half Kelly ≈ 75% pertumbuhan
  full Kelly dengan ~25% drawdown-nya.

### 1.6 Risk of Ruin — RoR (Rangga; Vince/Balsara)

```
RoR = ((1 − A) / (1 + A))^N
A = expectancy dalam R per trade (bersih fee)
N = modal sampai pagar stop / risiko per trade
```

- "Ruin" ala divisi BUKAN akun nol — tapi **pagar stop −20%** (Rp1jt dari Rp5jt).
  Risiko Rp50rb/trade → **N = 20**.
- Contoh: A = +0,125 → RoR = (0,875/1,125)^20 ≈ **0,65%**. A = +0,25 → ≈ **0%**.
  A = +0,10 dengan risiko 10%/trade (N=10) → ≈ 13,5% — ini kenapa risiko besar
  berbahaya meski edge positif.
- **Kalau A ≤ 0, RoR → 100% pada akhirnya.** Dengan risiko 1%, yang menentukan hidup
  atau mati BUKAN ukuran posisi — tapi TANDA expectancy-nya.
  (PatternWizard, IntelligentTrading.pro, InsigTrade, Prop-Ledger — saling menguatkan;
  atribusi bentuk Vince untuk payoff tak-sama belum terverifikasi penuh dari buku
  aslinya, tandai begitu kalau mengutip.)

### 1.7 Wilson interval — win rate adalah rentang (Rangga, Putri)

```
Wilson 95%: [p̂ + z²/(2n) ± z·√(p̂(1−p̂)/n + z²/(4n²))] / (1 + z²/n),  z = 1,96
```

- Contoh: win rate 60% dari 20 trade → Wilson 95% = **38,7%–78,1%** (mencakup sistem
  rugi DAN sistem hebat — tidak bisa disimpulkan apa-apa). Dari 100 trade →
  50,2%–69,1%. Dari 400 trade → 55,1%–64,7%.
- Proses 50% murni akan menampilkan win rate ≥60% dalam 25,6% run 20-trade — tapi
  hanya 0,3% run 200-trade.
- **Setiap win rate di jurnal/laporan WAJIB ditulis bersama N + interval Wilson-nya.**
  Kelly HANYA dari lower bound ini. (HoldyLab dev.to — kode MIT; TrendTitan Academy;
  rujukan NIST e-Handbook §1.3.5.2/§7.2.4.1; `kelly-criterion` agiprolabs, MIT;
  `trading-audit-dashboard`, MIT.)

### 1.8 Ukuran sampel — kapan boleh vonis (Taka, Putri)

| Klaim | Syarat minimum | Sumber |
|---|---|---|
| Vonis **disiplin/proses** (ikut aturan? jurnal lengkap? pagar dipatuhi?) | 20 trade + 1 bulan kalender penuh | Aturan divisi (task 56, Putri) — DIPERTAHANKAN, tapi baca sebagai vonis disiplin, BUKAN vonis edge |
| Sanity check (cek kewarasan awal) | 30 trade | Agentlik (Tharp); `backtest-expert` (min 30) |
| **Lantai** bukti edge (bukan target) | 100 trade | VolatiCloud (CI Sharpe ±0,40 di 100 trade — borderline); `backtest-expert` (ideal 100+); `trading-backtest` (min ~100) |
| Edge 55% win rate 1:1 | ~400 trade (t=2), ~900 trade (t=3, standar ketat) | OrderBlock / Lo (2002); Thrive.fi; TradeLyser |
| Edge 60% win rate 1:1 | ~100 trade | OrderBlock |
| Edge 40% win rate 2:1 | ~220 trade | OrderBlock |
| Kelly setengah (half-Kelly) | 100+ trade (min 50, agresif 200+) | `kelly-criterion` (MIT) |

- Rumus: `SE(Sharpe) ≈ √((1 + SR²/2) / T)`; `T ≈ (1 + S²/2) × t² / S²`
  (S = rata-rata hasil per trade dalam R, t = ambang t-stat). (Lo 2002 via OrderBlock,
  VolatiCloud — rumus tampil lengkap di snippet, halaman belum dibuka.)
- **Konsekuensi langsung: target lama "vonis setelah 20 trade + 1 bulan" dari riset
  plan uang asli HARUS dibaca sebagai vonis disiplin & kelayakan proses, BUKAN vonis
  edge statistik.** Tulis eksplisit begitu di setiap evaluasi Putri mulai sekarang.

### 1.9 Drawdown — recovery tidak simetris (Rangga, Putri)

```
Gain pemulihan = D / (1 − D),  D = drawdown desimal
Max drawdown = max((Peak − Trough) / Peak)
Drawdown dari n loss beruntun (risiko tetap) = 1 − (1 − risk)^n
P(k loss beruntun) ≈ q^k,  q = 1 − p  (asumsi independen — di pasar nyata tidak penuh)
```

- −10% → butuh +11,1% untuk pulih. −20% → +25%. −50% → +100%. Ini alasan pagar
  −10%/−20% ada. (GB Capital; MidasFlow; TraderWaves.)
- **Koreksi Monte Carlo (StatOasis, 3.418 strategi):** worst-case drawdown 1-in-20
  (5%) dilanggar 23,3% kenyataannya (4,7× lebih sering); drawdown nyata mendarat di
  persentil ke-28 distribusi simulasi. Bootstrap memberi drawdown 1-in-20 sebesar
  **1,67× backtest** (reshuffle 1,32×). **Aturan: kalikan estimasi max drawdown Monte
  Carlo dengan faktor ~1,5–1,7 sebelum menetapkan ukuran.** Kalau toleransi drawdown
  20%, strategi median hanya aman membawa 0,25× ukuran penuh. (StatOasis — hanya
  snippet search, belum dibuka halamannya; tandai begitu.)

### 1.10 Gate anti-overfitting buat backtest (Damar, Putri)

- **DSR (Deflated Sharpe Ratio) ≥ 0,95 baru diterima.** DSR mengoreksi Sharpe untuk
  selection bias (berapa banyak varian dicoba, N) + non-normalitas (skew/kurtosis).
  `DSR = Φ((ŜR − SR₀)·√(T−1) / √(1 − γ₃·ŜR + ((γ₄−1)/4)·ŜR²))`,
  `SR₀ = σ_SR × [(1−γ)·Φ⁻¹(1−1/N) + γ·Φ⁻¹(1−1/(N·e))]`, γ ≈ 0,5772.
  (Bailey & López de Prado 2014, SSRN 2460551, Journal of Portfolio Management 40(5);
  Portfolio Lab — dibaca langsung.)
- **PBO (Probability of Backtest Overfitting) > 0,05 → tolak strategi.**
  (Neyt `how-to-backtest-correctly`, MIT — implementasi AFML lengkap: Triple-Barrier,
  Meta-Labeling, Purging & Embargoing, CPCV, DSR, PBO, MinTRL; README dibaca langsung.)
- **Minimum Backtest Length ≈ 2·ln(N) / SR_ann²** (tahun). Di bawah panjang ini, Sharpe
  setinggi itu masih bisa muncul murni dari luck. Contoh paper: Sharpe 1, 5 tahun data
  → maks 45 konfigurasi independen yang boleh dicoba. (Bailey, Borwein, López de Prado
  & Zhu 2014, SSRN 2308659; Quants.wiki.)
- **Haircut Harvey-Liu:** Sharpe 1,0 menyusut 31,9% jadi 0,68 setelah 20 test
  (Bonferroni). (Portfolio Lab — dibaca langsung.)
- **Setiap backtest WAJIB memasukkan slippage, komisi, dan market impact** (di sini:
  fee Indodax all-in §0.1 + spread yang diukur live). **Catat SEMUA strategi/varian
  yang dicoba, bukan cuma yang berhasil** — angka terpenting backtest adalah jumlah
  trial-nya. (Neyt; Perryong `overfitting-prevention` — lisensi cek dulu.)
- **Peringatan penyeimbang (DaruFinance `lopez-de-prado-work-review`):** alat ukur dan
  anti-fooling López de Prado terreproduksi bersih, tapi metode yang dijual sebagai
  sumber return (meta-labeling, trend-scanning, microstructure direction, bet sizing,
  optimal trading rule) TIDAK selamat dari cost + deflasi. Taka wajib baca ini sebelum
  divisi terlalu percaya diri. (Lisensi cek dulu.)

### 1.11 Portfolio Heat (Rangga)

```
Portfolio Heat = Σ(1R × posisi terbuka) / Total Capital — jaga <15–25%
```

- Dengan maks 1 posisi terbuka (trial) heat = 1% — aman. Kalau fase 2 buka 2 posisi,
  heat = 2% — tetap aman. Heat baru relevan kalau posisi dibuka bersamaan.
  (Agentlik `position-sizing`, MIT.)

### 1.12 Aturan overtrading — frekuensi diuji data, bukan opini (Putri, Wira)

- Overtrading = trade yang expected value-nya ≤ 0 setelah biaya. Tiga metrik wajib di
  review mingguan Putri: (1) **expectancy per nomor urut trade dalam sehari** (trade
  ke-1, ke-2, ke-3…) — pola turun = overtrading; (2) **fee sebagai % gross profit** —
  bahaya bila >50%; (3) trade setelah loss dalam hitungan menit.
  (PipsDecoded — contoh 40 hari: trade 1–2 hasilkan +10,2R, trade ke-3+ mengembalikan
  −8,3R. TMGM Academy — biaya naik linear dengan jumlah trade sementara edge tidak;
  Barber & Odean 2000: kelompok paling aktif 11,4%/thn vs pasar 17,9%. Biaya bulanan =
  trades/hari × biaya/trade × 21 hari.)
- **"Boleh open 10x/hari" adalah HIPOTESIS yang harus diuji jurnal, bukan hak.**
  Kalau data menunjukkan trade ke-3+ expectancy-nya negatif, cap frekuensi TURUN
  (bukan naik). (Lihat §7 tabel fee × frekuensi.)

---

## 2. Taka (Koordinator) — yang berubah dari cara kerja lama

Sumber utama: Agentlik `position-sizing` (MIT) · MidasFlow `midasflow-risk-sizing`
(rumus saja; lisensi cek dulu) · DaruFinance `lopez-de-prado-work-review` (ekspektasi) ·
VolatiCloud + OrderBlock (ukuran sampel) · TMGM Academy + PipsDecoded (frekuensi).

### Aturan inti

- **Taka adalah gatekeeper ekspektasi.** Setiap rencana yang masuk ke meja Taka WAJIB
  lolos 3 pertanyaan dulu, sebelum diteruskan ke agen lain: (1) expectancy bersih-fee
  berapa (rumus §1.1 + angka masukannya)? (2) berapa N (jumlah trade) di balik angka
  itu + interval Wilson-nya (§1.7)? (3) ini vonis disiplin atau vonis edge (§1.8)?
  Kalau satu saja tidak bisa dijawab → kembalikan, jangan diteruskan.
- **Frekuensi 10x/hari adalah eksperimen, bukan aturan baru.** Taka yang memutuskan cap
  frekuensi tiap minggu dari data Putri (§1.12): naik hanya kalau expectancy trade
  ke-3+ tetap positif; turun kalau negatif. Cap awal: **maks 4 trade/hari** (bukan 10)
  sampai 100 trade pertama terkumpul — 10x/hari baru boleh dibahas setelah data 100
  trade menunjukkan expectancy per nomor urut tetap positif. Alasan: biaya naik linear
  dengan jumlah trade sementara edge tidak (TMGM); contoh 40 hari PipsDecoded: trade
  1–2 +10,2R, trade ke-3+ −8,3R.
- **Vonis "LOLOS / LANJUT LATIHAN / GAGAL" untuk plan uang asli tetap butuh 20 trade +
  1 bulan (disiplin) — dan vonis edge butuh 100+ trade (§1.8).** Jangan pernah menulis
  vonis edge dari sampel kecil.
- **Baca DaruFinance sebelum percaya diri:** alat ukur López de Prado terreproduksi,
  tapi metode sumber-return-nya TIDAK selamat dari cost + deflasi. Kalau ada agen yang
  mengklaim "strategi ini pasti edge karena backtest-nya bagus", Taka yang memotong
  dengan DSR (§1.10).
- **Koreksi yang Taka wajib sampaikan ke Reisy (sekali, jelas):** fee round-trip Indodax
  0,4322%/0,6322% SUDAH termasuk PPh (§0.1) — dokumen task 56 yang menulis "+ PPh
  0,21%" dibaca sebagai all-in. Dan bursa sekarang ICEx, bukan CFX.

### Checklist kerja

- [ ] Tiap tugas koordinator: tulis E bersih-fee + N + interval Wilson + jenis vonis di
      baris pertama hasil.
- [ ] Tiap minggu: tetapkan cap frekuensi minggu depan dari laporan Putri (naik/turun/
      tetap + alasannya 1 baris).
- [ ] Tiap evaluasi: pisahkan kalimat "disiplin lolos" dari "edge terbukti" — jangan
      pernah gabungkan jadi satu vonis.

## 3. Nadia (Analis Pasar) — dari IDX ke crypto spot 24/7

Sumber utama: `crypto-regime-analyzer` (tradermonty, MIT) · `trader-scanner`
(Trader-Skill-ID, MIT — metodologi saja) · `crypto-scanner` (bytx-skills, MIT —
metodologi saja) · Pasindu `quant-finance-strategy-risk` (rumus metrik saja) ·
Snap-Trade (MIT).

### Aturan inti

- **Skor rezim crypto 0–100 (6 komponen: tren BTC 25%, breadth alt 20%, dominasi BTC
  15%, funding 15%, drawdown/vol 15%, momentum 10%) dari data publik gratis (CoinGecko
  + funding Binance, tanpa API key).** Skor rezim = deskripsi postur mingguan, BUKAN
  sinyal beli/jual. Skor rendah (risk-off) artinya: ukuran posisi tetap kecil,
  ekspektasi target direndahkan, tidak ada trade "balas dendam". Skor rezim TIDAK PERNAH
  menjadi alasan melanggar aturan keras. (`crypto-regime-analyzer`, MIT)
- **Universe scan harus dibangun ulang untuk crypto.** `trader-scanner` (ID) universe-nya
  Daftar Saham IDX + Yahoo `.JK` — tidak ada universe crypto. Nadia membangun universe
  BTC/ETH (+ alt fase 2 kalau sudah aktif) dengan sumber data crypto, memakai metodologi
  scan yang sama (ORB/flag/oversold RSI). Jangan klaim hasil scan IDX berlaku buat crypto.
- **Berita crypto butuh sumber baru.** `trader-news` (ID) sumbernya RSS finansial
  Indonesia + Yahoo `.JK` — tidak ada sumber berita crypto. Ganti sumber (CoinGecko /
  Binance / berita crypto) sebelum memakai modul berita untuk setup.
- **Volatilitas dilaporkan sebagai angka, bukan kata sifat.** ATR + rentang harian dalam
  % (bukan "pasar lagi volatile"). Volatilitas menentukan jarak stop yang masuk akal —
  dan lewat stop, menentukan fee per trade (§7). (Pasindu — rumus metrik saja.)
- **Cara kerja screenshot Reisy tetap didukung:** Snap-Trade (MIT) — screenshot chart →
  kartu LONG/SHORT/NO TRADE + entry/SL/TP + R:R + sizing; syarat 2 timeframe, stop floor
  1,5× rata-rata candle, min R:R bersih 1,5, risiko 1% (maks 2%). **SHORT dimatikan**
  (spot long-only).

### Checklist kerja

- [ ] Skor rezim mingguan (Senin pagi) + skor harian sebelum jam trading, dengan 6
      komponennya — bukan satu angka tanpa rincian.
- [ ] Setiap scan: tulis universe-nya (koin apa saja) + sumber datanya + tanggal cek.
- [ ] Setiap klaim "volatile": sertakan ATR + rentang harian % hari itu.

## 4. Damar (Riset & Sinyal) — backtest yang tidak menipu diri sendiri

Sumber utama: Neyt `how-to-backtest-correctly` (MIT) · Bailey & López de Prado DSR
(SSRN 2460551) · Bailey et al. PBO/MinBTL (SSRN 2308659) · Portfolio Lab (PSR/DSR/
MinTRL) · Quants.wiki (tabel MinBTL) · Perryong `overfitting-prevention` (lisensi cek
dulu) · ZakiEasy `trading-walk-forward-validation` (lisensi cek dulu) ·
`backtest-expert` (tradermonty, MIT) · `trading-backtest` + `backtest-lab`
(MIT) · `trader-timemachine` (Trader-Skill-ID, MIT) · `trading-odds` (MIT).

### Aturan inti

- **Gate backtest (§1.10) berlaku untuk SEMUA klaim "strategi ini berhasil": DSR ≥ 0,95;
  PBO ≤ 0,05; panjang data ≥ MinBTL; haircut Harvey-Liu diterapkan; SEMUA varian yang
  dicoba dicatat (N trial jujur).** Satu gate gagal = vonis "belum terbukti", bukan
  "strategi jelek" — bedakan keduanya di laporan.
- **Walk-forward + CPCV wajib:** bagi data jadi N grup, semua kombinasi train/test
  dengan purge (= max holding period trade Reisy, jam bukan hari) + embargo (1–2×
  periode autokorelasi) di tiap batas. Tanpa purge/embargo = look-ahead, hasilnya
  tidak dihitung. (Neyt, MIT.)
- **Cost model backtest = fee Indodax all-in §0.1 + spread yang diukur live.** Backtest
  tanpa fee = fiksi. Slippage 5–30 bps (backtest-lab) sebagai pembanding sampai spread
  IDR terukur.
- **Monte Carlo timemachine (10.000×) tetap dipakai — dengan 2 perbaikan:** (1) sesi
  crypto 24/7, bukan sesi bursa 64/78 bar (Trader-Skill-ID pakai sesi IDX 64 bar,
  day-trader 78 bar NYSE — definisikan sesi crypto: 00:00 UTC atau jendela trial
  19.00–21.30 WIB); (2) kalikan estimasi max drawdown dengan **1,5–1,7×** (§1.9,
  StatOasis). (`trader-timemachine`, MIT — metodologi paling ketat + Bahasa Indonesia;
  `crypto-timemachine` bytx — metodologi saja.)
- **Sinyal = hipotesis 1 kalimat + level entry/stop/target + kondisi batal.** Sinyal
  tanpa kondisi batal bukan sinyal — itu tebakan. (`backtest-expert`, MIT: hipotesis
  1 kalimat, 5–10 tahun data, stress test parameter ±, slippage 1,5–2×, walk-forward,
  OOS <50% in-sample = warning, sampel min 30 / ideal 100+ / yakin 200+.)
- **Mean-reversion (ADF, Hurst, half-life, z-score) = riset Damar saja, bukan sinyal.**
  Belum terbukti untuk BTC/ETH spot; butuh scipy/statsmodels — jangan wiring mentah.
  (`mean-reversion` agiprolabs, MIT.)

### Checklist kerja

- [ ] Tiap backtest: tulis N trial + panjang data + DSR + PBO + MinBTL + fee model.
- [ ] Tiap sinyal: 1 kalimat hipotesis + entry/stop/target (dalam R) + kondisi batal +
      skor rezim Nadia hari itu.
- [ ] Tiap klaim "backtest bagus": sertakan OOS vs in-sample (OOS <50% in-sample =
      warning) + walk-forward efficiency (≥0,5).

## 5. Sari (Strategi & Rencana) — rencana yang sadar fee

Sumber utama: `trading-plan` + `trading-entry` + `trading-setup` (reddygopalkrishna,
MIT) · `trader-entry` + `trader-exit` (Trader-Skill-ID, MIT) · `risk-reward-ratio` +
`stop-loss-strategies` (nse-trading-skills, MIT — matematika murni) ·
`trading-costs` (india, MIT — template) · TraderH4 + CalcBee (break-even) ·
StrefaTradingu (aritmetika scalping) · `trading-odds` (MIT).

### Aturan inti

- **Target per trade minimal 3–5× jarak break-even.** Break-even (long) ≈ Entry ×
  (1 + fee beli + fee jual); gerak minimum = fee beli + fee jual (taker 0,6322%,
  maker 0,4322%). Target yang cuma 1× break-even = kerja buat exchange, bukan buat
  Reisy. (TraderH4; CalcBee — patokan: break-even 0,08% → target minimal 0,5–1,0%.)
- **Stop dipilih dari struktur/ATR, lalu fee dihitung — bukan sebaliknya.** 4 metode stop
  (struktur / ATR / support-resistance / MA) + buffer + hard rules: maks rugi 2%,
  jangan geser stop menjauh, tidak ada mental stop. (nse `stop-loss-strategies`, MIT.)
- **Tabel R:R minimal per win rate (nse `risk-reward-ratio`, MIT):** 30% → 2,33:1 ·
  40% → 1,5:1 · 50% → 1:1 · 60% → 0,67:1 · 70% → 0,43:1. Rencana yang targetnya di
  bawah R:R minimal untuk win rate yang diasumsikan = rencana yang tidak jalan secara
  matematis — tulis itu di rencana, jangan disembunyikan.
- **Rencana memuat: entry/stop (ATR/struktur/swing/persen) / target (R/resistance),
  size, `--regime-adjust` (sesuaikan dengan skor rezim Nadia), dan kondisi "tidak ada
  trade" (hari tanpa setup = keberhasilan, bukan kegagalan).** (`trading-plan`, MIT —
  sudah kenal fractional crypto.)
- **Exit: stop + target (dalam kelipatan R) + jam flat-by ditentukan SEBELUM masuk.**
  Scaled exit 4 tranche + trailing (Chandelier/EMA) boleh dipakai — tapi contoh
  meme/Solana/PumpFun di `exit-strategies` dibuang. (`crypto-exit`/`trader-exit` —
  metodologi saja; `exit-strategies` agiprolabs — jangan wiring mentah.)
- **Aritmetika scalping (StrefaTradingu) sebagai peringatan:** posisi $5.000, fee taker
  0,05%/sisi + spread/slippage 0,02% → biaya $6/trade vs target $10 gross (gerak 0,2%):
  menang net +$4, kalah net −$16 → break-even win rate melonjak 50% → **80%**. Fee
  Indodax ~4–6× lebih mahal dari contoh itu — efeknya LEBIH BURUK buat Reisy. Tulis
  angka ini di setiap rencana frekuensi tinggi.

### Checklist kerja

- [ ] Tiap rencana: target dalam R + kelipatan atas break-even + stop (metode + angka)
      + size + kondisi tidak-trade.
- [ ] Tiap rencana frekuensi >2 trade/hari: sertakan hitungan §7 (fee/hari + win rate
      yang dibutuhkan) — tanpa hitungan itu, rencana tidak diteruskan ke Taka.
- [ ] Tiap rencana: tulis win rate yang diasumsikan + R:R minimalnya dari tabel.

## 6. Rangga (Manajemen Risiko) — mesin mode + matematika survival

Sumber utama: `trading-risk` + `trading-size` (reddygopalkrishna, MIT) ·
`trader-risk` + `trader-budget` (Trader-Skill-ID, MIT) · `kelly-criterion`
(agiprolabs, MIT) · Agentlik `position-sizing` (MIT) · MidasFlow
`midasflow-risk-sizing` (rumus saja; lisensi cek dulu) · `drawdown-circuit-breaker`
(tradermonty, MIT) · `position-sizing` india + nse (MIT) · `trading-costs` india
(MIT — template) · Quochuy `risk-manager` (logika mode saja; lisensi cek dulu) ·
PatternWizard/IntelligentTrading/InsigTrade/Prop-Ledger (RoR).

### Aturan inti

- **Profil pasar crypto/Indodax WAJIB dibuat.** `trader-risk` (ID) saat ini MEMBLOKIR
  crypto ("crypto or anything that is not an IDX stock ticker") + pakai lot 100/ARA-ARB
  IDX. Rangga membuat profil baru mengikuti pola profil pasar JSON Trader-Skill-ID
  (aturan + sumber + tanggal cek): pasar crypto/Binance, fee + pajak §0.1B, unit fractional,
  jam 24/7 + jendela trial, pajak PPh 1% saat jual (setor sendiri, PMK 50/2025). Tanpa profil ini, gate
  PASS/BLOCK tidak bisa jalan untuk crypto. (Audit §1.)
- **Gate PASS/BLOCK (paling ketat, dipertahankan):** stop wajib, rugi maks per trade,
  batas rugi harian, maks trade/hari, reward:risk, simbol yang diblokir. **BLOCK itu
  final — jangan dinego.** (`trader-risk` ID + `trading-risk` reddygopalkrishna —
  gate PALING LENGKAP: stop, risk/trade, R:R, cap posisi, portfolio heat, max posisi,
  daily loss, losing-streak pause, drawdown circuit breaker, kill switch, approval
  30 menit.)
- **Sizing dari risiko di stop, sudah termasuk fee:**
  `qty = floor(ekuitas × risk% / (|entry − stop| + fee_per_unit))`.
  (`trading-size`, MIT — satu-satunya sizing yang sudah kenal fractional crypto +
  Kelly + RoR + fee per unit; india `position-sizing` — paling kaya: fixed fractional
  + biaya round-trip per unit + ATR + Kelly maks half + maks 2% + gap-through-stop;
  ganti tarif India → fee + pajak Binance §0.1B.)
- **Kelly = plafon, bukan target (§1.5).** Full Kelly dihitung dari Wilson lower bound,
  lalu pakai ¼ Kelly, tetap cap 1% risiko/trade. Kelly ≤ 0 → jangan trade.
- **Stop 2% DIBLOKIR di Binance + pajak** (biaya 0,60R/trade = 60% jatah risiko,
  §0.1B/§9.6). **Prefer BNB, bukan prefer maker** — maker = taker 0,10% di tier
  Regular Binance; diskon BNB 25% adalah satu-satunya tuas fee (§0.1B).
- **RoR dihitung ke pagar stop (§1.6), bukan ke akun nol.** N = 20 (stop −20%).
  Laporkan RoR di setiap evaluasi ukuran.
- **Mode operasi eksplisit (diadopsi dari Quochuy `risk-manager` — logika saja, tool
  MCP-nya tidak ada): NORMAL / DEFENSIVE / HALTED.** DEFENSIVE = setengah ukuran,
  setup A+ saja, maks 1 trade/hari. HALTED = stop total. Pemicu: expectancy ≤ 0 selama
  20 trade → HALTED; 2 loss beruntun → DEFENSIVE (trial: berhenti hari itu — aturan
  lama dipertahankan, lebih ketat). Circuit breaker akun: rugi harian 2% / mingguan 5%
  / bulanan 8% + cooldown 2 loss beruntun 24 jam (drawdown-circuit-breaker — ganti
  state YAML `trader-memory-core` yang tidak ada di lantai → jurnal Wira; batas hari
  ET → WIB).
- **Heat <15–25% (§1.11).** Dengan maks 1 posisi, heat = 1% — aman; tetap dihitung.
- **Monte Carlo ukuran (trading-odds):** resample R-multiple → persentil drawdown +
  RoR + losing streak. Peringatan: input <30 trade tidak stabil. Estimasi max
  drawdown dikali 1,5–1,7× (§1.9).
- **Template biaya (india `trading-costs`, MIT):** kalkulator paling eksplisit
  (breakeven price, cost-as-%-of-profit, "is scalping worth it after charges") — ganti
  SEMUA tarif India (STT, stamp, GST, DP) → fee Binance + PPh 1% (§0.1B). Contohnya:
  "scalping 5–10 poin rugi" (futures) dan "charges >25% of gross profit berarti biaya,
  bukan pasar, yang menguasai hasil" (backtest-lab).

### Checklist kerja

- [ ] Profil pasar crypto/Binance (JSON: aturan + sumber + tanggal cek) — dibuat sekali,
      diperbarui tiap fee berubah.
- [ ] Tiap evaluasi ukuran: Kelly (Wilson lower bound) + RoR (N=20) + heat + mode
      (NORMAL/DEFENSIVE/HALTED) + Monte Carlo drawdown (×1,5–1,7).
- [ ] Tiap pelanggaran gate: tulis BLOCK + alasannya 1 baris — jangan dinego, jangan
      dibungkus bahasa halus.

## 7. Wira (Eksekusi & Jurnal) — jurnal adalah memori sistem

Sumber utama: `trading-journal` (reddygopalkrishna, MIT) · Tradoki (artikel gratis —
template 12 field + post-mortem) · XAUUSDGlobal (rubrik A–F) · EIAlgos (review
4 blok) · VanquishTrader (MFE/MAE) · SignalShield (Shield Score) ·
`trading-journal-skill` (MIT — BUTUH TERJEMAHAN Mandarin/Inggris dulu, jangan wiring
mentah) · `crypto-broker` (bytx — pola tiket saja) · `trader-alerts` + `trader-broker`
(ID, MIT — pola saja).

### Aturan inti

- **Wira TIDAK mengeksekusi order.** Yang dicatat Wira adalah tiket manual Reisy +
  token konfirmasi sekali pakai + "yes" kata-per-kata + reconcile (pola
  `crypto-broker`/`trader-broker` — polanya saja, bukan eksekusinya). Eksekusi tetap
  manual oleh Reisy.
- **Template jurnal 12 field (Tradoki) — WAJIB lengkap, trade tanpa jurnal lengkap =
  pelanggaran:** tanggal/waktu + timezone WIB · instrumen · nama setup (dari playbook)
  · timeframe · harga + aturan entry · harga invalidasi · stop + target dalam R ·
  ukuran + planned R · screenshot pre-trade · paragraf rasional 3–5 kalimat DITULIS
  SEBELUM entry · emosi 1 kata skala tetap · outcome + R aktual + screenshot post-trade.
- **Kolom tambahan divisi (tidak ada di Tradoki — wajib):** fee per trade (Rp + % +
  dalam R) · nomor urut trade dalam hari itu · maker/taker · jam WIB · setup BTC/ETH ·
  **pajak 1% per penjualan (Rp) · venue (Binance/Tokocrypto) · biaya total per trade
  (fee + pajak, Rp + R)**. Tanpa kolom ini, fee × frekuensi (§7 playbook evaluasi)
  tidak bisa dihitung.
- **Jurnal demo WAJIB menghitung fee + pajak simulasi.** Demo Binance tidak memotong
  fee/pajak (dana virtual); trade demo yang dicatat tanpa biaya simulasi membuat
  expectancy demo menipu — Putri tidak boleh memakai angka demo mentah sebagai bukti
  edge live (§0.1C).
- **MFE & MAE dicatat per trade** (seberapa jauh trade sempat untung/rugi sebelum
  selesai — untuk kalibrasi target & stop Sari). (VanquishTrader.)
- **Skor disiplin (Tradoki):** `Discipline score = trade ikut aturan / total trade`.
  **Edge kondisional:** rata-rata R saat aturan diikuti vs **Tilt cost** = rata-rata R
  saat aturan dilanggar. Contoh Tradoki: 12 trade, 8 ikut aturan (+0,31R/trade) vs
  4 langgar (−1,05R/trade) — minggu rugi −1,7R tapi setup-nya bekerja; yang merusak
  adalah 4 trade off-plan. **Pisahkan jurnal (per trade) dari post-mortem (mingguan,
  level pola).**
- **Review mini 90 detik setelah tiap trade; versi lengkap batch mingguan.**
  (EIAlgos — 4 blok: fakta trade · plan-freeze checklist · process check ya/tidak ·
  catatan perilaku; grading 4 dimensi 1–5 terpisah — jangan digabung jadi satu skor
  karena "lucky outcome menutupi proses rusak".)
- **Alert (trader-alerts):** stop/target/flat-by + quote ke `prices.json` — jam IDX
  diganti 24/7; quote Yahoo delay (bukan live), tulis itu di alert.

### Checklist kerja

- [ ] Tiap trade: 12 field Tradoki + 5 kolom divisi, lengkap SEBELUM entry (rasional)
      dan sesudah exit (outcome + R bersih fee + MFE/MAE).
- [ ] Tiap hari: discipline score + expectancy per nomor urut trade (ke-1, ke-2, …).
- [ ] Tiap minggu: serahkan ke Putri — jurnal + post-mortem 4 pertanyaan (apa yang
      berhasil / gagal / 3 kesalahan tersering / apa yang diubah minggu depan).

## 8. Putri (Evaluasi) — vonis yang tidak menipu

Sumber utama: `trading-review` (reddygopalkrishna, MIT) · `trading-odds` (MIT) ·
`backtest-expert` (tradermonty, MIT) · `trading-audit-dashboard` (MIT) ·
`kelly-criterion` (MIT) · VolatiCloud + OrderBlock + Thrive.fi + TradeLyser (ukuran
sampel) · HoldyLab + TrendTitan (Wilson) · Tradoki + XAUUSDGlobal + EIAlgos +
VanquishTrader + SignalShield (jurnal/rubrik) · PipsDecoded + TMGM (overtrading) ·
Portfolio Lab (DSR/MinTRL).

### Aturan inti

- **Dua vonis, jangan dicampur (§1.8):** (a) vonis DISIPLIN — 20 trade + 1 bulan,
  kriteria lama dipertahankan (jurnal 100% lengkap, nol pelanggaran minggu 2, drawdown
  maks ≤5%, bisa menjelaskan 3 trade terakhir tanpa jurnal, 1 halaman evaluasi);
  (b) vonis EDGE — butuh 100+ trade + Wilson CI + SQN + DSR (buat backtest). **Trial
  3 hari (maks ~6 trade) hanya bisa memvonis disiplin.**
- **Metrik utama = rata-rata R per grade, BUKAN total P&L.** Rubrik 10 poin (5 item ×
  0/1/2: Setup, Location, Risk, Execution, Management), dinilai SEBELUM melihat P&L.
  Grade: 9–10 = A, 7–8 = B, ≤6 = C; **critical break** (tanpa stop, size di atas limit,
  trade setelah daily-stop, revenge trade) = otomatis F apa pun hasilnya. Matriks 4
  kotak (good/bad decision × good/bad outcome) — "bad win" adalah kotak paling
  berbahaya. Review mingguan 20 menit: hitung % A, bandingkan rata-rata R per grade,
  pilih SATU perbaikan proses untuk minggu depan. (XAUUSDGlobal — tambah item ke-6
  opsional: "fee sadar" — apakah target ≥3× break-even?)
- **Coaching berbasis aturan (trading-review):** win rate, payoff, profit factor,
  expectancy, R-multiple, SQN, max drawdown, streak, breakdown per setup/simbol/hari.
  <20 trade = kesimpulan tentatif. (`trading-review`, MIT — mesin evaluasi trial.)
- **Audit berkala (trading-audit-dashboard, MIT):** dari statement broker (PDF/CSV/
  XLSX/JSON — file dipegang Reisy) → equity curve, Wilson CI win rate, Kelly (half),
  risk of ruin, Monte Carlo 10.000×, Sharpe/Sortino, cost drag, behavioral forensics
  (revenge detection). Parsing fokus CFD tapi klaim dukung Binance — verifikasi dulu
  sebelum dipakai untuk statement Indodax. Butuh pdfplumber/pandas/openpyxl — itu
  keputusan wiring terpisah, jangan install sekarang.
- **Overtrading (§1.12) diukur tiap minggu:** expectancy per nomor urut trade + fee
  sebagai % gross profit (bahaya >50%) + trade setelah loss dalam hitungan menit.
  Kalau trade ke-3+ expectancy-nya negatif → rekomendasikan cap frekuensi TURUN ke
  Taka (bukan naik).
- **Shield Score (SignalShield):** skor disiplin gabungan mingguan (kepatuhan aturan,
  tekanan cooldown/lock, marker impuls, bukti jurnal, konsistensi eksekusi) — bukan
  P&L. "Cooldown/lock" dipetakan ke pagar divisi (flat-by 21.30, stop harian 2%).

### Checklist kerja

- [ ] Tiap review mingguan: rata-rata R per grade (A/B/C/F) + % A + discipline score +
      expectancy per nomor urut + fee/gross profit + 1 perbaikan proses.
- [ ] Tiap vonis: tulis jenisnya (DISIPLIN atau EDGE) + N + interval Wilson + SQN.
- [ ] Tiap klaim edge: sertakan DSR (backtest) atau ukuran sampel (live) — tanpa itu,
      vonisnya "belum terbukti".

### 8.1 Investing — hanya yang relevan (Laras dkk. tidak berubah)

- **Bagas (Alokasi Aset & Portofolio):** boleh memakai §1.5 (Kelly dari Wilson lower
  bound + ¼ Kelly) dan §1.11 (heat) untuk alokasi — dengan catatan: Kelly buat
  alokasi portofolio jangka panjang BUKAN buat sizing trade harian; jangan campur.
- **Nara (Evaluasi Portofolio):** boleh memakai §1.4 (SQN) + §1.8 (ukuran sampel) +
  rubrik §8 untuk evaluasi portofolio — dengan catatan: horizon bulanan/tahunan,
  bukan harian.
- Agen Investing lain (Fajar, Dewi, Rania, Yoga) TIDAK berubah. Laras tidak berubah.

---

## 9. Fee × frekuensi — tabel yang menjawab "10x/hari boleh?"

Semua angka di sini memakai fee all-in §0.1 (PPh SUDAH termasuk — jangan tambah lagi),
risiko 1%/trade = Rp50.000, modal Rp5.000.000. Belum termasuk spread/slippage (tidak ada
angka terverifikasi) — biaya riil lebih besar. **ANGKA INDODAX di §9.1–9.4 adalah
PEMBANDING (opsi PAKD) — dasar hitungan venue Reisy sekarang Binance, §9.6.**

### 9.1 Fee per trade menurut jarak stop (notional = Rp50.000 ÷ stop)

| Stop | Notional | Fee maker | Fee taker | Fee taker dalam R | Fee = % jatah risiko |
|---|---|---|---|---|---|
| 2% | Rp2.500.000 | Rp10.805 | Rp15.805 | 0,316R | 31,6% |
| 3% | Rp1.666.667 | Rp7.203 | Rp10.537 | 0,211R | 21,1% |
| 5% | Rp1.000.000 | Rp4.322 | Rp6.322 | 0,126R | 12,6% |
| 8% | Rp625.000 | Rp2.701 | Rp3.951 | 0,079R | 7,9% |

Bacaan: **stop makin ketat → notional makin besar → fee makin besar.** Stop 2% taker
memakan 31,6% jatah risiko cuma buat fee — sebelum harga bergerak ke mana-mana.
(Koreksi atas audit: angka lama "Rp8,4rb ≈ 17%" memakai 0,84% yang dobel-hitung PPh;
angka benar stop 5% taker = Rp6.322 ≈ 12,6%.)

### 9.2 Fee per hari menurut frekuensi (stop 5%)

| Trade/hari | Fee maker/hari | Fee taker/hari |
|---|---|---|
| 2 (aturan trial) | Rp8.644 (0,17R) | Rp12.644 (0,25R) |
| 4 (cap awal baru, §2) | Rp17.288 (0,35R) | Rp25.288 (0,51R) |
| 10 (yang Reisy tanyakan) | Rp43.220 (0,86R) | Rp63.220 (1,26R) |

Batas atas (kalau tiap trade pakai notional penuh Rp5jt — BUKAN sizing 1%): 10 trade/hari
= maker Rp216.100/hari, taker Rp316.100/hari — lebih besar dari target Rp100rb/hari
itu sendiri. (Hitungan B — aritmetika, cek ulang.)

### 9.3 Win rate yang dibutuhkan buat net +Rp100rb/hari (+2R/hari), target 1,5R

| Trade/hari | Stop | Maker | Taker |
|---|---|---|---|
| 2 | 5% | 83,5% | 85,0% |
| 4 | 5% | 63,5% | 65,0% |
| 10 | 8% | 50,2% | 51,2% |
| 10 | 5% | 51,4% | 53,0% |
| 10 | 3% | 53,8% | 56,4% |
| 10 | 2% | 56,6% | 60,6% |

Bacaan: **di 2 trade/hari, Rp100rb/hari butuh win rate 85% — mustahil.** Di 10 trade/hari
butuh 51–61% (tergantung stop + maker/taker) — itu edge yang kuat, bukan rata-rata.
Dan frekuensi sendiri menurunkan edge (overtrading, §1.12) — jadi angka-angka ini
adalah BATAS BAWAH yang optimistis, bukan janji.

### 9.4 Hasil harian pada win rate realistis (10 trade/hari, stop 5%, target 1,5R)

| Win rate | E kotor/trade | Net taker/trade | Net taker/hari | Net maker/hari |
|---|---|---|---|---|
| 40% (impas kotor) | 0,00R | −0,126R | −Rp63.220 | −Rp43.220 |
| 45% | +0,125R | −0,001R | ~Rp0 | +Rp19.500 |
| 50% | +0,25R | +0,124R | +Rp62.000 | +Rp82.000 |
| 55% (edge elit) | +0,375R | +0,249R | +Rp124.500 | +Rp144.500 |

Bacaan: **win rate 45% (sudah bagus) di taker = impas.** Win rate 50% (kuat) = Rp62rb/
hari taker — di bawah target Rp100rb. Yang mencapai target cuma win rate 55% ke atas —
dan itu edge elit yang belum terbukti dimiliki divisi (N terlalu kecil untuk klaim itu,
§1.8). Evaluasi lengkap target Rp100rb/hari ada di dokumen terpisah:
`~/workspace/goals/trial-3-hari-trading-crypto-demo-binance/files/riset-target-100rb-per-hari.md`.

### 9.5 Compounding target 2%/hari (kalau pun tercapai — sebagai peringatan)

- 20 hari: ×1,486 → Rp7,43jt. 22 hari (1 bulan): ×1,546 → Rp7,73jt (+54,6%/bulan).
- 240 hari: ×~115,9 → ~Rp579jt dari Rp5jt.
- Tidak ada trader/investor tercatat yang mempertahankan 2%/hari setahun. Target
  Rp100rb/hari sebagai RATA-RATA tidak realistis; sebagai "hari bagus" mungkin — tapi
  rata-rata akan jauh di bawahnya. (Bandingkan: vonis 10%/hari di task 56 — masalahnya
  sama, hanya skalanya beda.)

### 9.6 Venue Reisy: Binance — tabel pengganti §9.1–9.4 (stop 5%, notional Rp1jt, 1R = Rp50.000)

**Biaya per trade menurut venue (sudah termasuk pajak):**

| Venue | Fee | Pajak | Total/trade | Dalam R | % jatah risiko |
|---|---|---|---|---|---|
| Binance standar + PPh 1% | Rp2.013 | Rp10.125 | Rp12.138 | 0,2428R | 24,3% |
| Binance BNB + PPh 1% | Rp1.509 | Rp10.125 | Rp11.634 | 0,2327R | 23,3% |
| Binance standar tanpa pajak | Rp2.013 | — | Rp2.013 | 0,0403R | 4,0% |
| Tokocrypto taker | Rp6.598 | termasuk | Rp6.598 | 0,1320R | 13,2% |
| Tokocrypto maker | Rp4.586 | termasuk | Rp4.586 | 0,0917R | 9,2% |

**Win rate dibutuhkan buat net +Rp100rb/hari (+2R/hari), 10 trade/hari, stop 5%, target 1,5R:**

| Venue | Win rate dibutuhkan | Break-even net |
|---|---|---|
| Binance + pajak | **57,7%** | 49,7% |
| Binance BNB + pajak | 57,3% | 49,3% |
| Binance tanpa pajak | 49,6% | 41,6% |
| Tokocrypto taker | 53,3% | 45,3% |
| Tokocrypto maker | 51,7% | 43,7% |
| Indodax taker (pembanding) | 53,1% | 45,1% |

**Target 5%/hari (Rp250rb/hari, 10 trade/hari):** Binance + pajak 69,7%; tanpa pajak
61,6%; Tokocrypto taker 65,3%. Tetap tidak realistis sebagai rata-rata di semua venue.

**Hasil harian Binance + pajak (10 trade/hari, stop 5%):** win rate 45% → −Rp58.900/hari;
50% → **+Rp3.600/hari** (praktis nol); 55% → +Rp66.100/hari; 57,7% → +Rp100.000
(target); 60% → +Rp128.600/hari. Bandingkan Binance TANPA pajak di 50%: +Rp105.000/hari
— target tercapai. **Selisih vonisnya 100% ada di pajak, bukan di fee.**

**Stop 2% vs 8% (Binance + pajak, target 2%/hari, 10 trade/hari):** stop 2% butuh win
rate 72,1% (biaya 0,60R/trade — DIBLOKIR, §6); stop 8% butuh 54,1% (biaya 0,15R).
Tanpa pajak, stop 2% cuma butuh 52,0% — pajaklah yang membunuh stop ketat.

**Fee per hari (stop 5%):** 10 trade/hari Binance + pajak = **Rp121.380/hari (2,43%
modal)** — lebih besar dari target Rp100rb/hari. 4 trade/hari = Rp48.552; 2 trade/hari
= Rp24.276. Di 2 trade/hari, target 2%/hari butuh win rate 89,7% (dengan pajak) —
mustahil.

## 9.7 Watch / cek live — Bedjo TIDAK mantengin live (pelajaran 7 Des 2026 malam)

- Bedjo tidak memantau chart secara live. Janji "gue jagain, gue cek jam sekian" TANPA cron yang benar-benar dibuat adalah janji kosong — terbukti 7 Des: janji cek breakout R1 $48.468 jam 20.35 tidak pernah jadi cron apa pun, dan waktunya pun salah (sesudah deadline 20.30, bukan sesudah close H1 yang menentukan).
- Aturan: setiap janji watch HARUS diwujudkan jadi cron runonce yang dijadwalkan tepat sesudah close H1 yang relevan (mis. 20.05 WIB usai close 20.00; close H1 berikutnya 21.00 sudah lewat deadline sesi 19.00–21.00, jadi tidak bisa dipakai).
- Kalau tidak ada cron yang dibuat, JANGAN janji "gue jagain" / "nanti gue kabarin" — bilang terus terang: "gue tidak mantengin live, cek berikutnya jam X" dan beri tahu Reisy apa yang harus dia pantau sendiri (level + pemicu M15).
- Vonis "tidak ada setup" boleh diputuskan lebih awal begitu close H1 terakhir yang masih di dalam deadline sudah memastikan syarat tidak terpenuhi — jangan suruh Reisy menunggu vonis yang sudah ketahuan (7 Des: watch mati 20.12, bukan 20.35).

## 10. Yang TIDAK dipakai + kenapa

| Skill / sumber | Alasan |
|---|---|
| vectorbt-backtesting-skills | TANPA FILE LICENSE — referensi cara backtest saja, jangan salin verbatim. |
| awesome-claude-skills (864 vendored) | TANPA LICENSE; 7 yang trading-adjacent hanya wrapper API Composio, bukan playbook. |
| trading-skills-roman-rr | PAYWALL: level Pro berbayar untuk entry/SL/TP/size; free tier cuma sinyal. |
| gmgn-skills | Niche memecoin Solana/BSC/Base; butuh API GMGN. Bukan spot BTC/ETH. |
| senpi-skills, superior-skills, hypergrok-trading-desk | Perps Hyperliquid (+ platform sendiri). Hypergrok: boleh comot MODEL ORGANISASI desk-nya saja (7 peran, tiket, approval gate). |
| bytx-skills crypto-broker / crypto-size / crypto-derivs | PERPS-ONLY: leverage/likuidasi/funding tidak ada di spot. Plus butuh install `bytx-trader` + MCP + API key; lisensi melarang edit/wrap kode atau kirim order di luarnya. Metodologi scanner/entry/exit/timemachine boleh diadaptasi sebagai TEKS. |
| ctrader-skills | Hanya kalau pakai cTrader (forex/CFD). |
| ai-trading-claude | Format `/trade …` sendiri tanpa frontmatter SKILL.md; saham AS; butuh sumber data. |
| claude-trading-skills (agiprolabs) selain kelly/exit/mean-reversion | DeFi-berat (birdeye, helius, jito, MEV, LP-math, Kalshi) + wrapper API butuh key. |
| exit-strategies + mean-reversion (agiprolabs) — jangan wiring mentah | Condong meme/Solana/PumpFun; butuh pandas_ta/scipy/statsmodels; mean-reversion belum terbukti buat BTC/ETH spot. Riset Damar saja. |
| finance-skills | Sebagian butuh API key (Fintel, TradingView MCP); bukan trading murni. |
| skills (gauss314) | Mayoritas konektor data butuh API key. Daftar sumber data saja. |
| alphagbm-trading-skills | Bahasa Mandarin; v0.2.0; tanpa data/broker/backtest. Butuh terjemahan. |
| trading-journal-skill — jangan wiring mentah | Mandarin + Inggris; butuh folder Obsidian. Terjemahkan/adaptasi dulu. |
| awesome-trading-agents / awesome-agent-skills / agent_hub (Bitget) | Bukan skill: daftar kurasi / toolkit MCP tanpa SKILL.md. |
| trader-broker (ID + day-trader) + trader-pelosi | Broker = Alpaca/IDX manual; pelosi = copycat kongres AS. Eksekusi tetap manual Reisy. |
| day-trader-skill (6 skill) | Bukan dilarang — JANGAN wiring ganda: Trader-Skill-ID sudah adaptasi Indonesianya. Referensi metodologi saja. |
| trading-setup (broker adapter India) | Adapter live broker hanya India. Jangan sambungkan ke Indodax; pakai mode paper + konfigurasi saja. |
| MidasFlow / Perryong / ZakiEasy / DaruFinance / Pasindu / Quochuy / stockstats | **Lisensi belum terlihat — cek file LICENSE di repo sebelum materi apa pun di-copy ke playbook.** Yang dipakai di playbook ini baru RUMUS + ATURANNYA (dikutip dengan sumber), bukan salinan file. |

## 11. Sumber

### 11.1 Dari koleksi 31 repo (sudah ada, audit 7 Des 2026)

- Trader-Skill-ID (Dhkysf, MIT, Bahasa Indonesia) — trader-core/scanner/news/entry/exit/
  risk/budget/timemachine/alerts/broker. `AGENTS.md`: stdlib only, paper default.
- day-trader-skill (Jakeschincariol, MIT, 10.847★) — versi AS asli; referensi metodologi.
- trading-skills (reddygopalkrishna, MIT) — trading-risk/size/odds/journal/review/
  backtest/plan/entry/setup. Tulang punggung lantai.
- bytx-skills (byttrade, MIT) — crypto-scanner/derivs/entry/exit/risk/size/timemachine/
  broker. Metodologi saja; jangan jalankan CLI-nya.
- claude-trading-skills-tradermonty (MIT) — backtest-expert, drawdown-circuit-breaker,
  crypto-regime-analyzer.
- claude-trading-skills (agiprolabs, MIT) — kelly-criterion (paling lengkap + Wilson CI),
  exit-strategies, mean-reversion (riset saja).
- claude-trading-skills-india (MIT) — position-sizing, backtest-lab, trading-costs
  (template fee & sizing).
- nse-trading-skills (MIT) — position-sizing, risk-reward-ratio, stop-loss-strategies.
- trading-journal-skill (MIT — terjemahan dulu) · trading-audit-dashboard (MIT) ·
  Snap-Trade (MIT) · finance-skills (pelengkap, sebagian butuh key).
- Detail per skill: `~/workspace/trader-skills/audit-koleksi-skill-trading.md`.

### 11.2 Sumber baru (riset 7 Des 2026 — di luar 31 repo)

Statistika trading:
- Agentlik `position-sizing` (Van Tharp; MIT) —
  https://github.com/swayson/agentlik/blob/HEAD/packs/futures/skills/position-sizing/SKILL.md
- MidasFlow `midasflow-risk-sizing` (lisensi cek dulu) —
  https://github.com/midasflowai-lab/midasflow-skills/blob/HEAD/skills/midasflow-risk-sizing/SKILL.md
- Bailey & López de Prado (2014), "The Deflated Sharpe Ratio", SSRN 2460551 —
  https://papers.ssrn.com/sol3/papers.cfm?abstract_id=2460551
- Bailey, Borwein, López de Prado & Zhu (2014), "Pseudo-Mathematics and Financial
  Charlatanism" (PBO/MinBTL), SSRN 2308659 —
  https://papers.ssrn.com/sol3/papers.cfm?abstract_id=2308659
- Portfolio Lab, "Deflated Sharpe ratio: PSR, DSR and minimum track record length" —
  https://portfolio-lab.net/knowledge/deflated-sharpe-ratio
- Quants.wiki, "Backtest validity" — https://quants.wiki/backtest/
- Neyt, How-To-Backtest-Correctly (MIT) —
  https://github.com/neyt/how-to-backtest-correctly/blob/HEAD/README.md
- Perryong, everything-claude-trading, `overfitting-prevention` (lisensi cek dulu) —
  https://github.com/perryong/everything-claude-trading/blob/HEAD/skills/backtesting/overfitting-prevention/SKILL.md
- ZakiEasy, Agent-Trading, `trading-walk-forward-validation` (lisensi cek dulu) —
  https://github.com/zakieasy/agent-trading/blob/HEAD/skills/trading-walk-forward-validation/SKILL.md
- DaruFinance, lopez-de-prado-work-review (lisensi cek dulu) —
  https://github.com/darufinance/lopez-de-prado-work-review/blob/HEAD/Process%20Over%20Edge/README.md
- PasinduUpendra, Binance-Futures-Trading, `quant-finance-strategy-risk` (lisensi cek
  dulu; rumus metrik saja) —
  https://github.com/pasinduupendra/binance-futures-trading/blob/HEAD/.github/skills/quant-finance-strategy-risk/SKILL.md
- Quochuy201, trading-system, `risk-manager` (lisensi cek dulu; logika mode saja) —
  https://github.com/quochuy201/trading-system/blob/HEAD/skills/risk-manager/SKILL.md
- Racoya, stockstats, `05_expectancy_and_sqn.md` (lisensi cek dulu) —
  https://github.com/racoya/stockstats/blob/HEAD/strategy/models/05_expectancy_and_sqn.md
- VolatiCloud Docs, "How Many Trades Does Your Backtest Need?" —
  https://docs.volaticloud.com/blog/backtest-sample-size-statistical-significance
- OrderBlock.net, "How Many Trades Prove a Strategy Works" —
  https://orderblock.net/blog/how-many-trades-to-validate-strategy (pendukung:
  https://thrive.fi/blog/trading/sample-size-crypto-trading ;
  https://www.tradelyser.com/glossary/sample-size-rule)
- HoldyLab, Wilson score interval (kode MIT) —
  https://dev.to/holdylab/why-20-trades-prove-nothing-sample-size-for-trading-behavior-in-25-lines-of-python-m66
  (pendukung: https://trendtitanacademy.com/learn/statistics-for-trading-claims/win-rate-uncertainty-with-small-samples)
- StatOasis, "Monte Carlo Simulation in Trading: 3,418 Strategies Checked" (hanya
  snippet search — belum dibuka) —
  https://statoasis.com/overfit/research/monte-carlo-simulation-to-determining-your-trading-capital
- Monte Carlo metode: https://www.costante.app/blog/trading-sequence-risk-simulation ;
  https://www.pineconnector.com/blogs/pico-blog/monte-carlo-trading-simulation ;
  https://trading-ict-smc.com/en/blog/monte-carlo-simulation-testing-a-system-s-robustness.html
- Risk of Ruin: https://patternswizard.com/risk-of-ruin/ ;
  https://www.intelligenttrading.pro/blog/risk-of-ruin-explained-the-formula-every-algorithmic-trader-must-know ;
  https://insigtrade.com/blog/risk-of-ruin-calculator-know-your-odds-of-blowing-up-in-2026 ;
  https://prop-ledger.org/learn/paper/how-position-size-controls-risk-of-ruin-the-math-behind-account-survival
- Kelly criterion: https://minimalisttrading.com/tools/kelly-criterion-calculator ;
  https://ryanoconnellfinance.com/kelly-criterion/ ;
  https://dev.to/victorlaybats/the-kelly-criterion-for-traders-formulas-a-worked-example-and-the-limits-45fb
- Drawdown recovery: https://www.gb.capital/archivio/drawdown-recovery-math ;
  https://therighttrader.com/learn/risk-management/drawdown-recovery ;
  https://staging.traderwaves.com/calculators/drawdown
- R-Multiple & expectancy: https://www.luxalgo.com/library/concept/r-multiple-framework/ ;
  https://www.pineconnector.com/blogs/pico-blog/r-multiple-trading ;
  https://tradeonpurpose.com/resources/investing/r-multiples-and-expectancy

Fee-aware day trading:
- TraderH4, "Maker and Taker Fees: Calculate the Break-Even Move" —
  https://traderh4.com/en/knowledge/maker-and-taker-fees-calculate-the-break-even-hp1/99900332
- CalcBee, Crypto Break-Even Price Calculator —
  https://calcbee.com/calculators/crypto/trading/crypto-break-even-price-calculator/
- StrefaTradingu, "Scalping — How Second-and-Minute Trading Works" —
  https://strefatradingu.pl/en/blog/scalping-strategy/
- PipsDecoded, "Overtrading: The Numbers That Show You Are Doing Too Much" —
  https://pipsdecoded.com/blog/overtrading-numbers
- TMGM Academy, "Overtrading: Warning Signs, Hidden Costs" —
  https://www.tmgm.com/en/academy/trading-academy/overtrading
- Fee Indodax (struktur 25 Nov 2026): blog resmi Indodax —
  https://blog.indodax.com/en_US/informasi-biaya-bursa/ ; rincian Help Center via
  https://www.top100cex.com/exchange/indodax ; cek silang
  https://coinedition.com/id/perbandingan-biaya-trading-indodax-tokocrypto/ (1 Des 2026)
- Fee spot Binance (tier Regular 0,10%/0,10%, BNB 0,075% — koreksi venue 7 Des 2026):
  7 sumber independen membaca halaman fee resmi Binance Sep–Nov 2026 — MEXC (jadwal
  fee 7 Sep 2026), TradingPrimer (5 Sep + 17 Okt 2026), Toolworks (Nov 2026,
  screenshot binance.com/en/fee/trading 7 Nov 2026), Backcom (20 Nov 2026), CountRoom
  (17 Nov 2026), Dexsheet (Des 2026), AlphaPoint (Okt 2026). Halaman resmi:
  binance.com/en/fee/trading.
- Pajak PMK 50/2025 (PPh final 0,21% PAKD vs 1% platform luar; setor sendiri bila
  belum ditunjuk; SPT Masa PPh Unifikasi): teks PMK via DJP + Mobee "Pajak Kripto
  2026" — https://mobee.com/mobee-academy/blog/pajak-kripto ; InfoHukum —
  https://infohukum.com/artikel/pajak-jual-beli-aset-kripto-pmk-50-2025-tarif-dan-pelaporan ;
  PenyuOnCore — https://penyuoncore.com/indonesia-crypto-tax-foreign-exchange/ ;
  kajian PKN STAN (Binance sebagai contoh platform TIDAK ditunjuk) —
  https://kajian.puspapknstan.org/feed/ . PMK ditandatangani 25 Jul 2025, berlaku
  1 Agt 2025; masih aktif per DJP Nov 2026.
- Tokocrypto (PAKD KEP-17/D.07/2026, 25 Mei 2026; sebelumnya S-14/D.07/2025; milik
  Binance sejak 2022; fee IDR maker 0,10%/taker 0,20%; total jual taker 0,4322% /
  maker 0,3322%): Top100CEX — https://www.top100cex.com/exchange/toko_crypto ;
  Financer — https://financer.id/kripto/tokocrypto-vs-binance/ ; Datawallet (Binance
  diblokir OJK, Juni 2026) — https://www.datawallet.com/crypto/best-crypto-exchanges-indonesia .
- Binance Demo Trading (resmi, dana virtual, spot + futures): FAQ Binance —
  https://www.binance.com/en-AU/support/faq/detail/9be58f73e5e14338809e3b705b9687dd ;
  blog Binance — https://www.binance.com/en/square/post/32241264341617 ;
  demo.binance.com.

Jurnal + rubrik evaluasi:
- Tradoki, "The Trading Journal And Post-Mortem Template We Actually Use" —
  https://blog.tradoki.com/posts/the-trading-journal-and-post-mortem-template
- XAUUSDGlobal, "Process vs Outcome Trading: Grade Decisions, Not Results" —
  https://www.xauusdglobal.com/blog/grade-trading-decisions-not-outcomes/
- EIAlgos, "15 Minute Post Trade Review for Self Directed Traders" —
  https://eialgosinc.com/blog/post-trade-review
- VanquishTrader, "How to Keep a Trading Journal (Template)" —
  https://www.vanquishtrader.com/trading-journal
- SignalShield, "Trading Journal Review Template" —
  https://www.signalshieldhq.com/resources/trading-journal-review-template

### 11.3 Yang BELUM terverifikasi penuh (jangan dikutip sebagai fakta)

- Rumus VaR/CVaR eksplisit dan GARCH(1,1) — hanya disebut namanya di skill Pasindu.
- Aturan tahunanisasi Sharpe crypto: √365 vs √252 — belum diputuskan dari sumber.
- Bentuk haircut di skill Perryong — penurunannya terhadap Harvey-Liu belum diverifikasi.
- Besaran spread/slippage pasangan IDR di Indodax — tidak ada sumber yang memberi angka.
- Spread/slippage pasangan USDT di Binance — tidak ada angka terverifikasi (semua
  hitungan Binance di playbook ini BELUM termasuk spread/slippage).
- Status penunjukan Binance sebagai pemungut PPh oleh DJP — tidak ada bukti per
  7 Des 2026; asumsi kerja "belum ditunjuk → setor sendiri" — verifikasi ulang di
  daftar DJP sebelum lapor SPT.
- PPN atas jasa platform di Tokocrypto/Indodax — apakah sudah termasuk di angka
  "total fee" — belum terverifikasi (dampak ±Rp200–400/trade, tidak mengubah vonis).
- Hasil empiris StatOasis (Monte Carlo 3.418 strategi) — hanya snippet search.
- False Strategy Theorem (1.000 trial → expected best Sharpe 3,26) — hanya snippet.
- Rumus Lo SE(Sharpe) + ukuran sampel — tampil lengkap di snippet, halaman belum dibuka.
- Lisensi MidasFlow, Perryong, ZakiEasy, DaruFinance, Pasindu, Quochuy, stockstats —
  cek file LICENSE sebelum materi apa pun di-copy.

---

## 12. Addendum Hummingbot (10 Des 2026) — baca ini juga

Addendum: `~/workspace/trader-skills/wiring/addendum-hummingbot-2026-12-10.md`
(Hummingbot v2.18.0, Apache 2.0 — studi kode saja, TIDAK live, TIDAK ada API key).

**Vonis headline (jangan dilewatkan):**
- **Market making MATI buat Reisy:** biaya round-trip 1,20% (fee 0,20% + PPh 1%)
  vs spread BTC-USDT 1–3 bps → net −1,18% per round-trip. Tanpa PPh pun tetap mati
  (20 bps vs 1–3 bps). Grid sama matinya (spacing 5 bps vs biaya 120 bps).
- **Yang DIADOPSI: format triple-barrier** (stop-loss + take-profit + **time-limit**
  + trailing stop opsional) + aturan "stop & time-limit HARUS market" + aturan
  order basi + kill switch dua arah + checklist budget checker.
- **Backtest Hummingbot wajib `trade_cost = 0.006`** (default 0.0002 meremehkan biaya
  30×); PnL Hummingbot TIDAK termasuk PPh 1% — Wira/Putri wajib menambahkan manual.
- XEMM/arbitrase, DCA, TWAP, Avellaneda: konsep/riset saja — lihat addendum §3.
