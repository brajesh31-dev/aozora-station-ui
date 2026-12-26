# Verification and evidence

Source baseline b5a8360 contains eight independent chapters and nine WebP. Existing test assertions are not fresh passing results. Current source and gallery remain unchanged by documentation maintenance.

```sh
node --check gallery.js
PLAYWRIGHT_MODULE=playwright node tools/verify-all.cjs
bash tools/verify-pack.sh
```

The aggregate runner checks exactly nine test scripts (eight chapter tests and gallery) and exits after a failing subprocess. Existing workflow installs pinned Playwright 1.56.0 and Chromium in temporary path; PLAYWRIGHT_MODULE selects installed browser runtime. Do not claim pass if runtime missing. Existing source archive checker packs root+eight component manifests, installs offline in disposable directories with lifecycle scripts disabled, and validates manifest and component HTML/JS/CSS/README/LICENSE/WebP or umbrella HTML. Existing source archives contain artwork; separate code-only release requires independent artifact checks.

## Existing browser regression evidence targets

| Actual test | Assertions from source |
|---|---|
| [test-seats.cjs](../tools/test-seats.cjs) | 24 seats, four disabled, 1B/1C selection, party limit refusal, clear |
| [test-timetable.cjs](../tools/test-timetable.cjs) | 10→4→2→1→0 matches, 18:30 match, reset earliest07:10 |
| [test-transfer.cjs](../tools/test-transfer.cjs) | eligible options, wait22/total82, invalidated onward, empty and wait27/total90, reset |
| [test-route.cjs](../tools/test-route.cjs) | 8min/4km, intermediate 4.6km, exact stop seek, 40km end, reset |
| [test-luggage.cjs](../tools/test-luggage.cjs) | initial5/11 occupied, fragmented reject, failed move preservation, 10/11 and reset |
| [test-clock.cjs](../tools/test-clock.cjs) | upcoming/boarding/departing/departed, pause stability, 08:15 end and reset |
| [test-fare.cjs](../tools/test-fare.cjs) | 24→36→264 tokens, passenger/direction multiple, same-zone and reset |
| [test-postcard.cjs](../tools/test-postcard.cjs) | PNG header, exact 1200×800 and bytes equal canvas, overflow disables download, reset |
| [test-gallery.cjs](../tools/test-gallery.cjs) | Eight cards, search, selected chapter frame and standalone route at actual viewports |

These tests exercise actual browser state at 930,390,320 widths, with reduced motion at narrow viewport where specified. Verify images decode, no page errors, no horizontal overflow, actual native input and reset. Manual screen reader/visual checks remain separate. The Postcard test uses HTTP same-origin art, verifies actual PNG header/dimensions and byte equality to current canvas. Code-only artifact excludes art and standalone HTML, so its separate consumer evidence must use authorized image/markup and not imply original whole-gallery parity.

## Security and hosted verification

The existing [CodeQL workflow](../.github/workflows/codeql.yml) analyzes javascript-typescript and actions; full extraction and tracked JS/TS inventory checks retain source coverage. Prior dedicated successful run is historical evidence; check exact new run and actual alerts before declaring current security gate. This is not exhaustive vulnerability or runtime security certification.

[Pages workflow](../.github/workflows/gallery.yml) verifies browser and offline source archives, stages existing root manifest files and publishes only main after success. Verify actual run SHA/conclusion and public route appearance/behavior before declaring current live. No public npm publication from these commands, no audio generation/playback. See [governance](governance.md), [release planning](release-planning.md), [security](../SECURITY.md).

## Exact-source hosted evidence

For commit `9e1aeb1c6227ef0937e6c3352938b77e5949da6b`, [source browser, archive and Pages checks](https://github.com/brajesh31-dev/aozora-station-ui/actions/runs/51970778724), [documentation and strict TypeScript](https://github.com/brajesh31-dev/aozora-station-ui/actions/runs/51970778658), [offline staging artifacts and installed package browser tests](https://github.com/brajesh31-dev/aozora-station-ui/actions/runs/51970778681), and [CodeQL JavaScript/TypeScript and workflow analysis](https://github.com/brajesh31-dev/aozora-station-ui/actions/runs/51970778727) completed successfully. Eight exact initial and 31 action event detail checks run in source and both installed package layouts; the optional initial postcard image event is explicitly validated. All 27 offline installations and 144 original runtime/style/type byte matches also passed locally. Nine live sitemap routes and canonical metadata verified. No audio generated or played. At verification, no open code scanning, Dependabot or secret scanning alerts were displayed. This is a dated check, not a guarantee of absence of vulnerabilities.
