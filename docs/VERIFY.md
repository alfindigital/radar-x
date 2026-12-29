# Verify the saved RADAR-X snapshot

## Public site

1. Open [the board](https://radarx.web.id/) and check that the data cutoff is 2026-10-08.
2. Open [the issuer directory](https://radarx.web.id/api/tickers). Expect 962 unique symbols and one entry for BBCA.
3. Open [the BBCA page](https://radarx.web.id/stock/BBCA). Check the issuer name and the same cutoff date.

## Local checks

After installing the locked dependencies with `npm ci`, run `npm test` and `npm run typecheck`.
Run `npm run audit:data` to verify the saved data. Each command must exit with code zero.
Use `data/derived-v2/exitwatch.json` to check the score counts. Of 964 rows, 844 have scores and 120 are suppressed.
These checks use the saved snapshot without a market data subscription.
