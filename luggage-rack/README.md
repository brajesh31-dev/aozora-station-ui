# Luggage Rack / Carriage Allocation

[Standalone component](index.html) · [Runtime](luggage-rack.js) · [Stylesheet](luggage-rack.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a framework-independent DOM demonstration. Serve its directory from a static server and load the linked HTML, CSS and JavaScript together. The script is a classic self-running function with fixed host selector `#luggage`. It is not a custom-element class or exported JavaScript module; there is no documented public mount, destroy, setter, or model-constructor function. The shipped host structure is required before the script executes, or the runtime may fail. Keep original relative asset paths for this gallery.

```html
<link rel="stylesheet" href="luggage-rack.css">
<!-- Copy the full host markup with id="luggage" from index.html. -->
<script>
document.addEventListener('aozora-luggage-change', event => {
  if (event.target.id !== 'luggage') return;
  // Use the snapshot to update application-owned state.
  const snapshot = event.detail;
});
</script>
<script src="luggage-rack.js" defer></script>
```

This outline intentionally links the complete existing markup rather than fabricating a partial control. The root is located once and dynamic children/listeners are created once. Register observers before initialization for a first state when one is emitted. Do not mount twice on the same root or load into an SSR process without a DOM. Each demonstration assumes a single page with its own styles and fixed IDs. Host separate component pages in iframes when independent lifecycle or style isolation is needed; this runtime does not offer safe arbitrary multiple instances in one document.

## Event contract

The component emits a bubbling CustomEvent named **`aozora-luggage-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| racks | Object A: 6-element array, B: 5-element array; each slot holds case ID string or null. |
| assignments | Array of objects {id:string,rack:string,start:number}; start is zero-based rack slot. |
| occupied | Number total occupied slots across both racks, 0–11. |

## Control behavior

### Contiguous space allocation

Fixed fictional rack A capacity6 and B capacity5; six items L Large case(size3/tan), M Medium case(2/blue), S Small case(1/coral), T Travel trunk(3/coral), B Blue satchel(2/blue), P Paper parcel(1/tan). Total capacity11 while all items sum12, so some cannot fit simultaneously. Initial L occupies A slots zero to2 and M B slots zero to1: five occupied and six free. Each case has one assignment entry with rack and contiguous start. Allocation computes current destination rack occupancy (excluding attempted same id), searches first consecutive run of sufficient null slots, and assigns at lowest matching start. If no contiguous run, previous assignment retained and status names required slot size and rack. It does not pack by physical dimensions, weight limits or automatically compact gaps. Empty assignment releases old case and frees those exact slots. Request same rack leaves existing start unchanged. Moving between racks occurs atomically only after destination fits; old placement is not lost on failure. Reset restores initial placements only.

### Actual DOM and event integration

Keep initial #cases and #rack-a/#rack-b containers empty, #a-free/#b-free labeled outputs, #total, #status, #speech and #reset. Runtime inserts six rows each with name, id/size and native select options Unassigned(empty), Rack A(A), Rack B(B). Generated select aria-label Assign Large case etc. Native change invokes allocation and render; failed move resets select to actual current assignment, so do not forcibly keep requested option. Rack containers rebuild occupied slots and update inline --capacity. Text label includes ID on first occupied slot, continuation slots no repeated text, and dots empty. Event racks arrays preserve complete per-cell occupancy, assignments contain case IDs and zero-based starts, occupied count is slot count not number of cases. Assignment array derives from Map insertion order, not physical order; sort by rack/start separately only when needed. Use native select change or existing reset to interact; no exported allocate/resize method, new case entry, drag/drop or persistence.

### Visual/accessibility interpretation

Rack spans distinguish occupied and continuation classes with color dataset, but aria-label on rack container enumerates each actual ID or empty. Actual free count outputs and status explain total/contiguous constraints without color. Native labelled selects support keyboard/touch; free slots speech gives total remaining across both racks. The default status reports assigned case count, while total reports occupied slots. Reduced-motion CSS does not change packing. The selected options reflect committed state rather than attempted placement, including failure.

### Troubleshooting

When A says 2/6 free but size2 case fails, inspect slot adjacency: total free not contiguous capacity. Release a blocking case or try B, then reassign. If moving a case to a full rack reverts, this is intentional non-destructive rejection. No hidden repacking occurs, and selecting current rack doesn't relocate case to first gap. For a host display, validate every assignment span fits rack capacity and ensure no duplicate occupied slots other than contiguous same-case repeats. Case size is not directly in event; the fixed documented catalog determines span. This is an educational packing control only, not actual carriage baggage policy, weight capacity, real dimensions or guarantee of space on transport.

## Verification

The existing [component-specific browser test](../tools/test-luggage.cjs) contains assertions for:

- Initial5/11 occupied, create fragmented rack A, reject Blue satchel despite two free slots.
- Fill B, reject moving Large case to unavailable capacity, total10/11 and reset.
- Artwork decode, viewport fit and page errors.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, real-world railway service verification, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/aozora-luggage-rack`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [carriage-porter.webp](assets/carriage-porter.webp).

This control is a candidate for future original-code-only JS/CSS/types packaging. The baseline manifest includes artwork and is therefore not an appropriate public code-only allowlist. The user defers public npm publication. Any approved future distribution must verify the exact allowlist, exclude artwork, and test the artifact and installation. The complete illustrated demo remains in source/Pages; any consumer of code-only runtime must provide its own authorized host artwork and matching original DOM structure. A reserved name is not evidence of a registry release.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
