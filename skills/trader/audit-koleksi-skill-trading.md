# Audit Koleksi Skill Trading — Lantai Trader Kantor AksaraPikir Live

> Audit baca-saja, 7 Des 2026. Tidak ada install, tidak ada script dijalankan, tidak ada proses shell/git di `~/workspace/trader-skills/github/`.
> Sumber: `~/workspace/trader-skills/INDEX.md` + 48 file SKILL.md kunci (plus `references/statistics.md` audit-dashboard).
> Konteks lantai: 7 agen (Taka Koordinator, Nadia Analis Pasar, Damar Riset & Sinyal, Sari Strategi & Rencana, Rangga Manajemen Risiko, Wira Eksekusi & Jurnal, Putri Evaluasi). Pasar: crypto spot modal kecil Rp5jt, exchange Indonesia (fee Indodax Pro round-trip maker 0,4322% / taker 0,6322% + PPh 0,21% saat jual). Aturan lantai: paper/demo default, stop wajib, order hanya manual oleh Reisy.
> Catatan rumah: `Trader-Skill-ID/AGENTS.md` sudah dibaca — stdlib only, paper default, order tidak pernah otomatis, "Not financial advice" di tiap skill jalur order. Audit ini read-only, jadi tidak ada yang dilanggar.

## 1. Tabel per skill

| Skill | Repo | Agen | Relevan crypto-spot-kecil Rp5jt? | Catatan limit |
|---|---|---|---|---|
| trader-core | Trader-Skill-ID | Taka | Ya, sebagian | Pola profil pasar JSON (aturan + sumber + tanggal cek) bisa dipakai untuk profil "crypto/Indodax". Profil crypto BELUM ADA — baru `idx` + `fx`. MIT, stdlib, tanpa API key. |
| trader-scanner | Trader-Skill-ID | Nadia / Damar | Sebagian | Metodologi ORB/flag/oversold (RSI) generik dan bagus. Tapi universe = Daftar Saham IDX (CSV) + Yahoo `.JK`; tidak ada universe crypto. Perlu rebuild universe BTC/ETH + sumber data crypto. MIT, Yahoo gratis (delay). |
| trader-news | Trader-Skill-ID | Nadia | Rendah | RSS finansial Indonesia + Yahoo `.JK`. Tidak ada sumber berita crypto (CoinGecko/Binance/berita crypto). Perlu ganti sumber. MIT, tanpa key. |
| trader-entry | Trader-Skill-ID | Damar | Ya | Logika closed-bar ORB/level generik, bagus. Perlu ganti jam sesi IDX (09:00–15:50 WIB) ke 24/7 + data Yahoo crypto. MIT, Yahoo gratis. |
| trader-exit | Trader-Skill-ID | Sari | Ya | Stop or-mid/or-low/ATR + target R; flat-by 15:45 WIB tidak cocok untuk spot — justru bisa diadaptasi ke flat-by 21:30 WIB trial. MIT, tanpa key. |
| trader-risk | Trader-Skill-ID | Rangga | Ya, dengan adaptasi | PASS/BLOCK fingerprint + fee masuk hitungan max loss — paling ketat. TAPI saat ini **asset check memblokir crypto** ("crypto or anything that is not an IDX stock ticker") + lot 100/ARA-ARB IDX harus dihapus; perlu profil pasar crypto baru. MIT, stdlib. |
| trader-budget | Trader-Skill-ID | Rangga | Ya, dengan adaptasi | Sizing 4 batas (max loss, cap posisi, max order, cash) sangat cocok. Lot 100 saham → ganti unit fractional crypto; fee IDX 0,15%/0,25% → ganti fee Indodax. MIT, tanpa key. |
| trader-timemachine | Trader-Skill-ID | Damar / Sari | Ya, dengan adaptasi | Monte Carlo 10.000x + histori 60 hari + verdict breakeven (1/(1+R)), seed 19 — metodologi paling ketat. Sesi IDX 64 bar → perlu definisi sesi crypto 24/7 (mis. 00:00 UTC atau jendela trial 19:00–21:30). Yahoo 60 hari 5m. MIT. |
| trader-alerts | Trader-Skill-ID | Wira | Ya, sebagian | Alert stop/target/flat-by + quote ke `prices.json`. Jam IDX → 24/7; quote Yahoo delay (bukan live). MIT. |
| trader-broker | Trader-Skill-ID | Wira | Tidak (eksekusi) | Tiket manual IDX/forex + "yes" + log fill. Lantai tidak mengeksekusi order — hanya pola tiket + yes + pencatatan fill yang bisa dicontoh. MIT. |
| trader-risk | day-trader-skill | Rangga | Duplikat | Versi AS asli dari trader-risk ID (NYSE, USD, Alpaca, PDT guard). JANGAN wiring terpisah — ID pack sudah adaptasinya. Referensi metodologi saja. MIT, tanpa key. |
| trader-budget | day-trader-skill | Rangga | Duplikat | Versi AS asli (USD, saham utuh, Alpaca). Sama: jangan wiring ganda. MIT. |
| trader-timemachine | day-trader-skill | Damar / Sari | Duplikat | Versi AS asli (sesi NYSE 78 bar). Sama: jangan wiring ganda. MIT. |
| trader-entry | day-trader-skill | Damar | Duplikat | Versi AS asli (ORB NYSE 09:30, long-only). Sama: jangan wiring ganda. MIT. |
| trader-exit | day-trader-skill | Damar / Sari | Duplikat | Versi AS asli (flat-by 15:55 ET, long-only). Sama: jangan wiring ganda. MIT. |
| trader-scanner | day-trader-skill | Nadia / Damar | Duplikat | Versi AS asli (universe Nasdaq 5.942 simbol). Sama: jangan wiring ganda. MIT. |
| trading-risk | trading-skills (reddygopalkrishna) | Rangga | Ya | Gate PALING LENGKAP: stop, risk/trade, R:R, cap posisi, portfolio heat, max posisi, daily loss, losing-streak pause, drawdown circuit breaker, kill switch, approval 30 menit. MIT, zero API key, paper default. |
| trading-size | trading-skills | Rangga | Ya | Sizing PALING RELEVAN: fixed-fractional + `fee_per_unit` dalam rumus + fractional crypto (`--lot 0.0001`) + Kelly + volatility-target + risk-of-ruin + tabel 0,25–2%. Matematika murni, tanpa data/API. MIT, stdlib. |
| trading-odds | trading-skills | Sari / Putri | Ya | Monte Carlo 2 mode: (1) peluang setup kena target dulu (block-bootstrap 5 bar, 10.000 path), (2) resample R-multiple → drawdown percentile + risk of ruin + losing streak. Peringatan: <30 trade input tidak stabil. MIT, Yahoo gratis. |
| trading-journal | trading-skills | Wira | Ya | Jurnal SQLite: rencana/buka/tutup, fee, P&L, R-multiple (net fee), hold time, excursion, grade proses A–F, import CSV broker. MIT. |
| trading-review | trading-skills | Putri | Ya | Evaluasi: win rate, payoff, profit factor, expectancy, R-multiple, SQN, max drawdown, streak, breakdown per setup/simbol/hari + coaching berbasis aturan. <20 trade = kesimpulan tentatif. MIT. |
| trading-backtest | trading-skills | Damar / Sari | Ya, sebagian | Backtest rule-based + OOS split + komisi/slippage + ATR stop + sizing berbasis risiko. Strategi contoh saham; perlu data crypto + fee Indodax. Min ~100 trade bukti. MIT, Yahoo. |
| trading-plan | trading-skills | Sari | Ya | Perencana lengkap: entry/stop (ATR/struktur/swing/persen)/target (R/resistance), size, `--regime-adjust`, simpan ke jurnal. Sudah kenal fractional crypto. MIT. |
| trading-entry | trading-skills | Damar | Ya | Entry timer any-market (sesi dibaca dari data: NSE 09:15, NYSE 09:30…), ORB/level, long/short, replay sesi lama. MIT, Yahoo (delay ~15 mnt). |
| trading-setup | trading-skills | Taka | Ya, sebagian | Konfigurasi + kill switch + `live on/off` + doctor. Broker adapter hanya India (Kite/Fyers/Upstox/Dhan/Groww) — TIDAK relevan untuk Indodax; paper broker bawaan cukup. MIT, zero key. |
| crypto-scanner | bytx-skills | Nadia / Damar | Sebagian | Scan perps top volume 24j: ORB sesi (default 00:00 UTC) + RSI. Metodologi bisa dipakai; sumber data = perps exchange via bytx-trader. MIT. |
| crypto-derivs | bytx-skills | Nadia | Rendah (spot) | Funding rate + OI + basis + flag crowded_long/short. Funding TIDAK ADA di spot; OI/basis hanya sentimen. Via bytx-trader. MIT. |
| crypto-entry | bytx-skills | Damar | Sebagian | Entry timer closed-bar generik; tapi hanya lewat MCP/CLI bytx-trader. MIT. |
| crypto-exit | bytx-skills | Sari | Sebagian | Stop range-mid/range/ATR + target R; generik; tapi lewat bytx-trader. MIT. |
| crypto-risk | bytx-skills | Rangga | Sebagian | PASS/BLOCK + max leverage + estimasi likuidasi + margin — bungkusnya perps; logika gate bisa dicontoh. Via bytx-trader. MIT. |
| crypto-size | bytx-skills | Rangga | Rendah (spot) | Leverage/margin/likuidasi/funding = konsep perps, TIDAK ADA di spot. Sizing dari risiko di stop masih relevan tapi bungkusnya salah. Via bytx-trader. MIT. |
| crypto-timemachine | bytx-skills | Damar / Sari | Sebagian | MC 10.000x, 30 hari, seeded; via bytx-trader. MIT. |
| crypto-broker | bytx-skills | Wira | Tidak | Eksekusi via MCP/CLI + API key exchange (demo) / hosted MCP (real). Lantai TIDAK eksekusi — hanya pola tiket + token sekali pakai + yes kata-per-kata + reconcile yang bisa dicontoh. MIT. |
| kelly-criterion | claude-trading-skills (agiprolabs) | Rangga / Putri | Ya (edukasi dulu) | Kelly PALING LENGKAP: rumus + fractional (0,1–0,5x) + Wilson CI lower bound untuk win rate + tabel drawdown per fraksi. Syarat: min 50 trade, 100+ untuk half-Kelly — trial 3 hari TIDAK CUKUP, jadi belum bisa dipakai untuk sizing nyata. MIT, tanpa key, contoh kode Python. |
| exit-strategies | claude-trading-skills (agiprolabs) | Sari | Sebagian | Stop ATR, target R, scaled exit 4 tranche, trailing (Chandelier/EMA). Condong meme/Solana/PumpFun (moonbag, market-cap milestone). Butuh pandas_ta. MIT. |
| mean-reversion | claude-trading-skills (agiprolabs) | Damar | Rendah | ADF test, Hurst exponent, variance ratio, half-life, z-score — statistik ketat TAPI strategi mean-reversion belum terbukti untuk BTC/ETH spot trial; butuh scipy/statsmodels/pandas_ta. Riset saja, bukan sinyal. MIT. |
| backtest-expert | claude-trading-skills-tradermonty | Putri / Damar | Ya | METODOLOGI (bukan tool): hipotesis 1 kalimat, 5–10 tahun, stress test parameter ±, slippage 1,5–2x, walk-forward, OOS <50% = warning, sampel min 30 / ideal 100+ / yakin 200+. Tanpa API key, Python 3.9+. MIT. |
| drawdown-circuit-breaker | claude-trading-skills-tradermonty | Rangga / Putri | Ya, dengan adaptasi | Circuit breaker akun: rugi harian 2% / mingguan 5% / bulanan 8% + cooldown 2 loss beruntun 24j; rekomendasi HALTED/COOLDOWN/ALLOWED. TAPI butuh state thesis YAML `trader-memory-core` (tidak ada di lantai — ganti jurnal Wira) + batas hari pakai ET → ganti WIB. Tanpa API key. MIT. |
| crypto-regime-analyzer | claude-trading-skills-tradermonty | Nadia | Ya | Skor rezim crypto 0–100, 6 komponen (tren BTC 25%, breadth alt 20%, dominasi BTC 15%, funding 15%, drawdown/vol 15%, momentum 10%). CoinGecko + Binance publik, TANPA API key. Deskripsi rezim saja, bukan sinyal. Butuh Python `requests` (live) / stdlib (offline). MIT. |
| position-sizing | nse-trading-skills | Rangga | Ya | Fixed fractional + ATR + Kelly (min 30 trade, half-Kelly) + cap portofolio (20% saham / 35% sektor / 6% total risiko) + penyesuaian leverage. Matematika murni; Groww MCP/yfinance opsional. MIT. Template — ganti ₹→Rp. |
| risk-reward-ratio | nse-trading-skills | Sari | Ya | Tabel R:R minimal per win rate (30%→2,33:1 … 70%→0,43:1) + EV + R:R tertimbang multi-target + checklist. Matematika murni, TANPA dependensi. MIT. |
| stop-loss-strategies | nse-trading-skills | Sari | Ya | 4 metode stop (struktur/ATR/S-R/MA) + buffer + hard rules (maks rugi 2%, jangan geser stop menjauh, no mental stop). Tanpa dependensi. MIT. |
| trading-journal | trading-journal-skill | Wira | Sebagian | Jurnal harian interaktif (tanya-jawab) + audit psikologi + auto data pasar (CoinGecko untuk crypto: BTC/ETH/SOL) + file markdown Obsidian + CSV posisi. Bahasa Mandarin + Inggris — BUTUH TERJEMAHAN; butuh folder Obsidian. MIT. |
| trading-audit-dashboard | trading-audit-dashboard | Putri | Ya (berkala) | Audit forensik dari statement broker (PDF/CSV/XLSX/JSON) → dashboard HTML: equity curve, Wilson CI win rate, Kelly (half), risk of ruin, Monte Carlo 10.000x, Sharpe/Sortino, cost drag, behavioral forensics (revenge detection). Butuh file statement dari Reisy + pdfplumber/pandas/openpyxl. Parsing fokus CFD (Trading 212 dkk.) tapi klaim dukung Binance. MIT. |
| snap-and-trade | Snap-Trade | Damar / Nadia | Ya | Screenshot chart → kartu LONG/SHORT/NO TRADE + entry/SL/TP + R:R + sizing. COCOK dengan cara kerja Reisy (kirim screenshot). Syarat: 2 timeframe, stop floor 1,5× avg candle, min R:R bersih 1,5, risiko 1% (maks 2%). SHORT harus dimatikan (spot long-only). Stdlib Python 3.10+, MIT. Bonus: bundel pipeline saham AS lengkap di dalamnya. |
| position-sizing | claude-trading-skills-india | Rangga | Ya | Sizing PALING KAYA: fixed fractional + biaya round-trip per unit (`--cost-pct`) + ATR + Kelly (30+ trade, maks half-Kelly, maks 2%) + gap-through-stop + circuit risk + cap portofolio. Stdlib (`risk.py`), tanpa key. Tarif India → ganti fee Indodax. MIT. |
| backtest-lab | claude-trading-skills-india | Damar / Putri | Sebagian | Backtest 6 strategi + walk-forward + Monte Carlo + sweep (plateau vs spike, luck hurdle) + biaya India eksak + gap-through-stop + circuit no-fill. Stdlib offline. Perlu adaptasi: saham NSE/BSE harian → crypto 24/7 + fee Indodax. MIT. |
| trading-costs | claude-trading-skills-india | Rangga / Sari | Sebagian (template) | Kalkulator biaya PALING EKSPLISIT (lihat §3). Semua tarif India (STT, stamp, GST, DP) → ganti fee Indodax + PPh 0,21%. MIT, stdlib. |

## 2. Modul STATISTIKA — yang ADA vs yang TIDAK ADA

### ADA di koleksi

| Modul | Skill yang punya |
|---|---|
| Expectancy | trading-review (expectancy + SQN + profit factor); trading-odds (expected R); backtest-lab (expectancy ₹ dan R, ambang layak +0,2R setelah biaya); india position-sizing `risk.py journal` (W, R, profit factor, drawdown, Kelly); audit-dashboard (expectancy / R-multiple rata-rata); nse risk-reward-ratio (rumus EV); kelly-criterion (edge = p·b − q) |
| R-multiple | trading-journal (R = P&L bersih fee / risiko awal; stop asli dipertahankan); trading-review (avg/median/total R); trading-odds (resample R-multiple); backtest-lab; trader-timemachine (avg R) |
| Win rate | trading-review; kelly-criterion (+ tabel Kelly per win rate); nse risk-reward-ratio (tabel breakeven per win rate); audit-dashboard (+ Wilson CI); india position-sizing (`risk.py journal`) |
| Varians / volatilitas | TIDAK ADA modul mandiri — hanya implisit: Sharpe/Sortino (audit-dashboard, backtest-lab), ATR sebagai proksi volatilitas (banyak skill), variance ratio test (mean-reversion, untuk uji mean-reversion saja) |
| Drawdown | trading-review (max drawdown); trading-risk (cek `max_drawdown_pct`); drawdown-circuit-breaker (harian/mingguan/bulanan); audit-dashboard (max DD + recovery modelling); backtest-lab; trading-odds (persentil drawdown, P(DD ≥10/20/30%)) |
| Risk of ruin | trading-size (`ruin`: win rate + payoff + risk% → RoR); trading-odds (RoR dari resample R); audit-dashboard (RoR + RoR pada 2x ukuran) |
| Kelly / position sizing | trading-size (Kelly + quarter-Kelly); kelly-criterion (paling lengkap + Wilson CI); nse position-sizing (Kelly, min 30 trade); india position-sizing (Kelly, min 30 trade, maks half-Kelly, maks 2%); audit-dashboard (Kelly, rekomendasikan half-Kelly) |
| Signifikansi backtest | backtest-expert (OOS, walk-forward, sensitivitas parameter, OOS <50% in-sample = warning); trading-backtest (OOS split, robustness parameter); backtest-lab (sweep plateau/spike, luck hurdle Sharpe, walk-forward efficiency ≥0,5); audit-dashboard (Wilson CI untuk win rate — satu-satunya interval kepercayaan formal di koleksi); kelly-criterion (Wilson lower bound) |
| Ukuran sampel (aturan praktis) | Kelly min 50 trade (100+ untuk half-Kelly, 200+ untuk agresif); trading-odds <30 trade tidak stabil; trading-review <20 trade tentatif; backtest-expert min 30 / ideal 100+ / yakin 200+; trading-backtest min ~100 trade; nse/india Kelly min 30 trade; backtest-lab profit factor >2 pada <30 trade = mencurigakan |

### TIDAK ADA (gap statistika)

1. **Uji signifikansi formal untuk expectancy** — tidak ada t-test / p-value / confidence interval untuk expectancy atau avg R (hanya Wilson CI untuk *win rate* di kelly-criterion + audit-dashboard).
2. **Power analysis / ukuran sampel yang dibutuhkan** — tidak ada yang menghitung "berapa trade minimal untuk mendeteksi edge sebesar X dengan keyakinan Y".
3. **Koreksi multiple-comparison** — sweep/optimasi parameter diuji banyak sel (backtest-lab, trading-backtest) tapi tanpa koreksi formal (Bonferroni / false-discovery); hanya ada "luck hurdle" Sharpe di backtest-lab sebagai proksi.
4. **Estimasi edge Bayesian / shrinkage** — tidak ada; semua Kelly memakai estimasi titik (kelly-criterion hanya mengakalinya dengan Wilson lower bound).
5. **Dependensi antar trade** — Monte Carlo R-multiple (trading-odds, audit-dashboard) me-resample acak dan mengasumsikan trade independen; tidak ada uji autokorelasi / clustering kerugian.
6. **Varians R-multiple eksplisit** — tidak ada modul yang melaporkan standar deviasi / distribusi R (hanya rata-rata + persentil drawdown Monte Carlo).
7. **Statistik khusus crypto spot 24/7** — semua Monte Carlo/timemachine berbasis sesi bursa harian (IDX/NYSE/NSE); tidak ada yang memodelkan sesi 24/7, gap akhir pekan (tidak ada), atau koin delisted (survivorship bias crypto).
8. **Validasi dengan modal kecil** — tidak ada modul yang menghubungkan ukuran sampel statistik dengan modal Rp5jt (risiko 1% = Rp50rb/trade; biaya per trade bisa >10% dari jatah risiko — lihat §3).

## 3. FEE vs FREKUENSI — yang ADA vs yang TIDAK ADA

### ADA (membahas biaya per trade)

| Skill | Yang dibahas |
|---|---|
| trading-costs (india) | PALING EKSPLISIT: "is scalping worth it after charges", breakeven price, cost-as-%-of-profit, contoh futures breakeven 14 poin ("scalping 5–10 poin rugi"), "frequent small option trades bleed", DP charge per hari (hindari exit kecil berulang). Tapi SEMUA tarif India. |
| backtest-lab (india) | "Charges as % of gross profit >25% berarti biaya, bukan pasar, yang menguasai hasil"; biaya per round trip per segmen/broker; slippage 5–30 bps. |
| trading-size (reddygopalkrishna) | `fee_per_unit` masuk rumus sizing: `qty = floor(equity × risk% / (|entry−stop| × multiplier + fee_per_unit))`. |
| trader-budget + trader-risk (ID) | Fee masuk hitungan max loss per trade (default IDX 0,15% beli / 0,25% jual — tarif IDX, bukan Indodax). |
| crypto-size (bytx) | "Fees included" + funding cost per period — tapi konteks perps. |
| trading-journal / trading-review | Fee masuk P&L dan R-multiple (bersih fee). |
| trading-backtest | Komisi + slippage selalu aktif (honest default). |
| audit-dashboard | Cost drag analysis (spread/komisi/swap per trade) + klasifikasi scalper/day/swing dari jumlah trade/hari. |

### TIDAK ADA (gap fee-frekuensi)

1. **Tidak ada satu pun skill yang menghitung eksplisit `biaya per trade × jumlah trade/hari` vs ekspektasi profit/hari untuk crypto spot Indonesia** — tidak ada tabel breakeven frekuensi (mis. pada round-trip taker 0,6322% + PPh 0,21% ≈ 0,84% per round trip, berapa % gerak harga minimal per trade agar 2 trade/hari masih profit; berapa trade/hari maksimal sebelum fee memakan edge).
2. **Tidak ada modul fee Indodax** — tidak ada skill yang memakai tarif maker 0,4322% / taker 0,6322% + PPh 0,21%; semua angka biaya di koleksi adalah IDX (0,15%/0,25%), India (STT dkk.), atau perps (funding).
3. **Tidak ada "fee drag per bulan" dari frekuensi trial** — trial maks 2 trade/hari × ~20 hari = s.d. 40 trade/bulan; tidak ada yang menghitung total drag-nya terhadap modal Rp5jt.
4. **Tidak ada perbandingan maker vs taker dalam konteks frekuensi** — selisih maker–taker 0,2% per round trip tidak pernah dikaitkan dengan berapa trade/hari.
5. **Tidak ada modul pajak Indonesia** — PPh 0,21% saat jual tidak ada di skill mana pun (INDEX sudah mencatat gap pajak; template terdekat: `indian-tax-for-traders` di pack India).
6. **Tidak ada peringatan "biaya > jatah risiko"** — pada Rp5jt, risiko 1% = Rp50rb/trade; posisi Rp1jt sekali round trip taker ≈ Rp8,4rb ≈ 17% dari jatah risiko — tidak ada skill yang membunyikan alarm ini (trading-size memasukkan fee ke sizing, tapi tidak memberi ambang peringatan).

## 4. Top 10 skill yang paling wajib di-wiring pertama

1. **trading-risk (reddygopalkrishna)** — Rangga. Satu-satunya gate lengkap: heat + streak + drawdown + kill switch + approval 30 menit.
2. **trading-size (reddygopalkrishna)** — Rangga. Satu-satunya sizing yang sudah kenal fractional crypto + Kelly + RoR + fee per unit.
3. **trading-odds (reddygopalkrishna)** — Sari/Putri. Monte Carlo 2 mode (peluang setup + nasib ekuitas) + RoR + persentil drawdown.
4. **trading-review (reddygopalkrishna)** — Putri. Expectancy/SQN/profit factor + coaching berbasis aturan; mesin evaluasi trial.
5. **trading-journal (reddygopalkrishna)** — Wira. R-multiple bersih fee + grade proses; memori sistem yang dipakai risk/review/odds.
6. **trader-timemachine (Trader-Skill-ID)** — Damar/Sari. Monte Carlo 10.000x + histori nyata 60 hari + verdict breakeven; metodologi paling ketat, Bahasa Indonesia.
7. **trader-risk (Trader-Skill-ID)** — Rangga. PASS/BLOCK fingerprint + fee-inclusive; Bahasa Indonesia; perlu profil pasar crypto baru (saat ini blokir crypto).
8. **trader-entry (Trader-Skill-ID)** — Damar. Entry timer closed-bar ORB/level; Bahasa Indonesia; perlu ganti jam sesi ke 24/7.
9. **trader-exit (Trader-Skill-ID)** — Sari. Stop/target sebelum entry + flat-by (adaptasi ke 21:30 WIB); Bahasa Indonesia.
10. **crypto-regime-analyzer (tradermonty)** — Nadia. Satu-satunya skor rezim KHUSUS crypto (0–100, 6 komponen), tanpa API key; penentu "layak cari setup atau tidak" sebelum Damar bekerja.
> Gelombang 2 (segera setelah 10 ini): trading-plan + trading-entry (reddygopalkrishna), Snap-Trade (cocok cara kerja screenshot Reisy), india trading-costs + position-sizing (template fee & sizing), nse risk-reward-ratio + stop-loss-strategies (matematika murni, tanpa dependensi), drawdown-circuit-breaker (ganti state YAML → jurnal Wira).

## 5. Skill yang TIDAK boleh dipakai

| Skill / repo | Alasan |
|---|---|
| vectorbt-backtesting-skills | TANPA FILE LICENSE — referensi cara backtest saja, jangan salin/distribusi ulang verbatim (INDEX). |
| awesome-claude-skills (864 skill vendored) | TANPA LICENSE; 7 yang trading-adjacent hanya wrapper automasi API Composio (coinbase/coinmarketcap), bukan playbook. |
| trading-skills-roman-rr | PAYWALL: level Pro berbayar untuk entry/SL/TP/size; free tier cuma sinyal tanpa level; butuh free key. |
| gmgn-skills | Niche memecoin Solana/BSC/Base; butuh API GMGN. Bukan spot BTC/ETH. |
| senpi-skills | Niche perps Hyperliquid (15 skill + 140 template strategi); eksekusi via platform Senpi. |
| hypergrok-trading-desk | Eksekusi Hyperliquid; yang boleh dicomot hanya MODEL ORGANISASI desk-nya (7 peran, tiket, approval gate), bukan isinya. |
| superior-skills | Fokus perps Hyperliquid/Lighter/Polymarket + funding-rate-arbitrage; deployment via platform Superior Trade. Katalog pola strategi saja. |
| bytx-skills (khusus crypto-broker, crypto-size, crypto-derivs) | PERPS-ONLY v0.1: leverage/likuidasi/funding tidak ada di spot. Plus butuh install `bytx-trader` (pip/uvx) + MCP + API key exchange untuk demo; lisensi MELARANG edit/wrap kode atau kirim order di luarnya. Metodologi scanner/entry/exit/timemachine boleh diadaptasi sebagai TEKS, jangan jalankan CLI-nya tanpa keputusan wiring terpisah. |
| ctrader-skills | Hanya kalau pakai platform cTrader (forex/CFD). Tidak relevan. |
| ai-trading-claude | Format perintah `/trade …` sendiri tanpa frontmatter SKILL.md standar; saham AS; butuh sumber data (kemungkinan API key). |
| claude-trading-skills (agiprolabs) — selain kelly/exit/mean-reversion | DeFi-berat (birdeye, helius, jito, MEV, LP-math, Kalshi) + banyak skill = wrapper API butuh key. Comot 3 yang dibaca saja. |
| exit-strategies + mean-reversion (agiprolabs) — jangan wiring mentah | Condong meme/Solana/PumpFun; butuh pandas_ta/scipy/statsmodels; mean-reversion belum terbukti untuk BTC/ETH spot. Riset Damar saja. |
| finance-skills | Sebagian butuh API key (Fintel, TradingView MCP); bukan trading murni. |
| skills (gauss314) | Mayoritas konektor data butuh API key (alpha-vantage, finnhub, dsb.). Daftar sumber data saja. |
| alphagbm-trading-skills | Bahasa Mandarin; v0.2.0; tanpa data/broker/backtest. Butuh terjemahan sebelum dipakai. |
| trading-journal-skill — jangan wiring mentah | Mandarin + Inggris; butuh folder Obsidian + konfigurasi; perlu terjemahan/adaptasi dulu. |
| awesome-trading-agents / awesome-agent-skills / agent_hub (Bitget) | Bukan skill: daftar kurasi / toolkit MCP tanpa satu pun SKILL.md. |
| trader-broker (Trader-Skill-ID & day-trader-skill) + trader-pelosi | Broker = Alpaca/IDX manual; pelosi = copycat kongres AS. Tidak relevan; eksekusi tetap manual oleh Reisy. |
| day-trader-skill (6 skill di §1) | Bukan "dilarang" — tapi JANGAN wiring ganda: Trader-Skill-ID sudah adaptasi Indonesianya. Pakai sebagai referensi metodologi. |
| trading-setup (broker adapter India) | Adapter live broker hanya India (Kite/Fyers/Upstox/Dhan/Groww). Jangan sambungkan ke Indodax — tidak ada adapter-nya; pakai mode paper + konfigurasi saja. |
