# RADAR-X handoff

[The dashboard](https://radarx.web.id) serves the **2026-10-08** snapshot.
The website remains available after the hackathon. Daily ingestion ended in October.
The release branch is `main`. The app reads the JSON files bundled by `next.config.ts`.
Use the [verification guide](VERIFY.md) to check the site without contacting a market data provider.

## Snapshot

Exit Watch publishes 844 readings from 964 score rows. The other 120 have insufficient coverage.
The issuer directory has 962 unique tickers. See [the claims and data sources](CLAIMS.md) for the distinction.
Windows include the end date. For example, the 14-day window starts on September 25 and ends on October 8.

## Data preparation

These commands document how the data was collected. Running them consumes provider credits.
They are outside routine verification and require prior authorization.

### Sector rotation board (added 2026-10-01)

- New route `/rotation` (+ `/rotation/[sub]` drill-down) reads `data/sector_rotation.json`, a saved artifact covering all 33 IDX subsectors: market-cap change (1w/1y/YTD + monthly series), median/weighted PE, weighted max drawdown and RSD, top 1-month movers, member issuers, and net foreign flow aggregated from the saved flow session.
- Refresh with `npm run ingest -- rotation` (≈69 credits for the default `market_cap,statistics,stability,companies` section set + member mapping). Member lists are reused across refreshes; pass `--refresh-members` to rebuild them. Sections are selectable via `--sections a,b,c` — each requested section bills once per subsector.
- Issuer taxonomy map (added 2026-10-01): `data/taxonomy.json` covers all 962 issuers — sector/subsector/industry/sub-industry labels + slugs, listing board, market cap, listing date — built from `company/report/{symbol}?sections=overview` (~962 credits, one-time; incremental on re-run, `--full` to force). Member tables on `/rotation/[sub]` join it to show each issuer's industry.

### Market boards snapshot (added 2026-10-01)

`npm run ingest -- boards` (~56 calls) writes five artifacts: `data/broker_registry.json` (88 brokers: code/name/is_foreign/cohort/licenses), `data/idx_total.json` (daily IDX aggregate mcap, ~1mo), `data/index_daily.json` (17 indices; kept to 2026-09-01+; KLSE has no history feed), `data/free_float.json` (961 issuers; BIMA has no float row), and `data/top_changes.json` — a dated gainers/losers snapshot accreted per session (endpoint is current-only, no date param; first capture 2026-09-30). `boards --lite` is the daily mode (3 calls: top-changes + idx-total merge + latest index closes). Free-float monthly-ish; brokers static.

### Rolling ownership ingest (added 2026-10-01)

`npm run ingest -- ownership [--full]` pulls `company/report?sections=ownership` for the N least-recently-fetched symbols → `data/ownership.json` (holders/whales/conglomerate groups/inst flow/top txn, all flat rows keyed by symbol; checkpoint-written every 50 symbols so a killed run keeps landed data). 1 credit per symbol per refresh. **Full-universe coverage completed 2026-10-02: 962/962 issuers** — 4.6k named holders, 6.5k institutional-flow months, 828 whale tags, 306 conglomerate links.

`holders`/`broker` ingest accept `--universe` to widen from the insider-active watchlist (~266 symbols) to the full taxonomy; both batch-write every N symbols (per-call rewrites race Windows file locks). `shareholders-composition` full-universe completed 2026-10-02 — `holders_monthly.json` covers all 962 issuers through the **2026-09-30 EOM** row (KSEI September data published early Oct). Broker rows cover the 266-symbol watchlist through 2026-10-01 (one `broker-summary` call returns ~10 recent days, which closed the 19–30 Sep gap in a single pass).
- Navigation gained a "Sectors" entry on desktop and mobile.
