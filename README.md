# Aozora Station UI
Eight independently functional original railway-travel manga components in a nostalgic coastal train setting.

[Live interactive gallery](https://brajesh31-dev.github.io/aozora-station-ui/)

| Chapter | Folder | Local function |
| --- | --- | --- |
| Window Seat | seat-planner | Seat selection, unavailable seats, party-size limit |
| Platform Paper | timetable-board | Fictional departure filters |
| Junction Ticket | transfer-planner | Transfer-time constraints and total duration |
| Coastline Reel | route-scrubber | Seekable six-stop illustrated route |
| Luggage Ledger | luggage-rack | First-fit contiguous storage allocation |
| Signal Bell | departure-clock | Simulated station clock and boarding statuses |
| Ticket Punch | fare-ticket | Fictional zone-token fare calculation |
| Last Postcard | journey-postcard | Actual locally rendered PNG export |

Each chapter includes independent HTML, CSS, JS, README, MIT license, its own original generated WebP and a local package manifest. The gallery includes its own ninth cover illustration. No live railway information, reservation, payment, tracking or actual fares. Everything runs locally; all model values are fictional.

Serve the root via a local static HTTP server (e.g. `python -m http.server 8000`); use HTTP for the postcard PNG export. Local packages: `npm pack .` or `npm pack ./seat-planner`. Names reserved, no npm publishing. Browser tests at desktop/mobile widths and offline package installation gate the GitHub Pages workflow. Use `node tools/verify-all.cjs` with the Playwright browser runtime available and `bash tools/verify-pack.sh`.
