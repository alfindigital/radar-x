# RADAR-X

RADAR-X is an evidence-first market-intelligence workflow for Indonesian equities. It turns a frozen Sectors snapshot into bounded reported-ownership patterns, a coverage-aware positioning index, foreign-flow context, and retrospective issuer-versus-IHSG outcomes.

A dashboard for swing traders that maps where insiders, institutions and foreign investors are positioned in Indonesian (IDX) stocks, based on public disclosures from Sectors. Every score links back to its evidence, and missing data is shown as missing, never as zero.

**Coba langsung: https://radarx.web.id**

Built for Sectors Hackathon 2026, Track 3 (Market Intelligence). Current verified snapshot: through 2026-10-08. The `/` page is the unified dashboard (positioning index and distribution pressure in one tape).

The repository is designed to run without credentials or network access. The checked-in raw snapshot is read-only at runtime; generated v2 artifacts are hash-verified before the app serves them. Provider ingestion is optional and is not required for the demo.

## Research workflow

1. **Scan the Board.** Filter the full issuer cohort (964 score rows in the saved snapshot) by accumulation or distribution and inspect component coverage rather than a hidden truncated page.
2. **Open evidence.** Follow an issuer or candidate pattern to see the bounded event window, holder names, transaction date, feed report date, safe source links, foreign flow, and missing observations.
3. **Measure the past.** Read the 7-, 30-, and 60-day matched-session outcomes. Incomplete horizons stay Pending or Unavailable and are never shown as zero.

## Quick start

```bash
npm ci
npm run dev
# open http://localhost:3000
```

No API key is required for the saved-snapshot workflow. To regenerate derived artifacts offline, use an explicit date and keep the output under `data/`:

```bash
npm run compute -- --as-of 2026-09-22 --output data/derived-v2
```

Provider ingestion and any supplemental provider are intentionally outside the release path. Do not run them without explicit access, terms, and budget approval.

## Architecture and lineage

```text
data/*.json (frozen Sectors snapshot)
        │
        ├── snapshot/provenance validation + SHA-256 manifest
        ├── score.ts       → radarx-v2 positioning components
        ├── cases.ts       → bounded candidate patterns
        ├── outcomes.ts    → matched issuer/IHSG retrospective windows
        ├── exitwatch.ts   → cohort exit-pressure components (v3)
        └── derive.ts      → data/derived-v2/{scores,cases,exitwatch,manifest}.json
                              │
                              └── services.ts → Next.js research pages
```

The current manifest records 964 score rows (957 non-null v2 scores), 224 candidate patterns, 224 complete outcomes, 169 pending outcomes, and 279 unavailable paired outcomes, plus 844 publishable distribution-pressure readings (189 high / 122 elevated / 351 watch / 182 low). These counts are snapshot-specific; verify `data/derived-v2/manifest.json` after regeneration.

Boards that read dated feeds let you pick the session: `/foreign?to=YYYY-MM-DD` slides the 14-day window across saved flow dates, `/broker?date=YYYY-MM-DD` selects the leaderboard session (per cohort). Snapshot-derived boards (`/`, `/rotation`, `/cases`) pin to the single manifest `asOf`.

## Method limits

- Scores are cross-sectional descriptive comparisons, not forecasts or recommendations.
- Components use robust interpolated-IQR standardization and publish only with at least two rankable components.
- Candidate membership stops at the anchor event; post-anchor prices can affect only the separate retrospective outcome.
- Outcomes use the first common issuer and IHSG observed sessions within the documented seven-day tolerance. Missing evidence remains visible.
- Legacy flat-OHLC or zero-volume observations may be marked `legacy-unknown`; publication timing is not independently verified for every legacy row.
- Sectors data is the core evidence source. Optional Arjum, ZPI, or Pluang enrichment is omitted from this release because public redistribution terms and current credentials are not established here.

RADAR-X is public-data research, not investment advice, a buy/sell recommendation, or an allegation about any person. Historical outcomes do not predict future returns.

## Verification

```bash
npm test
npm run audit:data
npm run lint
npm run typecheck
npm run build
npx playwright install chromium   # once — required before e2e
npm run test:e2e
```

The browser suite runs against the local snapshot, blocks Sectors and Arjum domains, and covers desktop and mobile navigation, distribution rows, issuer search, source URLs, case outcome states, and unknown issuers. See [release evidence](docs/verification/release-evidence.md) and [claims](docs/CLAIMS.md) for the latest recorded run.

## License

[MIT](LICENSE)
