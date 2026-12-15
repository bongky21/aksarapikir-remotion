# Addendum Hummingbot — Lantai Trader Kantor AksaraPikir

> Disusun 10 Des 2026, atas perintah Reisy (00:29 WIB): "pelajari dan terapin buat
> divisi trading". Studi kode saja — TIDAK ADA trading live, TIDAK konek akun exchange,
> TIDAK ada API key, TIDAK ada uang asli, TIDAK ada eksekusi order. Hummingbot TIDAK
> di-install (butuh conda + build Cython — tidak dijalankan); yang dipelajari kodenya.
> Melengkapi, BUKAN menggantikan:
> `~/workspace/trader-skills/wiring/playbook-lantai-trader-belajar-lagi.md`
> (selanjutnya "playbook"). Kalau ada aturan yang bentrok, aturan lantai yang sudah
> disepakati (risiko 1%, pagar harian/mingguan, stop wajib, paper/demo default) yang menang.
>
> Sumber: clone shallow `--depth 1` 10 Des 2026 di
> `~/workspace/trader-skills/hummingbot/` — Hummingbot **v2.18.0**, lisensi **Apache 2.0**
> (bebas dikutip dengan atribusi; tidak ada file yang disalin ke playbook, hanya rumus +
> parameter + aturannya yang dikutip). Semua parameter di bawah diverifikasi dari kode
> (dibaca langsung + AST-parse nama field), bukan dari dokumentasi pemasaran. Hitungan
> biaya di §2 dijalankan di Python (stdlib) 10 Des 2026 — angka terverifikasi.
> Klaim yang HANYA dari README/docs (tidak dijalankan) ditandai begitu.

## 0. Hummingbot itu apa (2–3 kalimat)

Hummingbot adalah framework bot trading open-source (Apache 2.0) untuk merancang dan
menjalankan strategi otomatis di 140+ venue, termasuk Binance spot. Unit kerjanya
berlapis: **strategi V1** (Pure/Avellaneda Market Making, Cross-Exchange Market Making)
dan **strategi V2** — *controllers* (pmm_mister, grid_strike, bollinger, macd_bb,
supertrend, dman_v3, stat_arb, xemm, arbitrage) yang memanggil *executors* mandiri
(position, DCA, grid, TWAP, arbitrage, XEMM) — plus konektor exchange (REST + WebSocket),
paper trading tanpa API key, dan backtesting berbasis candle. **Ini framework, bukan
sinyal dan bukan jaminan profit** — edge-nya harus dibuktikan sendiri, dan semua
hitungannya memakai fee exchange saja (tidak ada pajak Indonesia — lihat §4.3).

## 1. Vonis jujur per strategi — apa yang cocok, apa yang tidak

| Strategi Hummingbot | Edge-nya (menurut kodenya) | Vonis buat lantai Reisy |
|---|---|---|
| Pure Market Making (V1) | Tangkap spread bid–ask + (di venue lain) rebate maker; ratusan order/hari, dua sisi | **TIDAK. Mati oleh biaya — lihat §2.** Bukan permainan yang sama dengan trade directional 1,5R Reisy |
| Avellaneda Market Making (V1) | Seperti PMM, tapi spread + harga reservasi dihitung dari volatilitas (σ), risk aversion (γ), dan depth order book (κ) | **Eksekusinya TIDAK; rumusnya riset Damar saja (§3.1)** |
| Cross-Exchange Market Making / XEMM | Maker di satu venue, hedge fill-nya sebagai taker di venue lain; profit dari selisih harga antar venue | **TIDAK buat Reisy manual** — butuh 2 akun terdanai + key + kecepatan (§3.2) |
| Spot–Perpetual Arbitrage | Selisih harga spot vs perps | **TIDAK — perps di luar framework lantai** (spot long-only, tanpa leverage) |
| AMM Arbitrage (DEX) | Selisih harga CEX vs pool AMM | **TIDAK — butuh wallet + gas + Gateway; bukan spot BTC/ETH Reisy** |
| Grid (executor) | Beli bertahap saat harga turun, jual bertahap saat naik, di dalam range | **TIDAK sebagai strategi (§3.3)** — menumpuk inventaris saat turun = melanggar stop wajib |
| DCA (executor) | Beli bertahap di level harga yang ditentukan | **BUKAN lantai Trader — ini pola Investing (Laras)**; versi Hummingbot punya TP/SL/time-limit (§3.4) |
| TWAP (executor) | Bagi satu order besar jadi N order kecil selama durasi T (kurangi market impact) | **Tidak dibutuhkan pada ukuran Reisy (§3.5)** — pola waktunya dicatat sebagai template |
| Position executor (triple-barrier) | Satu posisi directional dengan 3 barrier: stop-loss, take-profit, time-limit (+ trailing stop) | **DIADOPSI — ini format rencana baru lantai (§5)** |
| Controllers directional (bollinger, macd_bb, supertrend, dman_v3, bollingrid) | Sinyal indikator teknikal sebagai controller | **Riset Damar saja** — bukan sinyal; semua klaim lewat gate §1.10 playbook |

Prinsip vonisnya (Taka): **strategi yang edge-nya lebih kecil dari biaya round-trip
bukan strategi — itu donasi ke exchange + DJP.** Hitungannya di §2.

## 2. Kenapa market making & grid mati buat Reisy — hitungannya

### 2.1 Biaya round-trip market making di Binance + PPh 1%

Satu round-trip PMM = 1 beli + 1 jual, masing-masing notional ≈ N:

| Komponen | Tarif | Per round-trip (notional N) |
|---|---|---|
| Fee beli (taker/limit) | 0,10% | 0,10% × N |
| Fee jual | 0,10% | 0,10% × N |
| PPh Pasal 22 final atas penjualan (PMK 50/2025, platform luar, setor sendiri) | 1% dari nilai jual kotor | 1,00% × N |
| **Total** | | **1,20% × N = 120 bps** |

Verifikasi kode: fee schema konektor Binance di Hummingbot
(`hummingbot/connector/exchange/binance/binance_utils.py`) = maker 0,001 / taker 0,001
— cocok dengan §0.1B playbook. **PPh 1% TIDAK ADA di model fee Hummingbot** (lihat §4.3).

### 2.2 Spread yang harus ditangkap vs spread yang ada

| Spread BTC-USDT yang ditangkap per round-trip | Hasil bersih per round-trip |
|---|---|
| 1 bps (tipikal) | **−1,19%** |
| 2 bps | **−1,18%** |
| 3 bps | **−1,17%** |
| 10 bps | **−1,10%** |
| 20 bps | **−1,00%** |
| 120 bps (break-even) | 0% |

Contoh konkret (order Rp1.000.000, spread tertangkap 2 bps): gross Rp200 vs biaya
Rp12.000 → **net −Rp11.800 per round-trip.** PMM butuh ratusan round-trip/hari —
kerugiannya berlipat dengan frekuensi, bukan mengecil.

**Tanpa PPh pun tetap mati:** biaya round-trip 0,20% (20 bps) vs spread tipikal 1–3 bps
→ net −0,17% s.d. −0,19% per round-trip. Pajak memperburuk 6×, tapi bukan satu-satunya
penyebab. Di Binance tier Regular maker = taker 0,10% — tidak ada rebate maker yang
bisa menutup selisih (rebate hanya ada di venue/kondisi lain, bukan di sini).
Spread 1–3 bps adalah angka tipikal pasar BTC-USDT (bukan hasil ukur live di studi
ini — tapi vonisnya bertahan sampai 20 bps sekalipun; break-even baru di 120 bps,
spread yang tidak pernah ada di BTC-USDT).

### 2.3 Tiga alasan struktural (di luar biaya)

1. **Frekuensi:** PMM hidup dari ratusan–ribuan trade/hari. Aturan lantai: maks 2
   trade/hari (trial), cap awal 4/hari. Dua dunia yang berbeda.
2. **Inventaris:** PMM memegang inventaris dua sisi dan bisa berakhir "long besar di
   aset yang jatuh" (adverse selection — yang beli dari market maker adalah yang
   punya informasi/kebutuhan mendesak). Tidak ada stop-loss per trade di PMM klasik.
3. **Modal dua sisi:** PMM butuh saldo base + quote sekaligus; sizing 1% risiko/trade
   tidak berlaku — risikonya adalah seluruh inventaris.

### 2.4 Grid: sama matinya, dengan cara berbeda

- Spacing antar level default Hummingbot (`min_spread_between_orders` = 0,05% = 5 bps)
  vs biaya round-trip 1,20% → **tiap level yang selesai = −1,15%.**
- Grid membeli makin banyak saat harga turun di dalam range (tanpa stop per level) —
  di minggu BTC −23% (awal Des 2026), grid menghabiskan modal membeli ke bawah.
  Ini **melanggar aturan "stop wajib"** lantai.
- Config grid Hummingbot default `leverage = 20` (perps) — bukti executor ini
  dirancang untuk perps; di spot harus dipaksa 1, dan tetap tidak layak karena biaya.
- Satu pola grid yang BOLEH dicomot: `limit_price` — stop-out untuk **seluruh grid**
  kalau harga melewati batas rugi range. Pola "stop untuk keranjang level" ini bisa
  dipakai Sari kalau suatu hari merancang entry bertingkat (§5.4).

## 3. Yang bisa dicomot dari tiap strategi (konsepnya, bukan bot-nya)

### 3.1 Avellaneda–Stoikov — rumus spread adaptif volatilitas (riset Damar)

Kode Hummingbot (`avellaneda_market_making.pyx`, `c_calculate_reservation_price_and_
optimal_spread`) — diverifikasi dari sumber:

```
q  = (saldo_base − target_inventaris) / inventaris_total   # deviasi inventaris relatif
reservation_price = mid_price − q · γ · vol · fraksi_waktu_tersisa
optimal_spread    = γ · vol · fraksi_waktu_tersisa + (2/γ) · ln(1 + γ/κ)
bid  = min(reservation − spread/2, batas_atas_dari_min_spread)
ask  = max(reservation + spread/2, batas_bawah_dari_min_spread)
```

- γ (gamma) = risk aversion; κ (kappa) = depth order book / intensitas trading
  (diestimasi dari data order book); vol = volatilitas absolut (std dev antar tick,
  bukan persen — kode Hummingbot menormalisasi γ sebagai fraksi dari volatilitas,
  menyimpang dari paper aslinya; catat itu kalau mengutip).
- **Pelajaran yang bisa dipakai lantai:** spread/stop yang optimal **membesar dengan
  volatilitas (σ) dan dengan posisi inventaris yang menyimpang dari target**. Ini
  sejalan dengan aturan playbook §5 (stop dari ATR) — Avellaneda memberi rumus
  formalnya, bukan aturan baru. Damar boleh memakai rumus ini untuk riset
  "seberapa lebar stop/spread yang masuk akal pada ATR hari itu" — sebagai hitungan
  di kertas, bukan sebagai bot.
- **Jangan** menjalankan Avellaneda sebagai strategi: biaya §2 membunuhnya sama
  seperti PMM.

### 3.2 XEMM / arbitrase antar venue — konsep hedge, bukan eksekusi

Config XEMM (`xemm_executor/data_types.py`, AST-terverifikasi): `buying_market` +
`selling_market` (harus beda venue, pair harus interchangeable = aset dasar sama),
`maker_side`, `order_amount`, dan band profitabilitas
`min_profitability ≤ target_profitability ≤ max_profitability` — order maker
di-reprice ke target setiap kali profitabilitas keluar dari band.
Arbitrage executor: `order_amount`, `min_profitability`, `gas_conversion_price`
(orientasi DEX).

- Buat Reisy manual: **tidak bisa.** Butuh dua akun terdanai, API key, dan eksekusi
  dalam hitungan detik; selisih harga BTC Binance vs Tokocrypto biasanya < biaya
  transfer + withdrawal + fee dua sisi. Transfer antar exchange butuh menit — selisih
  sudah hilang.
- Konsep yang dicatat (pengetahuan saja): **hedge fill di venue lain** — kalau suatu
  hari lantai merancang strategi dua venue, XEMM adalah template-nya (band
  profitabilitas + reprice, bukan harga tetap).

### 3.3 Grid — hanya `limit_price`-nya

Lihat §2.4. Selain stop-out grid, parameter grid yang berguna sebagai kosakata:
`start_price`/`end_price` (batas range), `max_open_orders` (default 5),
`min_order_amount_quote` (default US$5). Tidak ada yang diadopsi sebagai strategi.

### 3.4 DCA — untuk lantai Investing, bukan Trader

Config DCA (`dca_executor/data_types.py`, AST-terverifikasi): daftar pasangan
`amounts_quote` + `prices` (level beli bertahap), plus **opsional** `take_profit`,
`stop_loss`, `trailing_stop`, `time_limit`, mode MAKER/TAKER, `activation_bounds`.

- Catatan penting: DCA Hummingbot **bisa** dipasangi stop-loss dan time-limit — jadi
  DCA di sini bukan "beli buta saat turun". Kalau lantai Investing (Laras) suatu hari
  memakai pola DCA, syaratnya: **wajib ada stop_loss + time_limit** (ikut format §5).
- Lantai Trader TIDAK memakai DCA: DCA tidak punya setup, tidak punya kondisi batal
  berbasis struktur pasar — ia jadwal beli, bukan trade.

### 3.5 TWAP — template bagi order, bukan strategi

Config TWAP (`twap_executor/data_types.py`, AST-terverifikasi): `total_amount_quote`,
`total_duration`, `order_interval`, mode MAKER/TAKER.

```
jumlah_order = total_duration // order_interval + 1
ukuran_per_order = total_amount_quote / jumlah_order
```

- Mode TAKER = market order (pasti terisi, bayar taker); mode MAKER = limit order
  dengan `limit_order_buffer` + `order_resubmission_time` (order yang tidak terisi
  dikirim ulang). **Di Binance Regular maker = taker 0,10% — mode MAKER TIDAK
  menghemat fee**, hanya memberi kontrol harga limit.
- Buat Reisy: **tidak dibutuhkan.** Notional Rp1jt di BTC-USDT tidak punya market
  impact yang berarti — membagi order tidak menghemat apa pun, hanya menambah
  kompleksitas + biaya tetap per order. Dicatat sebagai template kalau ukuran posisi
  membesar puluhan kali lipat.

## 4. Konektor Binance — fakta yang relevan dengan hitungan lantai

### 4.1 Jenis order yang didukung (terverifikasi dari kode)

`BinanceExchange.supported_order_types` (`binance_exchange.py:114-115`):
**LIMIT, LIMIT_MAKER (post-only), MARKET.** Tidak ada stop-limit / OCO di level
konektor ini — stop-loss di Hummingbot dieksekusi sebagai MARKET order saat harga
menyentuh level (lihat §5.2 kenapa itu benar).

- **LIMIT_MAKER (post-only)** = order yang dibatalkan kalau akan langsung match
  (dijamin maker). Di tier Regular tidak ada diskon maker — post-only di sini hanya
  berguna untuk kontrol slippage, bukan penghematan fee. Jangan ajarkan "pakai
  post-only supaya murah" — di Binance Regular itu salah.
- Fee dihitung dari `is_maker = (order_type == LIMIT_MAKER)`; fee schema konektor:
  maker 0,001 / taker 0,001 (`binance_utils.py:13-14`) — **cocok dengan §0.1B
  playbook (0,10%/sisi)**. Diskon BNB 25% tidak ada di schema default konektor —
  Hummingbot tidak memodelkan diskon BNB; hitungan lantai (§0.1B) tetap yang dipakai.

### 4.2 Paper trading — simulasi lawan data live, tanpa key (klaim README)

README Hummingbot: `hbot create simple_pmm --name conf_paper_bot.yml --set
exchange=binance_paper_trade --set trading_pair=BTC-USDT` lalu `hbot start` —
**tanpa API key**, simulasi terhadap data pasar live Binance. Script
`scripts/simple_pmm.py` memakai `exchange = "binance_paper_trade"` sebagai default.
**Tidak dijalankan di studi ini** (butuh install Hummingbot) — dicatat sebagai klaim
README, bukan hasil uji.

Cara kerja paper trade (dari kode `paper_trade_exchange.pyx`): order diisi dengan
**berjalan di order book nyata** (baris bid/ask dikonsumsi satu per satu; kalau depth
tidak cukup, order hanya terisi sebagian + peringatan saldo). Ini lebih jujur
daripada backtest candle — ada batas depth. Tapi: **MarketConfig default fee = 0,0**
(`paper_trade/market_config.py: default_config`) — paper trade default **TIDAK
memotong fee** kecuali dikonfigurasi. Dan tidak ada PPh (§4.3).

**Vonis buat lantai:** paper trading Hummingbot adalah alat riset strategi BOT buat
Damar — BUKAN pengganti Demo Trading Binance buat trial manual Reisy. Demo Binance
(aplikasi, dana virtual) tetap jalur trial Reisy karena ia manual dan tanpa install.
Kalau Damar memakai paper trade Hummingbot untuk simulasi strategi, fee + PPh wajib
dikonfigurasi/dihitung manual (§6, checklist Wira/Putri).

### 4.3 Lubang terbesar: Hummingbot tidak mengenal PPh 1%

Tidak ada — di seluruh konektor Binance maupun mesin fee — komponen pajak Indonesia.
`TradeFeeSchema` Binance hanya punya maker/taker percent. Konsekuensinya:

- **Semua PnL dari backtest/paper trade Hummingbot adalah PnL SEBELUM pajak
  Indonesia.** Untuk Reisy (Binance, platform luar), kurangi **1% dari nilai setiap
  penjualan** sebelum menyebut angka itu "bersih".
- Wira: kolom jurnal "pajak 1% per penjualan" (§7 playbook) berlaku juga untuk hasil
  simulasi Hummingbot — tanpa itu, expectancy simulasi menipu dengan cara yang sama
  seperti demo Binance tanpa biaya simulasi (§0.1C).
- Putri: setiap vonis atas hasil simulasi Hummingbot wajib berlabel "belum termasuk
  PPh" kalau pajaknya tidak dihitung — atau sertakan hitungan pajaknya.

## 5. Yang DIADOPSI — format triple-barrier + disiplin eksekusi

### 5.1 Position executor = format rencana trade lantai (baru)

Satu posisi directional Hummingbot didefinisikan oleh (`position_executor/
data_types.py`, AST-terverifikasi):

```
TripleBarrierConfig:
  stop_loss:      jarak dari entry (desimal, wajib > 0 bila diisi)
  take_profit:    jarak dari entry (desimal, wajib > 0 bila diisi)
  time_limit:     detik (opsional)
  trailing_stop:  { activation_price, trailing_delta } (opsional)
  open_order_type:            LIMIT (default)
  take_profit_order_type:     MARKET (default)
  stop_loss_order_type:       MARKET (default, WAJIB market — lihat §5.2)
  time_limit_order_type:      MARKET (default, WAJIB market — lihat §5.2)
PositionExecutorConfig:
  trading_pair, connector_name, side (BUY/SELL), entry_price (opsional —
  diambil dari order book bila kosong), amount, triple_barrier_config,
  leverage (default 1), activation_bounds (rentang harga aktif, opsional)
```

**Mulai sekarang, tiap rencana Sari ditulis dalam format ini** (ganti format lama
yang hanya entry/stop/target): entry + stop_loss + take_profit + **time_limit** +
trailing_stop (bila ada) + activation_bounds (bila ada) + jenis order tiap barrier.
Contoh pemetaan ke aturan lantai: stop_loss = stop 5% (atau dari ATR/struktur);
take_profit = target 1,5R; **time_limit = flat-by 21.30 WIB** (dalam detik sejak
entry); activation_bounds = rentang harga tempat setup berlaku (di luar itu = tidak
ada trade — sejalan dengan "kondisi batal" Damar).

### 5.2 Aturan jenis order — stop & time-limit HARUS market

Validator Hummingbot memaksa: `stop_loss_order_type` dan `time_limit_order_type`
harus MARKET — alasannya tertulis di kode: *"Time limit and stop loss have to close
the position at any price, so they can't be resting limit orders."*
Ini aturan yang benar dan diadopsi lantai: **stop-loss dan penutupan waktu tidak
boleh berupa limit order yang bisa tidak terisi.** Reisy mengeksekusi manual — padanannya:
saat stop/tenggat kena, tutup dengan market order, jangan pasang limit dan berharap.

### 5.3 Time-limit sebagai barrier ketiga (baru buat lantai)

Playbook lama punya flat-by 21.30 sebagai aturan jam, tapi bukan sebagai barrier
formal per trade. Adopsi dari Hummingbot: **setiap trade punya time_limit eksplisit**
— kalau TP dan SL belum kena sampai batas waktu, posisi ditutup apa pun harganya.
Buat lantai: time_limit = min(sisa waktu sampai 21.30 WIB, batas waktu setup di
rencana Sari). Ini menutup lubang "trade menggantung semalaman" secara definisi,
bukan cuma sebagai imbauan.

### 5.4 Trailing stop — formatnya, bukan kewajiban memakainya

`TrailingStop { activation_price, trailing_delta }` — trailing baru aktif setelah
harga menyentuh activation_price, lalu stop mengikuti di jarak trailing_delta.
Lantai BOLEH memakai format ini di rencana (Sari menulis keduanya bila memakai
trailing); **tidak wajib** — trailing stop adalah opsi, bukan aturan baru. Kalau
dipakai, catat MFE/MAE-nya di jurnal Wira untuk kalibrasi (apakah trailing
membantu atau malah memotong winner terlalu cepat).

### 5.5 Barrier yang diskalakan volatilitas (riset Damar)

`TripleBarrierConfig.new_instance_with_adjusted_volatility(volatility_factor)` —
SL, TP, dan trailing stop dikalikan faktor volatilitas; **time_limit TIDAK ikut
diskalakan**. Ini formalisasi dari "stop dari ATR" (§5 playbook): saat ATR naik 1,5×,
jarak SL/TP ikut 1,5× (dan ukuran posisi mengecil supaya risiko tetap 1% — sizing
§6 playbook). Damar boleh memakai pola ini di riset; Sari menulis faktornya di rencana
bila dipakai.

### 5.6 Disiplin eksekusi Hummingbot yang diadopsi sebagai checklist

| Mekanisme Hummingbot (terverifikasi dari kode) | Adopsi lantai |
|---|---|
| **Kill switch** (`core/utils/kill_switch.py` + `client_config_map.py`): cek profitabilitas tiap 10 detik; berhenti kalau ≤ −rate ATAU ≥ +rate; default rate 10% (contoh prompt: −5 = rugi 5%) | Pagar divisi sudah setara kill switch manual (harian 2%/mingguan 5%/stop −20%). Yang diambil: **kill switch bekerja dua arah** — berhenti juga saat target untung tercapai (anti-overtrading setelah target). Dan: kill switch **tidak bisa dinego** saat kena — sama seperti gate BLOCK Rangga. Rangga menambahkan "mode HALTED juga saat target harian tercapai" ke §6 playbook |
| **Budget checker** (`connector/budget_checker.py`): sebelum order, cek saldo tersedia + kunci kolateral; order disesuaikan ke saldo (bukan ditolak mentah-mentah) | Checklist Wira sebelum Reisy klik: saldo cukup? notional + fee + pajak terhitung? Kalau tidak cukup, **kecilkan ukuran, jangan paksa** |
| **Inventory skew** (PMM config): `inventory_target_base_pct` (default 50%) + `inventory_range_multiplier` (default 1) — ukuran bid/ask digeser supaya inventaris kembali ke target | Sebagai prinsip, bukan parameter: jangan biarkan satu koin mendominasi modal (cap 20%/instrumen fase 2 sudah ada). Tidak ada parameter baru buat Reisy (maks 1 posisi) |
| **Hanging orders** (PMM config): order limit yang tidak terisi dibatalkan pada `hanging_orders_cancel_pct` dari mid price | **Aturan order basi (baru):** limit order yang tidak terisi sampai akhir sesi (21.30 WIB) DIBATALKAN — jangan dibiarkan menggantung semalaman. Sari boleh menetapkan batas lebih ketat di rencana (mis. 30 menit) |
| **Order refresh / max order age** (PMM config, default 1800 dtk): cancel-replace berkala | Tidak untuk manual — dicatat sebagai pengetahuan saja |
| **Price floor/ceiling** (PMM config): di bawah floor hanya beli, di atas ceiling hanya jual; `moving_price_band` menggesernya berkala | Sejalan dengan `activation_bounds` (§5.1): rencana Sari menulis rentang harga aktif; di luar rentang = tidak ada trade |
| **Filled order delay** (default 60 dtk): jeda setelah satu order terisi sebelum order berikutnya | Padanannya sudah ada: jeda antar trade + review 90 detik Wira (§7 playbook) |

## 6. Backtesting Hummingbot — cara kerja, batas, dan angka yang wajib dipakai Damar

### 6.1 Cara kerja (terverifikasi dari kode)

- **Berbasis candle** (`strategy_v2/backtesting/`): tiap executor punya simulator
  (`position_executor_simulator.py`, `grid_executor_simulator.py`,
  `dca_executor_simulator.py`, `order_executor_simulator.py`) yang berjalan di
  DataFrame candle; data dari `BacktestingDataProvider` (candles feed).
- **Position simulator** (dibaca penuh):
  - Entry (limit): candle close pertama ≤ entry (buy) — fill di close candle itu.
  - TP: candle close pertama yang net_pnl_pct-nya melewati TP — **wick intra-candle
    ke TP tidak dihitung** (TP butuh close yang melewatinya).
  - SL: candle pertama yang low ≤ harga stop (buy) / high ≥ harga stop (sell) —
    fill di harga stop, **atau di open candle kalau candle dibuka melompati stop**
    (gap-through-stop ditangani dengan benar).
  - Trailing stop: dilacak dari close.
  - Time limit: menutup posisi pada waktunya.
  - Fee: `2 × trade_cost` dipotong dari return kumulatif (flat, per-leg).
- **Paper trade (live)** berbeda: mengisi order dengan berjalan di order book nyata
  (depth membatasi fill) — lebih jujur soal eksekusi daripada backtest candle.
- **Yang TIDAK dimodelkan backtest:** market impact, partial fill, slippage di luar
  `trade_cost`, spread intra-candle, latensi, dan PPh (harus masuk lewat `trade_cost`).

### 6.2 Angka `trade_cost` yang wajib dipakai buat Reisy

Default engine: `trade_cost = 0.0002` (0,02% per sisi) — **meremehkan biaya Reisy 30×**.
Hitungan yang benar (per-leg rata-rata): beli 0,10% fee; jual 0,10% fee + 1% PPh =
1,10%; rata-rata per-leg = **0,60% → `trade_cost = 0.006`**.

```
trade_cost = 0.006   # Binance Regular + PPh 1%, rata-rata per-leg
                     # (default 0.0002 DILARANG dipakai buat Reisy)
```

Damar: **setiap backtest Hummingbot yang tidak menulis `trade_cost = 0.006` (atau
lebih besar) hasilnya tidak dihitung.** Spread/slippage belum termasuk — kalau ada
angka spread terukur, tambahkan ke trade_cost.

### 6.3 Gate playbook tetap berlaku di atas hasil backtest Hummingbot

Backtest Hummingbot BUKAN pengganti gate §1.10 playbook: DSR ≥ 0,95; PBO ≤ 0,05;
panjang data ≥ MinBTL; haircut Harvey-Liu; walk-forward + CPCV dengan purge/embargo;
SEMUA varian dicatat. **Satu gate gagal = "belum terbukti".** Controllers
directional (bollinger/macd_bb/supertrend/dman_v3/bollingrid) adalah bahan riset —
bukan sinyal — dan klaim apa pun atas mereka harus lewat gate ini.

## 7. Checklist per agen (tambahan dari addendum ini)

- **Taka:** tiap rencana arah/strategi baru wajib lolos pertanyaan ke-4 (tambahan dari
  §2 playbook): "biaya round-trip strategi ini vs edge-nya berapa — tunjukkan
  hitungan seperti §2 addendum ini." Strategi yang edge-nya < biaya = ditolak di
  meja Taka, jangan diteruskan.
- **Nadia:** tulis `activation_bounds` (rentang harga aktif) di tiap analisis setup;
  skor rezim tetap BUKAN sinyal.
- **Damar:** backtest Hummingbot hanya dengan `trade_cost = 0.006` (§6.2) + gate
  §1.10; riset rumus Avellaneda (§3.1) sebagai hitungan kertas; klaim atas controller
  directional = riset, bukan sinyal.
- **Sari:** semua rencana baru memakai format triple-barrier (§5.1): entry + SL + TP
  + time_limit + trailing (bila ada) + activation_bounds + jenis order tiap barrier;
  tulis aturan order basi (§5.6).
- **Rangga:** tambahkan mode HALTED saat target harian tercapai (kill switch dua
  arah, §5.6); checklist budget checker sebelum Reisy klik (saldo + notional + fee +
  pajak); sizing tetap dari risiko di stop termasuk fee (§6 playbook).
- **Wira:** kolom jurnal "trade_cost / asumsi biaya simulasi" untuk hasil simulasi
  Hummingbot; pajak 1% per penjualan tetap dicatat (juga untuk simulasi); order basi
  yang dibatalkan dicatat sebagai "no-trade" (bukan trade).
- **Putri:** vonis atas hasil simulasi Hummingbot wajib berlabel "belum termasuk PPh"
  bila pajak tidak dihitung; DSR/PBO tetap syarat vonis edge; pisahkan vonis disiplin
  dari vonis edge (§1.8 playbook).

## 8. Langkah konkret berikutnya — draf brief tugas tes buat Taka (JANGAN dispatch sendiri)

> Draf ini disiapkan buat parent — parent yang memutuskan kapan dispatch ke kantor.

**Judul:** "Terapkan format triple-barrier Hummingbot ke 1 rencana Setup A (BTC, sesi 19.00–21.00 WIB)"

**Isi brief (draf):**
Taka, pakai Addendum Hummingbot 10 Des 2026 §5. Ambil 1 setup A terakhir yang
pernah lolos gate (atau bangun 1 setup A baru dari analisis Nadia hari itu), lalu
tulis ulang rencananya dalam format `TripleBarrierConfig` Hummingbot: entry_price,
stop_loss (jarak dari entry, dari ATR/struktur), take_profit (1,5R), time_limit
(detik sampai 21.30 WIB), trailing_stop (opsional — tulis activation + delta bila
dipakai, atau tulis "tidak dipakai" + alasannya), activation_bounds (rentang harga
aktif), dan jenis order tiap barrier (open LIMIT; SL + time-limit MARKET).
Sertakan juga: biaya round-trip rencana ini dalam R (fee Binance + PPh 1%, §0.1B),
aturan order basi (§5.6 addendum), dan checklist budget checker (§5.6).
**Bukan** eksekusi — hanya rencana di kertas. Output: 1 rencana format baru + 1
paragraf "apa yang berubah dibanding format rencana lama" (maks 5 baris).

**Kriteria selesai:** rencana memuat SEMUA field §5.1 + biaya dalam R + aturan order
basi; Taka menulis gate-check 4 pertanyaan (§2 playbook + pertanyaan ke-4 §7 addendum)
di baris pertama hasil.

## 9. Yang sengaja TIDAK diterapkan + kenapa

| Hal Hummingbot | Alasan |
|---|---|
| Menjalankan bot live (strategi apa pun) | Butuh API key + dana di exchange; lantai analisis saja. Dilarang keras oleh tugas. |
| Install Hummingbot (conda/build) | Studi kode sudah cukup; install hanya bila Damar butuh menjalankan backtest — itu keputusan terpisah, bukan sekarang. |
| API key / `hbot connect binance` | Dilarang keras. Tidak diminta, tidak dilakukan. |
| Perpetual executors & leverage (grid default leverage 20, position `leverage`) | Perps di luar framework lantai (spot long-only, tanpa leverage). |
| Gateway / DEX / AMM / LP executors | Butuh wallet + gas; bukan pasar Reisy. |
| Condor (AI harness) | Butuh LLM + eksekusi otomatis via Telegram/dashboard — di luar batas analisis saja. |
| Liquidity mining / hedge controllers | Niche insentif venue; bukan strategi lantai. |
| Market making / grid / XEMM sebagai strategi | Mati oleh biaya (§2) / butuh 2 akun + kecepatan / melanggar stop wajib. |
| Controllers directional sebagai sinyal | Belum tervalidasi; riset Damar saja + gate §1.10. |
| `trade_cost` default 0.0002 di backtest | Meremehkan biaya Reisy 30× — wajib 0.006 (§6.2). |
| Paper-trade fee default 0,0 | Menipu — fee + PPh wajib dihitung manual (§4.2–4.3). |

## 10. Status verifikasi (jujur)

| Item | Status |
|---|---|
| Clone shallow v2.18.0, Apache 2.0 | Terverifikasi (file VERSION + LICENSE dibaca) |
| Parameter executor (position/TWAP/grid/DCA/XEMM/arbitrage) | Terverifikasi dari kode (dibaca + AST-parse nama field) |
| Rumus Avellaneda (reservation price + optimal spread) | Terverifikasi dari `avellaneda_market_making.pyx` |
| Kill switch (cek 10 dtk, dua arah, default rate 10%) | Terverifikasi dari `kill_switch.py` + `client_config_map.py` |
| Konektor Binance: order types LIMIT/LIMIT_MAKER/MARKET; fee 0,001/0,001 | Terverifikasi dari `binance_exchange.py` + `binance_utils.py` |
| Backtest position simulator (entry/TP/SL/trailing/time-limit, fee 2×trade_cost) | Terverifikasi dari `position_executor_simulator.py` (dibaca penuh) |
| Paper trade: fill via order book nyata; MarketConfig default fee 0,0 | Terverifikasi dari `paper_trade_exchange.pyx` + `market_config.py` |
| Hitungan biaya PMM/grid (§2) | Terverifikasi — dijalankan di Python 10 Des 2026 |
| Spread BTC-USDT tipikal 1–3 bps | Asumsi pasar umum, BUKAN ukur live di studi ini — vonis bertahan sampai 20 bps |
| Paper trade `binance_paper_trade` tanpa key | Klaim README (tidak dijalankan — butuh install) |
| Unit test Hummingbot | TIDAK dijalankan — butuh conda + build Cython (berat, di luar lingkup studi kode) |
| Data live / harga / order book | TIDAK ditarik — studi kode saja |
