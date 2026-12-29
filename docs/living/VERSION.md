# VERSION — RADAR-X

## radarx-v3 "Exit Watch" (2026-10-08 snapshot)

### Added
- 6 Sectors feeds: broker registry, cohort top buyer/seller, broker top daily, suspensions, corporate actions, free float
- `exitwatch.json` derived artifact — exit-pressure score 0–100 + flags
- Exit Watch board (default `/`), dossier Exit Door, `/broker` + `/broker/[code]`
- Fix: `instNetZ`/`retailExodusZ` resolved via broker registry

### Changed
- `engineVersion` → `radarx-v3`; homepage default → exit board (`?v=radar` legacy)

## [radarx-v2] — 2026-09-22 snapshot

Initial hackathon build: positioning score, cases + outcomes, provenance manifest, 962-issuer universe.
