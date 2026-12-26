# Timetable Board / Departure Strips

[Standalone component](index.html) · [Runtime](timetable-board.js) · [Stylesheet](timetable-board.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a framework-independent DOM demonstration. Serve its directory from a static server and load the linked HTML, CSS and JavaScript together. The script is a classic self-running function with fixed host selector `#timetable`. It is not a custom-element class or exported JavaScript module; there is no documented public mount, destroy, setter, or model-constructor function. The shipped host structure is required before the script executes, or the runtime may fail. Keep original relative asset paths for this gallery.

```html
<link rel="stylesheet" href="timetable-board.css">
<!-- Copy the full host markup with id="timetable" from index.html. -->
<script>
document.addEventListener('aozora-timetable-change', event => {
  if (event.target.id !== 'timetable') return;
  // Use the snapshot to update application-owned state.
  const snapshot = event.detail;
});
</script>
<script src="timetable-board.js" defer></script>
```

This outline intentionally links the complete existing markup rather than fabricating a partial control. The root is located once and dynamic children/listeners are created once. Register observers before initialization for a first state when one is emitted. Do not mount twice on the same root or load into an SSR process without a DOM. Each demonstration assumes a single page with its own styles and fixed IDs. Host separate component pages in iframes when independent lifecycle or style isolation is needed; this runtime does not offer safe arbitrary multiple instances in one document.

## Event contract

The component emits a bubbling CustomEvent named **`aozora-timetable-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| destination | String All, Harbor, Hillside or Seabreeze. |
| serviceType | String All, Local or Express. |
| after | Input HH:MM string or null for blank. |
| matches | Sorted array of {departure:string,destination:string,type:string,platform:number}. |

## Control behavior

### Timetable filtering

Ten fixed fictional service rows run from 07:10 to 18:30; named destinations Harbor, Hillside, Seabreeze and Local/Express types. Platform numbers belong to these hardcoded rows. Example 07:10 Harbor Local platform1, 08:00 Seabreeze Express platform3 and 18:30 Harbor Express platform1. These are not live departures, actual railway timetables or real train numbers. Filtering converts HH:MM to minutes since midnight and requires departure minutes >= selected minimum, inclusively. All destination or service type skips corresponding filter. Blank after uses threshold zero and event after null. Results sorted increasing departure minutes. It does not consider date, time zones, overnight journeys, arrivals, delays, cancellations, connection transfers, or availability. Default after in shipped page is07:00, matching all ten. Clear/reset restores All/All/07:00, not an empty time.

### Actual DOM and input events

Preserve #destination options All/Harbor/Hillside/Seabreeze, #type All/Local/Express, #after native time field with initial07:00, #services empty list-like container, #status, #speech and #reset. The runtime replaces list contents on each render, building div.service with role listitem, native time element, destination name, uppercased service type and platform span with aria-label Platform X. Dataset type tracks service string. Do not insert extra fixed departure rows into the dynamic container. Filters are native select change and time input events. Programmatically assigning known values must dispatch the matching native event to apply filters. Event includes current control values and copied matching rows; it excludes filtered-out services and no method is supplied to replace the service dataset. Use the supported controls, rather than editing visible rows to fake results.

### Display and keyboard accessibility

Every row includes times and labels, not just graphical departure strip positions. Status says number of matching fictional departures plus first service or explicit no departures match. Speech echoes count and first time or suggests adjusting filter. Numeric platform is accompanied by accessible name; role listitem semantics remain associated with list container in the original host. Native time control and selects are keyboard/touch-capable; time-entry mechanics depend on browser locale. Preserve text options even if adapting artwork or ink colors. Reduced-motion styling does not affect actual filtering. The board is not a streaming system or automatic clock: it only recalculates on control changes and initial render.

### Troubleshooting and limitations

With Harbor selected, four matching services exist before time/type constraints; Express within Harbor returns fewer. A time equal to 18:30 still includes final Harbor Express row; time after 18:30 gives no results. If an apparently valid service vanishes, check all three filters together and remember time comparisons are inclusive. Blank after does not mean current time: threshold zero. If browser time input cannot represent invalid text, fix through native form input rather than assigning malformed strings. If filtered event and rendered rows disagree, ensure host references correct root; script runs only once and generated rows are replaced. Use actual provider data for travel decisions and independent time-zone-aware scheduling; don't claim the included illustrated board is live railway information.

## Verification

The existing [component-specific browser test](../tools/test-timetable.cjs) contains assertions for:

- Ten default services, destination and service filters, successive time cutoffs including 18:30 and empty result.
- Reset returns all ten and earliest07:10, artwork decode, viewport fit and no page errors.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, real-world railway service verification, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/aozora-timetable-board`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [platform-attendant.webp](assets/platform-attendant.webp).

This control is a candidate for future original-code-only JS/CSS/types packaging. The baseline manifest includes artwork and is therefore not an appropriate public code-only allowlist. The user defers public npm publication. Any approved future distribution must verify the exact allowlist, exclude artwork, and test the artifact and installation. The complete illustrated demo remains in source/Pages; any consumer of code-only runtime must provide its own authorized host artwork and matching original DOM structure. A reserved name is not evidence of a registry release.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
