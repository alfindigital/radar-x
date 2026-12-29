# RADAR-X

Baca [status situs dan data](../HANDOFF.md) lalu ikuti [pemeriksaan tanpa mengambil data baru](../VERIFY.md).
Lihat [catatan teknis](CURRENT_STATE.md) untuk rincian mesin Exit Watch.

## Saat mengubah kode

1. Terminologi register institusional — dilarang "smart money"/"bandar".
2. `*.json` LF-locked via `.gitattributes` — jangan tulis CRLF di data files.
3. `tests/` excluded dari tsconfig — tes jalan via `tsx --test`, bukan typecheck.
