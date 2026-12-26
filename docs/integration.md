# Standalone integration and event contracts

Choose one of the [eight existing chapters](../README.md#eight-chapters). Use its actual standalone HTML, CSS, JavaScript and documented markup. Scripts enhance their specific DOM IDs, not interchangeable custom element tags. For multiple instances, use distinct isolated documents to avoid repeated IDs or global lookup conflicts. A same-origin iframe is a practical demonstration boundary, not a secure sandbox for untrusted code.

```html
<iframe src="../seat-planner/index.html" title="Fictional local seat planner" loading="lazy"></iframe>
```

The URL above is relative to docs/; adjust to consumer document location. Observe bubbling events on the component's document root or ancestor. DOM events do not automatically bubble across frame document boundaries. Initialization/render/reset may also emit detail; don't treat every event as a new authorized user action.

## Exact existing event detail

| Source | Event | Detail fields |
|---|---|---|
| [Window Seat](../seat-planner/seat-planner.js) | aozora-seats-change | partySize, selected, unavailable |
| [Platform Paper](../timetable-board/timetable-board.js) | aozora-timetable-change | destination, serviceType, after, matches |
| [Junction Ticket](../transfer-planner/transfer-planner.js) | aozora-transfer-change | first, minimumTransfer, eligible, selected, totalMinutes |
| [Coastline Reel](../route-scrubber/route-scrubber.js) | aozora-route-change | elapsedMinutes, distanceKm, currentStop, nextStop, atStop |
| [Luggage Ledger](../luggage-rack/luggage-rack.js) | aozora-luggage-change | racks, assignments, occupied |
| [Signal Bell](../departure-clock/departure-clock.js) | aozora-clock-change | simulatedTime, elapsedMinutes, playing, statuses |
| [Ticket Punch](../fare-ticket/fare-ticket.js) | aozora-fare-change | startZone, endZone, zonesCrossed, base, zoneCharge, premium, passengers, directions, totalTokens |
| [Last Postcard](../journey-postcard/journey-postcard.js) | aozora-postcard-change | title, note, theme, width, height, ready |

Records and arrays are copied as implemented; retain independent copies if storing consumer history. Timetable after can be null, transfer selected/totalMinutes can be null, route nextStop can be null. Distances, times, slots and tokens are fictional model quantities. Postcard ready derives from actual image readiness and fitting; event note/theme are actual local text/tint state, not yet an exported file.

## Source usage vs code-only artifact

Run local static HTTP for Postcard so its DOM-provided image is same-origin for canvas export. The original image lives in the source gallery; code-only distribution excludes art/HTML, so consumers must supply own authorized markup and same-origin image. Do not copy reference images or embed gallery WebP payload. Preserve current source package review separately from code-only JS/CSS and event type artifacts; no public npm availability.

All controls are local fictional examples, not real timetable, booking, payments, luggage policy, GPS or dispatch. Preserve native labels, state/disabled/invalid controls, focus, keyboard, cancellation/reset and explicit local download. Don't wire simulation events directly to external requests. See [privacy](privacy.md), [accessibility](accessibility.md), [testing](testing.md).
