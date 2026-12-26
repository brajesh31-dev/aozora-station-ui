# Seat Planner / Carriage Places

[Standalone component](index.html) · [Runtime](seat-planner.js) · [Stylesheet](seat-planner.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a framework-independent DOM demonstration. Serve its directory from a static server and load the linked HTML, CSS and JavaScript together. The script is a classic self-running function with fixed host selector `#seats`. It is not a custom-element class or exported JavaScript module; there is no documented public mount, destroy, setter, or model-constructor function. The shipped host structure is required before the script executes, or the runtime may fail. Keep original relative asset paths for this gallery.

```html
<link rel="stylesheet" href="seat-planner.css">
<!-- Copy the full host markup with id="seats" from index.html. -->
<script>
document.addEventListener('aozora-seats-change', event => {
  if (event.target.id !== 'seats') return;
  // Use the snapshot to update application-owned state.
  const snapshot = event.detail;
});
</script>
<script src="seat-planner.js" defer></script>
```

This outline intentionally links the complete existing markup rather than fabricating a partial control. The root is located once and dynamic children/listeners are created once. Register observers before initialization for a first state when one is emitted. Do not mount twice on the same root or load into an SSR process without a DOM. Each demonstration assumes a single page with its own styles and fixed IDs. Host separate component pages in iframes when independent lifecycle or style isolation is needed; this runtime does not offer safe arbitrary multiple instances in one document.

## Event contract

The component emits a bubbling CustomEvent named **`aozora-seats-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| partySize | Integer, chosen party size 1–4. |
| selected | Sorted array of selected seat identifiers, e.g. 1B, 1C. |
| unavailable | Array of fixed disabled IDs 1A, 2D, 4B, 5C. |

## Control behavior

### Carriage model and selection

Six rows containing four positions A–D create 24 seats. Four fictional seats are unavailable: 1A, 2D, 4B and 5C. Initially party size2 and no selected seats. The passenger can select up to party size, not necessarily all adjacent or a booking-confirmable cluster. A selected seat toggles off even at maximum. Choosing an additional available seat at capacity updates status with party-size reached and returns without render or changed event. A group of three selected seats cannot reduce party to two: the select reverts to its previous accepted limit and emits an observation of unchanged selection with explanatory status. First remove sufficient seats, then reduce party size. Increasing limit never auto-selects seats. Clear empties selection but preserves party size. There is no seat reservation, fare calculation, payment, travel-provider integration, seat map import, persistence or validation against real inventory.

### Actual markup and application integration

Retain empty `#seat-list`, native `#party` select with values 1–4 and default2, `#chosen` output, `#selection-count`, `#status`, `#speech` and `#clear`. The runtime inserts 6 row divs, 24 native button seats, and central aisle marker with row number for each row. Buttons have actual text of seat ID, aria-label Seat 1B etc., or Seat 1A unavailable and disabled. Do not prepopulate dynamic children or attempt mounting another copy with same IDs. After initialization an application adapter can use the real Seat 1B button with normal activation and observe the event. A known party value can be assigned to the select and its native change event dispatched; model validation still applies. There is no exposed chooseSeat or setCapacity API. The selected array is sorted via numeric-aware English locale comparison, not chronological click order. Code that needs selection order should explicitly implement new logic, not treat returned ordering as original history. The unavailable array is fixed baseline data, not current external railway information.

### Visual choreography and accessible behavior

Each rendered button has aria-pressed to reflect selected membership, separate from native disabled state of unavailable seats. The selected identifiers are presented in an output; empty says None selected. Count is selected/party; speech distinguishes no selection, partial places and all places planned. The status reports limits and rejection reasons. Native keyboard navigation uses Tab and Space/Enter, not a roving-focus ARIA grid; numeric select normal keyboard behavior. Disabled seats are not focusable but have labels and visible unavailable styling. Aisle markers are aria-hidden. Keep text and count so selected state is not only color. Reduced-motion presentation retains the native controls and selection.

### Troubleshooting and boundaries

If clicking a seat appears ignored while max count reached, deselect another or increase party; the actual warning explains this. A disabled seat cannot be selected using the supported control surface. Lowering party size may visually revert because chosen set would violate it. Clear keeps current limit. If host code modifies aria-pressed or chosen text directly, the internal Set is unchanged and next render will restore actual values. A consumer needing real accessibility accommodations, family seating constraints or group booking must integrate verified provider data and rules separately. This demonstration is a local planning model only and the displayed conductor artwork does not imply real railway service.

## Verification

The existing [component-specific browser test](../tools/test-seats.cjs) contains assertions for:

- Initial 24 seat buttons/four disabled; select 1B and 1C; reject exceeding party size.
- Increase group, prevent lowering below existing selection, toggle seats and clear.
- Illustration decode, viewport behavior and page-error checks.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, real-world railway service verification, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/aozora-seat-planner`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [coastal-conductor.webp](assets/coastal-conductor.webp).

This control is a candidate for future original-code-only JS/CSS/types packaging. The baseline manifest includes artwork and is therefore not an appropriate public code-only allowlist. The user defers public npm publication. Any approved future distribution must verify the exact allowlist, exclude artwork, and test the artifact and installation. The complete illustrated demo remains in source/Pages; any consumer of code-only runtime must provide its own authorized host artwork and matching original DOM structure. A reserved name is not evidence of a registry release.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
