# Aozora Station UI

**An independent coastal railway manga component anthology by Brajesh Kumar.** Eight actual browser-native controls evoke a nostalgic travelling station: select a seat, filter fictional departures, connect through tickets, seek a route, fit luggage, move a simulated clock, punch a token fare and create a local postcard. Original expressive characters and tactile railway objects communicate actual local state, not decorative-only panels.

[Interactive gallery](https://brajesh31-dev.github.io/aozora-station-ui/) · [Design](DESIGN.md) · [Developer documentation](docs/README.md)

![Original seaside station cover](art/seaside-station-cover.webp)

## Contents

- [Current source](#current-source)
- [Eight chapters](#eight-chapters)
- [Visual design](#visual-design)
- [Get started](#get-started)
- [Local source packages](#local-source-packages)
- [Integration and accessibility](#integration-and-accessibility)
- [Testing and security](#testing-and-security)
- [Privacy and maintenance](#privacy-and-maintenance)
- [Rights and release boundary](#rights-and-release-boundary)

## Current source

| Source inventory at audited baseline b5a8360 | Count |
|---|---:|
| Existing independent controls | 8 |
| Umbrella source manifest | 1 |
| Local original WebP (including cover) | 9 |
| Tracked source baseline paths | 77 |
| New controls added in maintenance | 0 |
| Public npm availability asserted | 0 |

Existing names, source, imagery and gallery design are retained. Source inventory is not a new hosted Pages or release claim. Existing source-review archives include illustration assets; the proposed original-code-only artifacts cover eight reviewed candidates (JS, CSS, event-type contracts), excluding gallery artwork/media and full illustrated demos. No npm actual submission.

## Eight chapters

| Chapter | Actual behavior | Standalone | Usage |
|---|---|---|---|
| Window Seat | Select or release seats in 24-seat fictional carriage, party limit1–4 | [Demo](seat-planner/index.html) | [Guide](seat-planner/README.md) |
| Platform Paper | Filter ten fictional same-day departures by destination/type/earliest time | [Demo](timetable-board/index.html) | [Guide](timetable-board/README.md) |
| Junction Ticket | Choose first train, minimum0–120 minutes, actual onward eligibility and total wait/duration | [Demo](transfer-planner/index.html) | [Guide](transfer-planner/README.md) |
| Coastline Reel | Seek six fictional stops over 60 minutes, linear interpolation of sample distance | [Demo](route-scrubber/index.html) | [Guide](route-scrubber/README.md) |
| Luggage Ledger | First-fit contiguous placement of six fictional cases in 6+5 racks | [Demo](luggage-rack/index.html) | [Guide](luggage-rack/README.md) |
| Signal Bell | Simulated clock07:00–08:15, status boundaries, pause/seek/reset | [Demo](departure-clock/index.html) | [Guide](departure-clock/README.md) |
| Ticket Punch | Fictional zone-token arithmetic and itemized fare, passenger/direction counts | [Demo](fare-ticket/index.html) | [Guide](fare-ticket/README.md) |
| Last Postcard | Edit title/note and tint, render current 1200×800 canvas and local PNG download | [Demo](journey-postcard/index.html) | [Guide](journey-postcard/README.md) |

## Visual design

![Original coastal conductor scene](seat-planner/assets/coastal-conductor.webp)

Bright azure and navy station enamel, cream ticket paper, coral punches and brass accents ground a fictional seaside rail journey. The paper ticket mirrors actual selected seats; departure strips are real filter results. Connecting stubs embody actual eligibility and wait time, the moving train marker tracks recorded sample interpolation, and the brass rack reflects actual contiguous free slots. Clock hands and departure statuses follow one simulated clock. Fare punches correspond to crossed fictional zones. The final postcard canvas reflects actual current text and chosen print tint.

![Original railway window traveler](route-scrubber/assets/window-traveler.webp)

Color and character expression are supporting cues, not the sole indicator; native controls and text status carry actual values and constraints. Reversal/reset must alter actual state. The postcard itself is locally rendered rather than a screenshot. No live timetable, reservation, price, payment, railway control or GPS. See [DESIGN](DESIGN.md), [motion](docs/motion.md) and [privacy](docs/privacy.md).

## Get started

Serve the authorized checkout locally. No external frontend runtime packages are required.

```sh
git clone https://github.com/brajesh31-dev/aozora-station-ui.git
cd aozora-station-ui
python -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000/ for the gallery or http://127.0.0.1:8000/seat-planner/index.html for an independent chapter. Gallery has eight illustrated cards and one actual selected iframe; direct standalone routes remain available. Use local HTTP rather than file:// for Postcard's same-origin canvas export. Stop the server after reviewing.

```text
aozora-station-ui/
  index.html, gallery.css, gallery.js
  art/                      original seaside station cover
  seat-planner/
    index.html, seat-planner.js, seat-planner.css
    assets/                 original chapter artwork
    README.md, LICENSE, package.json
  <seven companion folders>
  tools/                    9 browser tests and archive checker
  docs/                     developer/maintenance guide
```

## Local source packages

Existing source package manifests include artwork and standalone HTML. Local pack commands are for inspection in an authorized checkout, not original-code-only distribution or public npm availability.

| Chapter | Local source pack |
|---|---|
| Window Seat | `npm pack ./seat-planner --offline --ignore-scripts` |
| Platform Paper | `npm pack ./timetable-board --offline --ignore-scripts` |
| Junction Ticket | `npm pack ./transfer-planner --offline --ignore-scripts` |
| Coastline Reel | `npm pack ./route-scrubber --offline --ignore-scripts` |
| Luggage Ledger | `npm pack ./luggage-rack --offline --ignore-scripts` |
| Signal Bell | `npm pack ./departure-clock --offline --ignore-scripts` |
| Ticket Punch | `npm pack ./fare-ticket --offline --ignore-scripts` |
| Last Postcard | `npm pack ./journey-postcard --offline --ignore-scripts` |
| Umbrella source | `npm pack . --offline --ignore-scripts` |

Inspect archive entries; install into an authorized disposable consumer using `npm install --offline --ignore-scripts /absolute/path/to/archive.tgz`. Planned names do not imply registry availability. Code-only artifacts exclude the gallery art/HTML and only include reviewed original code/style/event types plus applicable notices and guidance. The Postcard source uses an image supplied by its DOM; without a consumer-authorized same-origin image and required markup, code-only distribution will not recreate the existing illustrated postcard. See [release planning](docs/release-planning.md).

## Integration and accessibility

Each chapter enhances its own expected standalone DOM using existing IDs and native controls, not a universal custom element. Embed an isolated local document for review or supply exact documented markup in a consuming application. Actual detail events expose seat selections, matching service records, eligible onward train, route/time, occupied rack, simulated clock statuses, token totals and postcard readiness. These are fictional local state values, not authorization or actual railway data. [Integration](docs/integration.md) lists exact event names/detail.

Preserve native button/select/range/form semantics, actual state and bounds, visible focus, keyboard and pointer/touch, disabled/empty/invalid reset, normal/reduced-motion feedback. The canvas has a descriptive accessible label; postcard editable text and explicit ready state remain available independent of image. See [accessibility](docs/accessibility.md).

## Testing and security

Existing [verify-all](tools/verify-all.cjs) requires exactly nine browser suites (eight chapters + gallery) and executes each. [Archive checker](tools/verify-pack.sh) installs the eight source packages and umbrella offline (including artwork) and checks their expected contents. [Pages workflow](.github/workflows/gallery.yml) uses pinned Playwright 1.56.0, browser and archive gates before stage and deployment on main. Separate [CodeQL workflow](.github/workflows/codeql.yml) analyzes JavaScript/TypeScript and Actions with full tracked source extraction. The existing dedicated CodeQL workflow was verified successful at the prior recorded checkpoint; verify actual new commit/run separately before claiming current results. No audio generation or playback in this enhancement.

[Testing guide](docs/testing.md) documents source-specific assertions, commands and evidence limitations; [SECURITY](SECURITY.md) covers private reporting, not a claim of comprehensive security certification.

## Privacy and maintenance

All train, seat, luggage, fare and timetable values are fictional. There is no actual reservation, transport schedule, booking, ticketing, payment, tracking or dispatch. Do not enter private passenger details, real travel location or sensitive postcard text. PNG export is explicit local browser operation, not upload; review the actual downloaded file. [Privacy](docs/privacy.md) and [governance](docs/governance.md) explain boundaries.

- [CONTRIBUTING](CONTRIBUTING.md), [SUPPORT](SUPPORT.md), [CODE_OF_CONDUCT](CODE_OF_CONDUCT.md) — purposeful changes, reproducible reports and respectful review.
- [CHANGELOG](CHANGELOG.md) — actual maintenance scope and historical evidence.
- [Developer docs](docs/README.md) — architecture, API, accessibility, motion, testing and release plan.

## Rights and release boundary

The original code has the existing [MIT license](LICENSE). Original generated artwork is an independent fictional composition, not actual rail trademarks or anime franchise art. No blanket change to art or third-party rights. All eight are reviewed candidates for separate original-code-only artifacts; no artwork/media or full gallery content in those archives, no actual npm submission. No new components, artwork, sound or repositories in this maintenance.

## Installable code-only previews

See the [distribution guide](docs/DISTRIBUTION.md) for all eight standalone package commands, the umbrella subpaths, integrity checks and explicit npm staging deferral. The original illustrated gallery remains separate.

### Verified v0.1.0 code-only distribution

The eight original runtime/style/type packages and one umbrella are now public via GitHub Packages. [Nine named prereleases](https://github.com/brajesh31-dev/aozora-station-ui/releases) include exact archive evidence and checksums, all 27 release assets verified. [Release workflow](https://github.com/brajesh31-dev/aozora-station-ui/actions/runs/51971245109) · [Complete archive inventory](docs/STAGING-INVENTORY.md) · [Distribution guide](docs/DISTRIBUTION.md). Both public npm scopes remain stage-ready only (18 archives, zero submissions). The gallery and original illustrations stay unchanged; direct jsDelivr bytes remain unverified.
