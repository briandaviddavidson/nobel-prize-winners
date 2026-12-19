# Sources

| Data | URL | Retrieved | Terms |
|---|---|---|---|
| Laureates and prizes, 1901–present: names, prize, year, birth date and place, affiliations, motivations | Nobel Prize API v2.1, https://api.nobelprize.org/2.1 (docs: https://www.nobelprize.org/about/developer-zone-2/) | 2026-10-24 (`fetchedAt` in `data/quality-report.json`) | Nobel Prize Outreach; Nobel Prize® is a registered trademark of the Nobel Foundation |
| Missing birthplace coordinates | Nominatim geocoder, https://nominatim.openstreetmap.org/ (cached in `data/geocode-cache.json`, hand fixes in `data/geocode-overrides.json`) | 2026-10-24 | © OpenStreetMap contributors, ODbL |
| Laureate portraits | Wikimedia Commons, https://commons.wikimedia.org/, found through each laureate's Wikidata ID (https://www.wikidata.org/w/api.php) | 2026 | Each photo's own license, credited next to the photo |
| Country outlines | Natural Earth, https://www.naturalearthdata.com/ | n/a (npm) | Public domain |

An independent project, not affiliated with or endorsed by the Nobel Foundation or Nobel Prize Outreach.
