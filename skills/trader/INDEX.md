# Index Skill Trader — Bahan Playbook Lantai Divisi Trader

> Dikumpulkan 4 Des 2026 (pagi) dari GitHub. Semua repo di-clone `--depth 1` ke
> `~/workspace/trader-skills/github/<nama-repo>/` — **hanya dibaca file markdown-nya,
> tidak ada script/code yang dijalankan, tidak ada install pip/npm.**
> Total di disk: **31 repo, 209 MB, 1.331 file SKILL.md** (termasuk 864 skill vendored
> di `awesome-claude-skills` yang mayoritas BUKAN trading — skill trading yang
> relevan ≈ **450+ unik** setelah dikurangi duplikat).
> Bintang = per 3 Des 2026. Semua repo di bawah ini masih aktif (update terakhir
> mayoritas 2–3 Des 2026) kecuali dicatat lain.

## Cara pakai index ini

- Lantai Trader di Kantor AksaraPikir Live belum di-wiring ke skill mana pun.
  Index ini bahan pemilihan, bukan instalasi ke lantai.
- Format yang dipakai lantai: SKILL.md + frontmatter (`name` + `description`),
  sama seperti `~/workspace/custom-skills/fb_pro_book_videos/SKILL.md`.
- **Aturan keras yang berlaku di hampir semua pack ini (dan wajib dipertahankan
  di lantai): paper trading default, tidak ada order tanpa "yes" eksplisit dari
  Reisy, stop-loss wajib, bukan nasihat keuangan (not financial advice).**
- Sebagian besar skill US-sentris. Yang paham IDX/BEI cuma dua repo:
  `Trader-Skill-ID` dan `Trading-AI-Agent-Skills`. Sisanya perlu adaptasi
  (lihat "Template adaptasi IDX").

## Rekomendasi teratas (5) buat lantai Trader

| # | Skill pack | Dipakai untuk | Kenapa |
|---|-----------|---------------|--------|
| 1 | **Trader-Skill-ID** (`Dhkysf/Trader-Skill-ID`) | INTI lantai — analisis, entry/exit, risiko, scanner, berita, Time Machine | Satu-satunya pack **Bahasa Indonesia, IDX/BEI + forex**, paham ARA/ARB, lot 100 lembar, jam WIB. Adaptasi langsung dari pack day-trader no. 2 di bawah. MIT, tanpa API key, paper default. Kelemahan jujur: repo baru (0 bintang, Nov 2026), komunitas belum teruji. |
| 2 | **day-trader-skill** (`Jakeschincariol/day-trader-skill`) | INTI cadangan + metodologi (risk gate PASS/BLOCK, Time Machine Monte Carlo 10.000x) | 10.847 bintang, pack day-trading paling matang. 11 skill, MIT, tanpa API key, data publik gratis (Yahoo Finance, SEC EDGAR). Yang US-spesifik (jam NYSE, PDT) harus diganti aturan IDX — persis yang sudah dilakukan Trader-Skill-ID. |
| 3 | **trading-skills** (`reddygopalkrishna/trading-skills`) | Tulang punggung umum — 21 skill semua lane: chart, patterns, scanner, news, earnings, entry, risk, size, journal, review, backtest, odds, plan | "Any market, any broker, zero API keys." Satu-satunya pack yang menutup **keempat lane lantai sekaligus** (analisis, strategi, risiko, jurnal) dalam satu keluarga yang koheren. MIT. Kelemahan: repo kecil (9 bintang), kurang dikenal. |
| 4 | **claude-trading-skills-india** (`Shubhamkumartrichy/claude-trading-skills-india`) | Template adaptasi IDX — struktur pasar, aliran institusional, breadth, sector rotation, backtest-lab | 35 skill, paling lengkap sebagai **contoh adaptasi pasar berkembang**: ganti NSE/BSE→IDX, FII/DII→asing/lokal, pajak India→pajak Indonesia. Termasuk position-sizing, stop-loss, RSI divergence, Fibonacci, multi-timeframe. |
| 5 | **claude-trading-skills-tradermonty** (`tradermonty/claude-trading-skills`) | Perpustakaan referensi dalam — backtest-expert, drawdown-circuit-breaker, breadth-chart-analyst, breakout-trade-planner, CANSLIM, crypto-regime-analyzer | 9.637 bintang, ~72 skill unik, paling dalam. US-sentris berat (CANSLIM, Druckenmiller, bubble detector AS) — dipakai dengan cara **comot per skill**, bukan borongan. Berat di disk (60 MB, mostly docs+scripts+examples). |

## Pemetaan ke 4 agen lantai Trader (usulan)

| Agen lantai | Skill utama | Cadangan |
|---|---|---|
| Analis Pasar | `Trader-Skill-ID: trader-scanner, trader-news, trader-core` + `trading-skills: trading-chart, trading-patterns, trading-scanner, trading-market` | `day-trader-skill: trader-scanner, trader-analyst, trader-news` · `finance-skills: finance-sentiment, sepa-strategy` |
| Strategi | `trading-skills: trading-setup, trading-plan, trading-entry, trading-odds` + `Trader-Skill-ID: trader-entry, trader-exit, trader-timemachine` | `claude-trading-skills-india: breakout-planner, momentum-scanner` · `superior-skills: breakout, donchian-strong-regime, scalping, grid-trading` (template strategi) |
| Manajemen Risiko | `Trader-Skill-ID: trader-risk, trader-budget` + `trading-skills: trading-risk, trading-size` | `day-trader-skill: trader-risk, trader-budget` · `claude-trading-skills: kelly-criterion, exit-strategies` · `hermes-...: trading-risk-gate` |
| Jurnal & Evaluasi | `trading-skills: trading-journal, trading-review` + `trading-journal-skill` + `Snap-Trade` (review dari screenshot chart) | `trading-audit-dashboard` (audit Kelly/Monte Carlo dari statement broker) · `alphagbm: gbm-trade` (review berbasis bukti, Mandarin) |
| Backtesting (lintas agen) | `vectorbt-backtesting-skills` (⚠️ tanpa lisensi — referensi saja, jangan salin verbatim) + `tradermonty: backtest-expert` | `Trading-AI-Agent-Skills: backtest-strategy-optimizer` · `claude-trading-skills-india: backtest-lab` |
| Crypto (kalau Reisy main crypto) | `bytx-skills` (8 skill, paper default) | `gmgn-skills` (memecoin Solana/BSC/Base, butuh API GMGN) · `senpi-skills` / `hypergrok-trading-desk` (perps Hyperliquid — niche) |
| Forex (kalau Reisy main forex) | `Trader-Skill-ID` (sudah mencakup forex spot) | `ctrader-skills` (hanya kalau pakai platform cTrader) |

## Daftar lengkap — semua repo yang diinstall

Legenda penilaian: **BAGUS** = substansial, format SKILL.md benar, langsung pakai.
**LUMAYAN** = berguna tapi ada syarat (bahasa, paywall, niche, butuh API key).
**SKIP** = bukan skill / tidak relevan / tidak bisa dipakai sebagai playbook.

| Repo (path) | ★ | Skill | Lisensi | Penilaian |
|---|---|---|---|---|
| `github/day-trader-skill/` — [Jakeschincariol/day-trader-skill](https://github.com/Jakeschincariol/day-trader-skill) | 10.847 | 11 | MIT | **BAGUS.** 11 skill day trading (scanner, news, entry, exit, risk, budget, broker, alerts, pelosi, timemachine). Tanpa API key, data publik gratis, paper default, order butuh yes eksplisit. SKILL.md dibaca langsung: detail, jujur ("Most people who day trade lose money"), contoh PASS/BLOCK konkret. US-sentris (jam NYSE, PDT). |
| `github/trader-skill/` — [Jakeschincariol/trader-skill](https://github.com/Jakeschincariol/trader-skill) | 2.310 | 11 | MIT | **BAGUS.** Versi investor (bukan day trade): copycat 13F, screener, rebalance, tax, budget, risk. Sama-sama matang. US-sentris berat (13F, Congress, pajak AS). |
| `github/Trader-Skill-ID/` — [Dhkysf/Trader-Skill-ID](https://github.com/Dhkysf/Trader-Skill-ID) | 0 | 10 | MIT | **BAGUS.** Bahasa Indonesia, IDX/BEI + forex spot, ARA/ARB, lot 100 lembar, jam WIB, RSS berita Indonesia. AGENTS.md-nya disiplin (stdlib only, tes offline, aturan pasar di JSON + sumber + tanggal cek). Repo baru Nov 2026, 0 bintang — belum teruji komunitas. |
| `github/Trading-AI-Agent-Skills/` — [lensetek/Trading-AI-Agent-Skills](https://github.com/lensetek/Trading-AI-Agent-Skills) | 0 | 13 | MIT | **BAGUS (dengan catatan).** ID + EN, IDX/crypto/forex/komoditas: technical-analyst (RSI/MACD/Bollinger), backtest optimizer (GA), paper-trading engine (SQLite), TimesFM forecaster, CFTC COT, economic-news-trader. Ambisius; sebagian modul berat (TimesFM butuh download model, browser-tape-interceptor, mobile-chart-server). 0 bintang, baru Okt 2026. |
| `github/trading-skills/` — [reddygopalkrishna/trading-skills](https://github.com/reddygopalkrishna/trading-skills) | 9 | 21 | MIT | **BAGUS.** 21 skill semua lane, zero API keys, any market. Termasuk journal, review, backtest, odds, patterns, plan, size. Paling lengkap sebagai tulang punggung lantai. Kelemahan: kecil, kurang dikenal. |
| `github/claude-trading-skills-tradermonty/` — [tradermonty/claude-trading-skills](https://github.com/tradermonty/claude-trading-skills) | 9.637 | 94 file / ~72 unik | MIT | **BAGUS (sebagai perpustakaan).** Paling dalam: backtest-expert, drawdown-circuit-breaker, breadth-chart-analyst, breakout-trade-planner, CANSLIM, crypto-regime-analyzer, COT contrarian, edge-pipeline. US-sentris; comot per skill. 60 MB di disk (skills 21 MB + examples 11 MB yang menduplikasi sebagian skill). |
| `github/claude-trading-skills-india/` — [Shubhamkumartrichy/claude-trading-skills-india](https://github.com/Shubhamkumartrichy/claude-trading-skills-india) | 92 | 35 | MIT | **BAGUS (sebagai template).** 35 skill pasar India: struktur pasar, FII/DII flows, breadth, sector rotation, backtest-lab, breakout-planner, position-sizing, stop-loss, RSI divergence, Fibonacci. Cetak biru adaptasi IDX. |
| `github/finance-skills/` — [himself65/finance-skills](https://github.com/himself65/finance-skills) | 3.639 | 26 | MIT | **BAGUS (sebagai pelengkap).** Koleksi analisis keuangan: sentiment, earnings preview/recap, SEPA strategy, valuation, correlation, liquidity, options-payoff, TradingView reader, social readers (X/Telegram/Discord). Sebagian butuh API key (Fintel, TradingView MCP). Bukan trading murni — ada startup/UI/skill-creator juga. |
| `github/nse-trading-skills/` — [Bhala-Srinivash/nse-trading-skills](https://github.com/Bhala-Srinivash/nse-trading-skills) | 75 | 9 | MIT | **BAGUS (kecil & bersih).** 9 skill fokus: technical-analysis, position-sizing, risk-reward-ratio, stop-loss-strategies, trailing-stops, rsi-divergence, fibonacci-trading, multi-timeframe-analysis. Zero dependencies. Template mini yang bagus buat bikin versi IDX. |
| `github/bytx-skills/` — [byttrade/bytx-skills](https://github.com/byttrade/bytx-skills) | 87 | 8 | MIT | **BAGUS (crypto).** 8 langkah satu trade crypto: scanner, derivs (funding + open interest), entry, exit, risk, size, timemachine, broker. Paper default, "never without your yes". Keluarga yang sama dengan day-trader-skill. |
| `github/claude-trading-skills/` — [agiprolabs/claude-trading-skills](https://github.com/agiprolabs/claude-trading-skills) | 614 | 68 | MIT | **LUMAYAN.** 68 skill trading/DeFi/quant: backtrader, kelly-criterion, exit-strategies, mean-reversion, cointegration, market-microstructure, copy-trading. Tapi DeFi-berat (birdeye, helius, jito, MEV, LP-math, Kalshi) dan banyak skill = wrapper API (butuh key). Comot yang umum (kelly, exit, mean-reversion), sisanya niche. 28 MB. |
| `github/ai-trading-claude/` — [zubair-trabzada/ai-trading-claude](https://github.com/zubair-trabzada/ai-trading-claude) | 347 | 16 | MIT | **LUMAYAN.** 16 skill + 5 agen analis saham AS (technical, fundamental, sentiment, risk, thesis, options, sector, screen, portfolio) + laporan PDF. Rapi, tapi tanpa frontmatter SKILL.md standar (format perintah `/trade ...` sendiri) dan butuh sumber data (kemungkinan API key untuk sebagian). |
| `github/alphagbm-trading-skills/` — [AlphaGBM/alphagbm-trading-skills](https://github.com/AlphaGBM/alphagbm-trading-skills) | 163 | 13 | MIT | **LUMAYAN.** Workflow riset kelas institusional: earnings, event attribution, evidence review, trade journaling (gbm-trade, read-only). README jujur: v0.2.0, bukan platform trading, tanpa data/broker/backtest. **Bahasa Mandarin** — butuh terjemahan/adaptasi sebelum dipakai lantai. |
| `github/vectorbt-backtesting-skills/` — [marketcalls/vectorbt-backtesting-skills](https://github.com/marketcalls/vectorbt-backtesting-skills) | 233 | 6 | ⚠️ TIDAK ADA | **LUMAYAN (referensi saja).** 6 skill backtesting VectorBT (India/US/crypto), biaya transaksi realistis, robustness testing, broker-neutral. **Tanpa file LICENSE** — jangan salin/distribusi ulang verbatim; pakai sebagai referensi cara backtest. Butuh Python + vectorbt kalau mau jalanin. |
| `github/hermes-trading-research-agent-work-package/` — [tradermonty/hermes-trading-research-agent-work-package](https://github.com/tradermonty/hermes-trading-research-agent-work-package) | 63 | 3 | MIT | **LUMAYAN.** 3 skill: research-orchestrator, cron-brief-writer, risk-gate — asisten riset always-on untuk trader saham AS. Bergantung pada repo tradermonty (sudah ada). Risk-gate-nya menarik buat lane risiko. |
| `github/superior-skills/` — [Superior-Trade/superior-skills](https://github.com/Superior-Trade/superior-skills) | 236 | 31 | MIT | **LUMAYAN.** 31 skill template strategi (bollinger-reverter, breakout, donchian, grid, scalping, mean-reversion, funding-rate-arbitrage, dsl-exit-engine, backtesting, regime-overlay). Fokus perps Hyperliquid/Lighter/Polymarket; deployment lewat platform Superior Trade. Bagus sebagai **katalog pola strategi**, bukan playbook umum. |
| `github/hypergrok-trading-desk/` — [galleonlabs/hypergrok-trading-desk](https://github.com/galleonlabs/hypergrok-trading-desk) | 650 | 17 | MIT | **LUMAYAN.** Bukan sekadar skill — **model organisasi trading desk**: 7 peran, tiket kerja, approval gate, risk-limits, post-trade-review, incident-response. Sangat mirip cara kerja Kantor (agen + tugas + approval). Tapi eksekusi Hyperliquid. Nilai terbesarnya = template struktur desk, bukan isinya. |
| `github/senpi-skills/` — [Senpi-ai/senpi-skills](https://github.com/Senpi-ai/senpi-skills) | 146 | 15 | MIT | **LUMAYAN (niche).** 15 skill + 140+ template strategi untuk perps Hyperliquid (crypto, saham, komoditas, indeks). Pro-trader, eksekusi via platform Senpi. Terlalu niche kalau Reisy belum main perps. 26 MB (mayoritas template strategi). |
| `github/gmgn-skills/` — [GMGNAI/gmgn-skills](https://github.com/GMGNAI/gmgn-skills) | 757 | 19 | MIT | **LUMAYAN (niche).** 19 skill API GMGN: holder-analysis, wallet-score, callout-score, kline-pattern, swap, token-buy. Memecoin Solana/BSC/Base. Butuh API GMGN. Hanya relevan kalau Reisy main memecoin. |
| `github/trading-journal-skill/` — [Sia12345678/trading-journal-skill](https://github.com/Sia12345678/trading-journal-skill) | 4 | 1 | MIT | **LUMAYAN.** 1 skill jurnal: review akhir hari via chat, ambil data pasar, baca screenshot broker, audit psikologi trading. Kecil (164 KB), EN + Mandarin. Bagus buat agen Jurnal. |
| `github/Snap-Trade/` — [Kirby54/Snap-Trade](https://github.com/Kirby54/Snap-Trade) | 3 | 1 | MIT | **LUMAYAN.** 1 skill: foto/screenshot chart → verdict LONG / SHORT / NO TRADE + entry, SL, TP + journaling. Cocok buat cara kerja Reisy (kirim screenshot chart, minta analisa). Kecil, 3 bintang, baru. |
| `github/trading-audit-dashboard/` — [vishalmdi/trading-audit-dashboard](https://github.com/vishalmdi/trading-audit-dashboard) | 4 | 1 | MIT | **LUMAYAN.** 1 skill audit forensik performa dari statement broker apa pun → dashboard HTML. Kelly sizing, Monte Carlo, behavioral analytics. Bagus buat evaluasi berkala. Butuh file statement broker (dipegang Reisy). |
| `github/tlc-hermes-skills/` — [FXDavid-OffbeatForex/tlc-hermes-skills](https://github.com/FXDavid-OffbeatForex/tlc-hermes-skills) | 9 | 3 | MIT | **LUMAYAN (fun).** Trading Legends Council: 10 trader legendaris (Wyckoff, Gann, Elliott, dst.) analisa satu chart lalu voting satu verdict. Menarik buat sudut pandang kedua, bukan sumber utama. Kecil (200 KB). |
| `github/skills/` — [gauss314/skills](https://github.com/gauss314/skills) | 258 | 32 | MIT | **LUMAYAN (data layer).** 32 skill konektor data pasar (yahoo-finance, alpha-vantage, finnhub, tradingview, fred-macro, sec-data, alpaca, nasdaq-data...) + backtesting, option-pricing, portfolio. Mayoritas butuh API key. Koleksi kursus UCEMA. Berguna sebagai daftar sumber data, bukan playbook trading. 26 MB. |
| `github/trading-skills-roman-rr/` — [roman-rr/trading-skills](https://github.com/roman-rr/trading-skills) | 133 | 1 | MIT | **LUMAYAN (dengan paywall).** 1 skill sinyal live crypto: 17 trigger × 44 algoritma × 3 AI expert, tiap sinyal ada reasoning + verifikasi harga. Tapi **level Pro berbayar** untuk entry/SL/TP/position size; free tier cuma sinyal tanpa level. Butuh free key. |
| `github/ctrader-skills/` — [spotware/ctrader-skills](https://github.com/spotware/ctrader-skills) | 14 | 2 | MIT | **LUMAYAN (niche).** Repo resmi Spotware: skill untuk MCP server + CLI cTrader (forex/CFD). Hanya berguna kalau Reisy pakai cTrader. |
| `github/awesome-trading-agents/` — [LLMQuant/awesome-trading-agents](https://github.com/LLMQuant/awesome-trading-agents) | 1.063 | 0 | MIT | **SKIP (sebagai skill) / referensi.** Daftar kurasi agen trading LLM + MCP + skill. Tidak berisi skill — daftar link. Berguna kalau mau cari lagi. |
| `github/awesome-agent-skills/` — [VoltAgent/awesome-agent-skills](https://github.com/VoltAgent/awesome-agent-skills) | 37.760 | 0 | MIT | **SKIP (sebagai skill) / referensi.** Daftar kurasi 1.000+ skill (umum, bukan trading). |
| `github/awesome-claude-skills/` — [ComposioHQ/awesome-claude-skills](https://github.com/ComposioHQ/awesome-claude-skills) | 80.935 | 864 vendored / 7 trading | ⚠️ TIDAK ADA | **SKIP (sebagai skill trading).** 864 SKILL.md vendored tapi cuma 7 yang trading-adjacent — dan itu wrapper automasi API Composio (coinbase, coinmarketcap, coinranking), bukan playbook trading. Repo list umum. |
| `github/agent_hub/` — [Bitget-AI/agent_hub](https://github.com/Bitget-AI/agent_hub) | 239 | 0 | MIT | **SKIP (sebagai skill).** Toolkit resmi Bitget (MCP + CLI, 89 operasi). Tidak ada satu pun SKILL.md — ini tool, bukan playbook. Dicatat kalau suatu hari lantai butuh koneksi Bitget. |

## Yang di-skip / tidak di-clone

| Repo | Kenapa |
|---|---|
| `MobiusQuant/OpenMobius-skill` (741★) | 117 MB — di atas batas 100 MB. Satu skill pengetahuan ICT/SMC. |
| `OpenByteInc/QuantDinger` (14.188★) | 89 MB, trading OS lengkap (riset + backtest + live) — code-heavy, bukan playbook skill. |
| `moss-site/moss-trade-bot-skills` (391★) | 54 MB, bot trading berkode — bukan playbook. |
| `sickn33/agentic-awesome-skills` (50.794★) | 527 MB — daftar raksasa, bukan trading. |
| `hesreallyhim/awesome-claude-code` (59.331★) | 37 MB daftar umum, bukan trading-spesifik. |
| `quantskills/quantskills` (2.994★) | **Sudah di-clone lalu DIHAPUS (98 MB).** Ternyata katalog/direktori komunitas quant (Mandarin, inisiatif PandaAI) — **0 file SKILL.md**, isinya aset website. Situsnya `quantskills.ai` tetap dicatat sebagai direktori rujukan. |

## Gap yang belum ketutup (jujur)

1. **Harga live IDX:** tidak ada skill gratis yang memberi harga real-time BEI. Yahoo Finance menutup kode IDX (mis. `BBCA.JK`) tapi delay ±15 menit. Real-time butuh broker/data vendor.
2. **Pajak Indonesia:** tidak ada skill pajak saham Indonesia (PPh final 0,1% jual, dividen 10%) — pack India punya `indian-tax-for-traders` yang bisa jadi template.
3. **Broker lokal:** semua skill broker di pack ini bicara Alpaca/broker AS atau DEX crypto. Tidak ada skill untuk sekuritas Indonesia (Stockbit, Ajaib, Mandiri Sekuritas, dsb.).
4. **Bahasa:** mayoritas pack berbahasa Inggris. Yang Bahasa Indonesia cuma `Trader-Skill-ID` (+ sebagian `Trading-AI-Agent-Skills`).
5. **Kualitas vs kuantitas:** bintang tinggi ≠ cocok buat ritel Indonesia. Pack 10.847 bintang (day-trader-skill) tetap butuh adaptasi jam pasar, tick size, ARA/ARB, dan fee broker lokal.

## Catatan keamanan (penting, dari isi pack-nya sendiri)

- Semua pack yang dinilai BAGUS di atas **tidak bisa menaruh order sendiri**; order butuh "yes" eksplisit + (di keluarga Jakeschincariol) approval kartu sekali.
- Tidak ada script Python dari repo ini yang dijalankan selama pengumpulan. Kalau lantai nanti mau memakai helper script-nya, itu keputusan wiring terpisah — baca dulu script-nya, jangan asal jalanin.
- Skill = playbook teks + alat bantu. Bukan nasihat keuangan, bukan jaminan profit. Pack day-trader-skill sendiri menulis: "Most people who day trade lose money."
