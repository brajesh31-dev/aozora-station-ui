# Transfer Planner / Junction Tickets

[Standalone component](index.html) · [Runtime](transfer-planner.js) · [Stylesheet](transfer-planner.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a framework-independent DOM demonstration. Serve its directory from a static server and load the linked HTML, CSS and JavaScript together. The script is a classic self-running function with fixed host selector `#junction`. It is not a custom-element class or exported JavaScript module; there is no documented public mount, destroy, setter, or model-constructor function. The shipped host structure is required before the script executes, or the runtime may fail. Keep original relative asset paths for this gallery.

```html
<link rel="stylesheet" href="transfer-planner.css">
<!-- Copy the full host markup with id="junction" from index.html. -->
<script>
document.addEventListener('aozora-transfer-change', event => {
  if (event.target.id !== 'junction') return;
  // Use the snapshot to update application-owned state.
  const snapshot = event.detail;
});
</script>
<script src="transfer-planner.js" defer></script>
```

This outline intentionally links the complete existing markup rather than fabricating a partial control. The root is located once and dynamic children/listeners are created once. Register observers before initialization for a first state when one is emitted. Do not mount twice on the same root or load into an SSR process without a DOM. Each demonstration assumes a single page with its own styles and fixed IDs. Host separate component pages in iframes when independent lifecycle or style isolation is needed; this runtime does not offer safe arbitrary multiple instances in one document.

## Event contract

The component emits a bubbling CustomEvent named **`aozora-transfer-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| first | Object {departure:string,arrival:string} for chosen first leg. |
| minimumTransfer | Number whole minutes 0–120, or null for invalid field. |
| eligible | Array of {i:number,dep:string,arr:string,gap:number} onward candidates. i is zero-based fixed option index. |
| selected | Copy of eligible option object, or null. |
| totalMinutes | Number end arrival minus first departure, or null without selection. |

## Control behavior

### Connection interval model

First-leg examples Aozora→Harbor leave07:10,08:05,09:20,10:50 and arrive07:38,08:30,09:48,11:18 respectively. Seven onward fixed trains with departures07:44,08:00,08:45,09:00,10:05,11:00,11:45 have fixed arrivals from source. Minimum transfer native number from0 to120 inclusive whole minutes. Gap is onward departure minutes minus first-leg arrival minutes; only gap >= minimum is eligible, so an onward departure before arrival cannot match even at zero minimum. Initial first07:10→07:38 and minimum15 excludes 07:44 (gap6) but includes08:00 (gap22) plus five later options. Selecting08:00→08:32 yields wait22 and total82 minutes from07:10 to08:32. This is simple arithmetic on same-day fictional times, not actual timetable, platform walking safety advice, fare or real connection guarantee.

### State, selection and host wiring

Preserve #first native select four index values 0–3, #minimum native number min0 max120 step1 default15, #options dynamic container, #first-text, #second-text, #second-ticket, #state, #wait and #total outputs, #status, #speech, #reset. On first change or minimum input, render computes new eligible list. If prior selected option index still eligible, selection stays; otherwise null. Clicking an eligible option toggles that one choice, not multiple connections. A selected index can remain across first-leg change if its new gap still valid and all calculations are updated. Invalid or blank minimum yields valid false, minimumTransfer null, zero eligible, selection cleared, wait/total dash and explanatory error; no stale plan remains. Reset restores first index0,15 minutes and clears selection.

The runtime reconstructs button list each render and restores focus to the corresponding newly built option after clicking. Buttons use label Choose 08:00 connection, visible dep→arr and transfer minutes. Adapter can change native select and dispatch change, or assign valid numeric minimum and send input, then use actual generated button. Event reflects copies of eligible and chosen state; it isn't an exported route solver. No public API supplies new leg datasets or travel dates.

### Visual and inclusive state

First ticket always shows chosen first leg, second blank/filled using data-filled and Plan incomplete/selected state. Actual wait and total numeric outputs accompany visual stamp. Native controls, semantic select/number fields and native button activation support keyboard or touch. aria-pressed marks selected connection, supporting nonvisual state. Status distinguishes invalid minimum, no eligible and matching count; narrative speech mentions selected gap or eligibility. Keep textual labels instead of relying on ticket color. Reduced-motion styling preserves the real plan selection.

### Troubleshooting

If a connection disappears after raising minimum, it may fail updated gap, not just visual filter. To permit07:44 on default first leg set minimum <=6. If total appears larger than sum of ride durations, it includes wait time by definition. If a selected onward option is removed by changing first leg/minimum, reducing minimum does not restore it automatically: choose again. Invalid minimum clears eligibility instead of retaining last valid; reset supported. No calculation considers crossings, missed service, mobility accommodations, actual train boarding restrictions or date rollovers. Use actual independently verified transport schedules for real travel; this is a fictional interface and model example.

## Verification

The existing [component-specific browser test](../tools/test-transfer.cjs) contains assertions for:

- Six initial options,7:44 excluded under15-minute rule; select08:00 for22-minute wait/82-minute total.
- Change interval to invalidate selection, no-match and later first-leg connection, invalid entry and reset.
- Illustration decode, viewport and error assertions.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, real-world railway service verification, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/aozora-transfer-planner`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [junction-traveler.webp](assets/junction-traveler.webp).

This control is a candidate for future original-code-only JS/CSS/types packaging. The baseline manifest includes artwork and is therefore not an appropriate public code-only allowlist. The user defers public npm publication. Any approved future distribution must verify the exact allowlist, exclude artwork, and test the artifact and installation. The complete illustrated demo remains in source/Pages; any consumer of code-only runtime must provide its own authorized host artwork and matching original DOM structure. A reserved name is not evidence of a registry release.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
