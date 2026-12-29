# Catatan teknis RADAR-X untuk data 8 Oktober 2026

Rincian di bawah mencatat pengujian saat data disiapkan.
Gunakan [panduan utama](../HANDOFF.md) untuk status situs dan [panduan verifikasi](../VERIFY.md) untuk pemeriksaan terbaru.

- **Version:** `radarx-v3` **Exit Watch — built, audited, remediated.** v2 board
  preserved at `/?v=radar`.
- **Audit 2026-10-06 (`docs/AUDIT-2026-10-06.md`, 32 findings):** semua P1 +
  P2 kritis diremediasi di `f659a5e`; sisanya (window convention, rotation
  coverage, scheduler contract, docs) ditutup di sesi ini.
- **Window convention (inclusive-count):** "N-day window" = N tanggal kalender
  berakhir di as-of. 14d → `asOf−13`; 90d insider → `asOf−89`. Konsisten di
  `exitwatch.ts`, `services.ts` (windowStats + flow radar), `score.ts`.
- **Rotation coverage:** `flowObserved`/`flowExpected` di `RotationSubsector`;
  UI rotasi menampilkan cakupan "N/M issuers" — bukan lagi implisit nol.
- **Coverage expansion (2026-10-05):** universe-wide broker backfill
  (`ingest --universe --only-missing`, 647 calls / 703 symbols, 404s = honest
  no-data) → `broker_rows` 238,604 rows; daily tug-of-war series **863/962**.
  `brokers_top` now split per cohort (all/institutional/retail sessions) →
  `/broker?cohort=` tabs. Board header shows IHSG context (`index_daily`).
- **Post-audit fixes (all verified):** dossier suspensions show newest
  (`slice(0,3)` on DESC-sorted feed); `window.from` is the 14-day bound on
  every row; empty `cohort_top` sides are missing evidence not zero;
  `sparse_broker` counts cohort-top observations; `loadSnapshot`/`loadDerived`
  are mtime-cached (`filecache.ts`); suppressed listing capped at 150 rows
  ("Showing first N of M"); `?f=` accepts `positive`/`negative` keys
  (`akumulasi`/`distribusi` still work).
- **Design (2026-10-05):** "Dark market terminal" redesign — see `DESIGN.md`.
  Phosphor-on-near-black dark default + paper light, IBM Plex Sans/Mono,
  sharp corners, terminal tabs, signal gauges, row tint stripes ≥75,
  `PrimaryNav` active states. Dials: ENERGY 2 / RHYTHM 2 / MOTION 1.
  Antislop pointer lives in `AGENTS.md`. QA: `scripts/qa-redesign.mjs` →
  `docs/verification/redesign-terminal/`.
- **Routes:** `/` = unified Dashboard (positioning index + distribution
  pressure in one tape; legacy `?v=radar`/`?f=` links resolve onto it) ·
  `/broker`, `/broker/[code]` new · dossier has a Distribution pressure panel
  (tug-of-war chart, component coverage, suspension/CA context). Session
  pickers where dated feeds allow it: `/foreign?to=` (14d window end over
  saved flow dates) and `/broker?date=` (leaderboard session per cohort).
  Subtitle prose stripped — headers are h1 + stats/controls only.
- **Engine:** `src/lib/exitwatch.ts` — instExit .30 / foreignExit .25 /
  insiderExit .25 / retailAbsorb .20, robust-z clipped ±3, coverage gate ≥0.5.
- **Cohort truth:** registry 88 brokers = inst 39 / mixed 42 / unknown 2 /
  retail 5. Mixed+unknown excluded from both sides — labeled subset, not census.
- **Precision overlay:** `cohort_top.json` — 31 symbols × retail+institutional
  top-N, 62 API calls spent, echo-verified before bulk. Engine prefers it over
  registry-labeled `broker_top`.
- **New plumbing:** `src/lib/feeds.ts` (registry/suspensions/corpActions/
  brokerTop/brokersTop/cohortTop), `derive.ts` ExitFeeds + `indexBySymbol`,
  `compute.ts` loads all feeds + hashes them into manifest `feedHashes`.
- **Docs:** `docs/EVIDENCE_V3.md` = feed inventory + spend + limitations.
- **Mobile QA (2026-10-05):** 360px sweep via `scripts/qa-mobile.mjs` across 14
  routes → fixed clipped theme toggle + wrapped logo (search moved to a
  full-width row under MobileNav on <md), duplicate React key on broker
  profiles (cohort now shown per appearance), 2 stale lint errors. Evidence:
  `docs/verification/mobile-qa-360/`. Prod v3 smoke-verified 200 on all routes.
