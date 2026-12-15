# Verify trading levels before presenting a plan

## Recompute levels from fresh candles

- Fetch fresh candle data for the exact pair, venue and timeframe before you state any support, resistance, moving average, range low or range high.

- Recompute derived levels such as a 200 day low or a 50 day EMA from that candle series instead of carrying a level forward from memory, an earlier plan or an older snapshot.

- Check whether a claimed support or resistance level has already been breached intraday or on a close since the date it was first identified.

- Record the source, pair, timeframe and the date and time of the last candle behind every level you present.

## Hold interim numbers until verification returns

- Label any level that is still awaiting verification as unverified and give its snapshot date, or leave it out of the interim answer entirely.

- Never present a remembered level as a current fact while a delegated check, a data fetch or a candle calculation that could contradict it is still outstanding.

- Correct a wrong level in the same update where the verified figure arrives, and state plainly which earlier figure was stale and what replaces it.

## Present the plan with its gates

- Give scenario ranges with costs and downside cases instead of a single promised return, and name the invalidation level and the close that would cancel the plan.

- State the entry trigger, stop, target and time limit only with levels verified in this session, and say no trade when the trigger has not been touched.

- Turn any promised watch into a scheduled check after the relevant candle close, and close the loop with what the gate actually did.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Websites

- [TradingView](https://www.tradingview.com/) for chart and candle checks. Carry the exact pair and timeframe into `browser.browse` and verify the last closed candle, the range low and high, and any moving average value on the chart itself.

- [CoinGecko](https://www.coingecko.com/) for a spot price cross check. Carry the coin name into `browser.browse` and verify the current price and its timestamp against the candle source before quoting either.

## Alternatives for better results

- Delegate an independent level check to a second agent or source when the plan would put real money at risk, and reconcile any disagreement before presenting the plan.

- Keep a dated level note for an open plan so the next session can see which figures are stale and recompute them instead of reusing them.

- Present the analysis as paper or demo only until the strategy has a measured track record and the user has explicitly decided on venue, capital and execution.
