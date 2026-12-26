# Route Scrubber / Railway Window

[Standalone component](index.html) · [Runtime](route-scrubber.js) · [Stylesheet](route-scrubber.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a framework-independent DOM demonstration. Serve its directory from a static server and load the linked HTML, CSS and JavaScript together. The script is a classic self-running function with fixed host selector `#reel`. It is not a custom-element class or exported JavaScript module; there is no documented public mount, destroy, setter, or model-constructor function. The shipped host structure is required before the script executes, or the runtime may fail. Keep original relative asset paths for this gallery.

```html
<link rel="stylesheet" href="route-scrubber.css">
<!-- Copy the full host markup with id="reel" from index.html. -->
<script>
document.addEventListener('aozora-route-change', event => {
  if (event.target.id !== 'reel') return;
  // Use the snapshot to update application-owned state.
  const snapshot = event.detail;
});
</script>
<script src="route-scrubber.js" defer></script>
```

This outline intentionally links the complete existing markup rather than fabricating a partial control. The root is located once and dynamic children/listeners are created once. Register observers before initialization for a first state when one is emitted. Do not mount twice on the same root or load into an SSR process without a DOM. Each demonstration assumes a single page with its own styles and fixed IDs. Host separate component pages in iframes when independent lifecycle or style isolation is needed; this runtime does not offer safe arbitrary multiple instances in one document.

## Event contract

The component emits a bubbling CustomEvent named **`aozora-route-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| elapsedMinutes | Number 0–60 from native minute range. |
| distanceKm | Number model linear interpolated distance, not rounded display. |
| currentStop | String last arrived stop name. |
| nextStop | String name or null at terminal. |
| atStop | Boolean exact equality to a scheduled stop time. |

## Control behavior

### Journey model and interpolation

Six fictional route stops are Aozora(0 min,0km), Pine Bay(8,4), Harbor(19,11), Cove Bridge(31,17), Hillside(45,27), Seabreeze(60,40). Timeline is fixed 60 elapsed minutes. For a position between stations, the preceding stop is currentStop and following nextStop with atStop false. For minute9, previous8 at4 km and next19 at11 km; ratio is (9−8)/(19−8), distance4 + 7×1/11 =4.636… km. Display rounds to one decimal,4.6 km. At exact station minute8, distance4 km and atStop true. At60 terminal distance40km, nextStop null, ETA says Arrived. Travel distances are fictional linear interpolation, not real GPS, map position, actual speed or arrival predictions. The progress percentage is elapsedMinutes/60, not distance/40; do not derive distance from train icon position.

### Host/seek behavior

Retain #markers and #stops empty generated containers, #time native range min0 max60 step1, #train, #progress, #elapsed, #position, #distance and #eta outputs, #status, #speech, #prev, #next and #reset. Script inserts six timeline marker spans positioned by time and actual stop buttons labelled Seek to Aozora etc. Native input sets a numeric position clamped0–60; provided range step gives integer minutes. Previous/Next seek strictly earlier/later stop times (boundary fallback0/60) rather than advancing one minute; range Arrow step changes by one minute. Clicking stop button goes exactly to recorded time. Reset seeks0. No autoplay animation interval exists; user controls own position.

Event dispatches every render, with currentStop last stop even when between stops. The text indicates Pine Bay→Harbor in between and At Pine Bay exactly. ETA is remaining time to next stop, not entire journey unless next is terminal. To adapt existing control, assign a legal range value and dispatch native input, or click generated station buttons. There is no public methods for arbitrary stop data, time duration or speed. No actual route service fetch occurs.

### Accessible visuals and troubleshooting

The train style left and progress width mirror time percentage. Markers passed when their time less than position, current only at exact stop. Station buttons aria-pressed true only at exact corresponding stop. Range aria-valuetext reports elapsed and At/toward status, native keyboard can use arrows/Home/End. Text readouts distance, ETA and status make the timeline usable without graphical elements. Speech distinguishes exact station, in-between countdown and terminal. Reduced-motion CSS can suppress train transition; set values still reflect real model arithmetic.

If no pressed station button while between stops, expected behavior. Previous from minute31 seeks Harbor at19, not current station; Next from minute19 seeks31. If ETA 10 min at elapsed9, it's next stop Harbor not Seabreeze. If icon midpoint is not distance midpoint, that's elapsed model; the route's distance increments differ in each segment. At last station Next disabled, Previous remains until beginning. Reset returns full initial state. For real itinerary planning, use actual schedule and GPS data separately; fictional station artwork and distances are not verified travel information.

## Verification

The existing [component-specific browser test](../tools/test-route.cjs) contains assertions for:

- Initial Aozora, Next Pine Bay at8 and4km; minute9 interpolates4.6km and10-minute ETA.
- Station seek Cove Bridge, Previous Harbor, End terminal40km/Arrived, Next disabled, reset to0.
- Illustration decode, viewport and page errors.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, real-world railway service verification, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/aozora-route-scrubber`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [window-traveler.webp](assets/window-traveler.webp).

This control is a candidate for future original-code-only JS/CSS/types packaging. The baseline manifest includes artwork and is therefore not an appropriate public code-only allowlist. The user defers public npm publication. Any approved future distribution must verify the exact allowlist, exclude artwork, and test the artifact and installation. The complete illustrated demo remains in source/Pages; any consumer of code-only runtime must provide its own authorized host artwork and matching original DOM structure. A reserved name is not evidence of a registry release.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
