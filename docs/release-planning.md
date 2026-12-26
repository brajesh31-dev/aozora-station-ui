# Source review and original-code-only release planning

Maintain eight independent source chapters with their original illustrations, runtime and notices. Current gallery and existing npm pack source-review archives contain artwork. The separate proposed public distribution covers eight reviewed original-code candidates, with JS, CSS, event-type declarations and applicable original-code notices/guidance, excluding artwork/media, gallery and standalone HTML. No public npm staging or submission claimed.

## Candidate boundaries

Seat Planner, Timetable Board, Transfer Planner, Route Scrubber, Luggage Rack, Departure Clock, Fare Ticket and Journey Postcard are the eight code-only candidates. Actual source scripts use specific DOM IDs, not generic import-only custom elements. Code-only consumers must supply expected native markup and local resources. Postcard's code references DOM image element #art, not an exported image payload; supply an authorized same-origin image in consumer markup. Without that, the code-only artifact cannot produce the original illustrated postcard. Preserve entire existing gallery source and original image references, never remove assets to force code-only packaging.

## Evidence gates

1. Pin exact source SHA and review original JS/CSS/types eligibility and applicable MIT notice.
2. Build separate code-only artifacts using explicit allowlisted paths; inspect every entry and byte digest, reject artwork/media/gallery/HTML or unexpected payload.
3. Verify local installation with lifecycle scripts disabled, exact code content and type check/consumer behavior where documented, using synthetic markup and authorized local image if needed. Report no visual-gallery parity.
4. Verify actual authorized release artifact, checksum, metadata and downloadable bytes before claiming publication. The existing source archive installer is not sufficient evidence for release packaging.
5. Registry submission deferred; planned names do not establish public npm availability. No source or workflow mutation is implied by this document.

See [testing](testing.md), [governance](governance.md), [license](../LICENSE).
