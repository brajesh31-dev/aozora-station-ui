# Original code-only distribution and verification

## The source gallery and the published artifact are different

Aozora Station is an independent collection of eight coastal railway manga controls, with nine original WebP illustrations in the source gallery. All eight current original MIT-licensed JavaScript/CSS runtimes qualify for the separately generated code-only package roster. Each archive contains unchanged runtime and stylesheet bytes, source-derived TypeScript event detail declarations, a scoped license, manifest, integration README and notice. No illustrated demo HTML, gallery artwork, recorded sound, external media or fonts are bundled. Existing source gallery and source manifests are preserved.

These are DOM enhancements for documented native HTML, not custom elements or framework widgets. The original source expects fixed element IDs, so load each once after its required markup exists. Preserve real native inputs, keyboard state and status updates. Last Postcard uses an image element in the consumer's markup and can export a local PNG; provide your own authorized same-origin image. The package does not include the illustration or promise a working export from a missing or cross-origin image.

## Exact preview package scope

| Destination | Scope | Archives |
|---|---|---:|
| GitHub Packages (original code only) | @brajesh31-dev | 9 |
| Personal npm stage-ready (not submitted) | @brajesh31 | 9 |
| Organization npm stage-ready (not submitted) | @brajesh31-dev | 9 |
| Umbrella and named component GitHub prereleases | This repository | 9 |

Version 0.1.0 was verified published to GitHub Packages only. Install only after confirming that exact scope, version and registry are available. GitHub Packages and public npm are distinct registries. The owner's public npm staging deferral applies to both npm scopes.

## Exact component entry points

| Component and guide | Umbrella subpath | Individual GitHub Packages command |
|---|---|---|
| [Window Seat](../seat-planner/README.md) | `./seat-planner` | `npm install @brajesh31-dev/aozora-seat-planner@0.1.0 --registry=https://npm.pkg.github.com` |
| [Platform Paper](../timetable-board/README.md) | `./timetable-board` | `npm install @brajesh31-dev/aozora-timetable-board@0.1.0 --registry=https://npm.pkg.github.com` |
| [Junction Ticket](../transfer-planner/README.md) | `./transfer-planner` | `npm install @brajesh31-dev/aozora-transfer-planner@0.1.0 --registry=https://npm.pkg.github.com` |
| [Coastline Reel](../route-scrubber/README.md) | `./route-scrubber` | `npm install @brajesh31-dev/aozora-route-scrubber@0.1.0 --registry=https://npm.pkg.github.com` |
| [Luggage Ledger](../luggage-rack/README.md) | `./luggage-rack` | `npm install @brajesh31-dev/aozora-luggage-rack@0.1.0 --registry=https://npm.pkg.github.com` |
| [Signal Bell](../departure-clock/README.md) | `./departure-clock` | `npm install @brajesh31-dev/aozora-departure-clock@0.1.0 --registry=https://npm.pkg.github.com` |
| [Ticket Punch](../fare-ticket/README.md) | `./fare-ticket` | `npm install @brajesh31-dev/aozora-fare-ticket@0.1.0 --registry=https://npm.pkg.github.com` |
| [Last Postcard](../journey-postcard/README.md) | `./journey-postcard` | `npm install @brajesh31-dev/aozora-journey-postcard@0.1.0 --registry=https://npm.pkg.github.com` |


For the umbrella, install `npm install @brajesh31-dev/aozora-station-ui@0.1.0 --registry=https://npm.pkg.github.com` once the version is verified public. For example, after preparing the exact DOM from the [Window Seat guide](../seat-planner/README.md):

```js
import "@brajesh31-dev/aozora-station-ui/seat-planner";
// With a bundler that supports CSS imports:
import "@brajesh31-dev/aozora-station-ui/seat-planner/style.css";
```

The archive's export map has corresponding root and stylesheet entries when using the standalone package. A bare npm specifier cannot resolve directly in a browser without a bundler or import map. TypeScript declaration files describe actual bubbling event detail payloads rather than inventing runtime functions. Consult the component guides for IDs, event names, initialization timing and known constraints.

## Reproducible preparation

Use Node 24.24.0 and npm 11.21.3. Choose a fresh output directory outside the checkout; substitute the exact verified source commit for EXACT_SHA.

```sh
node tools/prepare-code-only.mjs . /tmp/aozora-personal brajesh31 npm EXACT_SHA
node tools/prepare-code-only.mjs . /tmp/aozora-org brajesh31-dev npm EXACT_SHA
node tools/prepare-code-only.mjs . /tmp/aozora-github brajesh31-dev github EXACT_SHA
```

The builder requires the exact eight-component roster and hashes, verifies license and manifest agreement, rejects media or external asset references, packs only allowlisted files offline, inspects the tarball contents and checks hashes against original source. Each channel installs all nine archives in a clean offline consumer and validates exact runtime, CSS and declarations across the umbrella and standalone package layouts. The workflow retains archive artifacts and evidence separately from public registry publication.

The [source contract runner](../tools/verify-contracts.cjs) uses original local fixture HTML and images only to validate runtime behavior. It exercises eight settled initial event snapshots, 31 native interactions and exact detail/flag checks; postcard loading may emit an explicitly validated initial artwork event. In installed mode the actual script and stylesheet responses must match the installed package bytes, rather than silently testing source substitutes. The browser test never plays sound. The independent full-source gallery suite covers all eight original illustrations and controls separately, including the postcard export using the original fixture image.

## GitHub releases and Pages

Before the manual GitHub-only release workflow can run, successful gallery, documentation/type checks, staging archive and CodeQL workflows must all match the exact main SHA. The umbrella prerelease tag is v0.1.0 and the eight individually named versions have control-specific tags. Each release has a tarball, exact evidence file and checksum. Verify each package and release attachment against the exact-source archive evidence; reconcile partial publication before any retry.

GitHub Pages deploys the original gallery after CI; the deployment builder adds route-specific canonical and social metadata, sitemap, robots and a noindex 404 page without changing component source or the visual layout. The original source gallery remains the authoritative illustration and working demo reference.

## npm staging deferred

Archive preparation does not submit to either public npm scope. The owner requested an explicit pause because of staging reservation capacity. When resumed, use the official staged publication workflow only for the verified exact digest and available capacity. The account owner completes any required review or 2FA. Do not bypass these limits or confuse GitHub package publication with actual public npm availability.

## Privacy, maintenance and rights

The controls represent fictional railway scenarios and local state. No real reservation, fare transaction, traveler tracking or transportation service is performed. Last Postcard keeps user-supplied text and image processing local; export only the intended image and text. See [privacy](privacy.md), [security](../SECURITY.md), [accessibility](accessibility.md) and [governance](governance.md). A checksum proves equality against the referenced bytes, not authorship or legal rights. Original software and derived event types are MIT; separate artwork and other media are excluded from these packages.

## Verified release and archive evidence

The exact-source release commit is `9e1aeb1c6227ef0937e6c3352938b77e5949da6b`. All nine public GitHub packages and named prereleases (eight controls plus umbrella) were verified, with all 27 attached archive, evidence and checksum assets matching local SHA-256 hashes and sizes. The [publication run](https://github.com/brajesh31-dev/aozora-station-ui/actions/runs/51971245109) passed all ten jobs. The [durable archive inventory](STAGING-INVENTORY.md) preserves 27 exact archives across GitHub and the two deferred npm scopes. The 18 npm-scope archives remain unsubmitted. Source and installed-browser tests passed; nine live canonical routes and sitemap metadata were verified. Direct jsDelivr byte verification was blocked by network policy, so it is not claimed.
