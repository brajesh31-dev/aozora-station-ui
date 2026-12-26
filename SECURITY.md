# Security policy

Aozora Station is a static fictional railway UI anthology, not a real reservation/payment service, rail operation, live transport timetable, luggage policy, ticketing or actual travel record. All state local. Nonetheless browser input, script, canvas, downloads and workflows require careful security review.

## Private reporting

Use GitHub private vulnerability reporting when available; otherwise contact the maintainer privately. If needed ask for a reporting channel without exploit details. Include exact source commit, affected chapter/route, browser/OS, minimal synthetic reproduction, actual/expected behavior and potential impact. No secrets, credentials, real passenger/ticket details, private travel locations, postcard text or exploitable information in public issue. No promised response deadline, bounty or blanket security certification.

## Safe integration

- Use isolated local checkout/server bound to localhost; fictional data only. Do not test external systems or real transportation operations.
- Treat text, choice, time and numeric inputs as untrusted. Preserve bounds, literal rendering, failure and explicit reset behavior. Actual production validation, consent and authorization are separate.
- Postcard export uses same-origin DOM-provided image to generate PNG. Preserve browser origin restrictions and explicit download; do not bypass tainted canvas or fetch unverified protected artwork. Consumer of code-only artifact must supply their own authorized image.
- Review package/artifact contents and original license. Existing local-source packs contain WebP artwork; separate code-only distribution excludes gallery/HTML/art/media. No npm submission.
- Keep workflow credentials out of code/logs, least-privilege permissions and pinned actions. Existing dedicated [CodeQL workflow](.github/workflows/codeql.yml) analyzes JS/TS and Actions in complete checkout. Past successful result requires actual new-run verification after changes; not exhaustive security proof.
- No audio generation/playback, new media or protected source in this maintenance.

See [privacy](docs/privacy.md), [testing](docs/testing.md), [governance](docs/governance.md).
