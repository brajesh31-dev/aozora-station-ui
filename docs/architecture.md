# Architecture

Audited source b5a8360 contains eight existing chapter directories, 77 tracked paths, nine WebP and one root umbrella manifest. The plain browser-native documents use no framework/backend. Source package manifests include local artwork; separate code-only artifacts omit it.

| Source path | Responsibility |
|---|---|
| [index.html](../index.html) | Illustrated railway directory, selected frame and chapter search |
| [gallery.js](../gallery.js) | Eight record descriptors, cards, filter, selection and resize/focus |
| [gallery.css](../gallery.css) | Station enamel/paper layout |
| [package.json](../package.json) | Exact umbrella source membership |
| [tools/verify-all.cjs](../tools/verify-all.cjs) | Nine standalone/browser suite execution |
| [tools/verify-pack.sh](../tools/verify-pack.sh) | Actual source archive install verification |
| [gallery workflow](../.github/workflows/gallery.yml) | Browser+pack gates, stage and Pages |
| [CodeQL](../.github/workflows/codeql.yml) | Separate JS/TS and Actions analysis |

Gallery has explicit arrays containing slug, title, category, description and image filename. It creates cards and text using DOM APIs. One selected same-origin iframe loads actual chapter index; selection updates title, description, pressed state, direct link, scroll and focus. Reduced motion uses instant scroll. Search trims/lowercases input and matches across first four metadata fields, hides unmatched cards and displays count. It does not mutate chapter state. ResizeObserver disconnects when iframe loads and observes new main/body; image loads and window resize trigger height fit. Direct chapter links serve the same local source.

```mermaid
flowchart LR
 U[Native input] --> M[Local chapter model]
 M --> T[Text status and input values]
 M --> V[Station visual and character feedback]
 M --> E[Bubbling aozora event]
 E --> C[Consumer observation]
```

Standalone scripts use specific document IDs and DOM, not a universal custom-element class. Separate frames avoid ID/global collision, but are not a security isolation guarantee. All model data fictional. Journey Postcard uses DOM-provided local image, canvas and explicit PNG download. Artwork remains in gallery source; no code-only release should invent or embed copyrighted image bytes. Event details provide observations, not authority to reserve, pay or control railway systems.

The existing Pages workflow verifies nine tests and nine source-review archive installs, stages root manifest files and deploys from main after success. Dedicated code scanning separately uses full tracked source checkout and pinned actions. Code-only release (JS/CSS/event types, no gallery artwork/media) must be verified independently. See [integration](integration.md), [testing](testing.md), [release planning](release-planning.md).
