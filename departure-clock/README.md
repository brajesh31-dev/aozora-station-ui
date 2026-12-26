# Departure Clock / Platform Dispatch

[Standalone component](index.html) · [Runtime](departure-clock.js) · [Stylesheet](departure-clock.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a framework-independent DOM demonstration. Serve its directory from a static server and load the linked HTML, CSS and JavaScript together. The script is a classic self-running function with fixed host selector `#dispatch`. It is not a custom-element class or exported JavaScript module; there is no documented public mount, destroy, setter, or model-constructor function. The shipped host structure is required before the script executes, or the runtime may fail. Keep original relative asset paths for this gallery.

```html
<link rel="stylesheet" href="departure-clock.css">
<!-- Copy the full host markup with id="dispatch" from index.html. -->
<script>
document.addEventListener('aozora-clock-change', event => {
  if (event.target.id !== 'dispatch') return;
  // Use the snapshot to update application-owned state.
  const snapshot = event.detail;
});
</script>
<script src="departure-clock.js" defer></script>
```

This outline intentionally links the complete existing markup rather than fabricating a partial control. The root is located once and dynamic children/listeners are created once. Register observers before initialization for a first state when one is emitted. Do not mount twice on the same root or load into an SSR process without a DOM. Each demonstration assumes a single page with its own styles and fixed IDs. Host separate component pages in iframes when independent lifecycle or style isolation is needed; this runtime does not offer safe arbitrary multiple instances in one document.

## Event contract

The component emits a bubbling CustomEvent named **`aozora-clock-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| simulatedTime | String HH:MM starting07:00, ending08:15. |
| elapsedMinutes | Integer 0–75 simulated minutes. |
| playing | Boolean interval currently active. |
| statuses | Array of six {departure:string,destination:string,platform:number,state:string}. |

## Control behavior

### Fictional time/status model

The simulated clock starts07:00 with six departures at elapsed minutes7 Harbor/platform1,18 Pine Bay/platform2,27 Seabreeze/platform3,40 Harbor/platform1,55 Hillside/platform2 and70 Seabreeze/platform3. State compares gap=departure elapsed minus current elapsed. Negative gap departed; gap0 departing; positive1–5 boarding; positive>5 upcoming. At07:02, first Harbor is boarding (five minutes remaining);07:07 departing;07:08 departed. Statuses are recomputed from clock, not stored irreversible actions; scrubbing backward restores appropriate upcoming state. Upcoming count used in overall report includes all gap>=0 (both departing and boarding). Next label first departure at or after current time; after the final sample service at 08:10, Shift end is displayed. No real railway schedule, timezone or wall clock service.

### Transport and host wiring

Preserve #time native range min0 max75 step1, #clock output, #ticks initially empty SVG group, #hour/#minute hands, #departures empty list, #next, #status, #speech, #play, #back, #forward, #reset. Script inserts12 SVG ticks and six fixed service rows time, destination, platform, badge. Set rounds numeric value and clamps0–75; range input stops playback first. Back/forward stop and adjust ±5 min; Reset stops and sets0. Play starts setInterval moving one simulated minute each real scheduled second, Pause clears interval and holds value. Reaching75 automatically stops interval and disables play until earlier time selected or reset. Browser interval throttling affects cadence; not a precise elapsed real clock, and no visibility handler auto-pauses. There is no external timer context or server readiness. Event dispatch occurs initial render, UI input, play/pause toggle and ticks; playing describes active interval, not that a real train is moving.

### State-driven visual access

Analog clock hour angle uses fraction of hour since07:00 and modulo12, minute angle uses current simulated minute modulo60. Clock text remains primary accessible value with range aria-valuetext saying simulated time. Each departure row role listitem and native time element labeled HH:MM includes named destination and platform. Badge text uppercase state and data-state match actual threshold. Speech prioritizes earliest ready (boarding/departing) then next departure, or all sample trains departed. Range and actual native buttons accept keyboard, Home/End and touch. Back disabled at0, forward at75. Play text reflects pause/action and reduced-motion styles retain status and clock time without decorative transition.

### Troubleshooting and model scope

If scrubbing pauses demo, expected: direct input takes control. Play disabled at08:15 is terminal; reset or move earlier. If service remains boarding for a handful of simulated minutes, rule1–5 applies regardless of actual platform procedures. At exact departure minute status departing not departed until next minute. Board may tick slowly if backgrounded, because simulated time counts scheduled intervals, not actual time elapsed. Reload returns07:00. If adapting real rail dashboards, use authoritative timestamps and departure statuses; this demo has fixed in-memory schedule and cannot decide actual boarding, platform safety or service availability.

## Verification

The existing [component-specific browser test](../tools/test-clock.cjs) contains assertions for:

- Initial07:00 and upcoming, scrub through boarding/departing/departed status.
- Play/pause freezes position; terminal08:15 all departed, play disabled; reset returns six upcoming.
- Image decode, viewport fit, page errors.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, real-world railway service verification, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/aozora-departure-clock`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [platform-dispatcher.webp](assets/platform-dispatcher.webp).

This control is a candidate for future original-code-only JS/CSS/types packaging. The baseline manifest includes artwork and is therefore not an appropriate public code-only allowlist. The user defers public npm publication. Any approved future distribution must verify the exact allowlist, exclude artwork, and test the artifact and installation. The complete illustrated demo remains in source/Pages; any consumer of code-only runtime must provide its own authorized host artwork and matching original DOM structure. A reserved name is not evidence of a registry release.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
