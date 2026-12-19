# Data quality report

Generated from `data/quality-report.json` (fetched 2026-10-24).

## Summary

- 1036 prize rows, 1028 laureates (1000 people, 28 organizations), award years 1901–2026.

## Special cases counted

| Case | Count |
|---|---|
| Birth date given only as a year or month | 23 |
| No birth date | 0 |
| No birthplace | 3 |
| Organizations (no birth data) | 28 |
| Repeat winners | 7 |
| Prizes awarded but not received | 3 |
| No affiliation listed | 270 |
| More than one affiliation | 84 |
| More than one residence | 3 |
| Residence used where affiliation was missing | 226 |
| Birthplaces geocoded with Nominatim | 35 |
| Placed at the country center only | 7 |
| No coordinates at all | 3 |
| Prize years not awarded | 49 |
| Cross-check mismatches | 0 |

The full per-laureate list is in `data/quality-report.json`.
