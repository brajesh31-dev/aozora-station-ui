# Fare Ticket / Fictional Zone Tokens

[Standalone component](index.html) · [Runtime](fare-ticket.js) · [Stylesheet](fare-ticket.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a framework-independent DOM demonstration. Serve its directory from a static server and load the linked HTML, CSS and JavaScript together. The script is a classic self-running function with fixed host selector `#fare`. It is not a custom-element class or exported JavaScript module; there is no documented public mount, destroy, setter, or model-constructor function. The shipped host structure is required before the script executes, or the runtime may fail. Keep original relative asset paths for this gallery.

```html
<link rel="stylesheet" href="fare-ticket.css">
<!-- Copy the full host markup with id="fare" from index.html. -->
<script>
document.addEventListener('aozora-fare-change', event => {
  if (event.target.id !== 'fare') return;
  // Use the snapshot to update application-owned state.
  const snapshot = event.detail;
});
</script>
<script src="fare-ticket.js" defer></script>
```

This outline intentionally links the complete existing markup rather than fabricating a partial control. The root is located once and dynamic children/listeners are created once. Register observers before initialization for a first state when one is emitted. Do not mount twice on the same root or load into an SSR process without a DOM. Each demonstration assumes a single page with its own styles and fixed IDs. Host separate component pages in iframes when independent lifecycle or style isolation is needed; this runtime does not offer safe arbitrary multiple instances in one document.

## Event contract

The component emits a bubbling CustomEvent named **`aozora-fare-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| startZone, endZone | Integer 1–5. |
| zonesCrossed | Integer absolute zone difference 0–4. |
| base, zoneCharge, premium | Numbers per passenger per direction:12, crossings×6, Express8 otherwise0. |
| passengers | Integer 1–6. |
| directions | Integer 1 one-way or 2 return. |
| totalTokens | Number (base+zoneCharge+premium)×passengers×directions. |

## Control behavior

### Arithmetic and boundaries

Five zones numbered1–5, fictional base12 tokens per passenger/direction, six tokens per zone boundary, express surcharge8 per passenger/direction. Zone crossing count is absolute difference; reverse trip same number. Same-zone still has base12 plus any express surcharge, not zero. Default start1,end3,Local,one passenger,one way yields24, two punched boundary marks. Changing end5 gives36. Express and three passengers return at zone1→5 yields (12+24+8)×3×2=264 tokens. Same-zone Express three return yields (12+0+8)×3×2=120. Return doubles all per-direction charges, not just base. There are no currency units, taxes, discount rules, real rates, payments or fees. It is an arithmetic fictional fare component, not a real ticket booking or valid fare quote.

### Required host and data ownership

Keep #form with empty #start/#end zone selects, #service options local and express, empty #passengers select, #return native checkbox, #reset. Dynamic visual containers #zones and #punches initially empty; runtime appends five numbered zones and four punch marks. #from/#to, #trip label, #base/#crossing/#premium/#multiple/#total outputs, #status and #speech updated every render. Script reset sets start1 end3 Local one passenger return false. Submit handler prevents navigation; native select/checkbox change each renders. A valid adapter can assign select value known to generated options and dispatch change. Service values from original select only local/express. No public rate table setter, party editing beyond range or accepted arbitrary currency exchange API. Event numbers and labels are model observation; event doesn't include separate service string, but premium distinguishes the fixed service in this model. For true state use event and native controls, not scrape punched holes.

### Choreography and accessible readouts

Each of four punches receives done class if index less than cross count, so route reversing doesn't alter hole count. Zones between endpoints inclusively become active; exact start/end marked endpoint. Same zone activates one and no punch. Ticket headings and numeric charge rows convey actual subtotal and multiplier; trip text changes ONE WAY/RETURN. Status explicitly says fictional tokens, crossing/passenger/direction count with singular/plural. Speech uses imaginary tokens. Native labelled select and checkbox allow normal keyboard selection, touch and change. Reduced-motion visual transitions preserve zone state. Ensure all charge labels stay because base/premium are per person per direction, not final total components after multiplication.

### Troubleshooting and boundaries

If zero crossings still charges tokens, base fare applies independent of zones. If fare doubles with return, directions2 applies to whole combined charge. If selected Express causes premium8, it is per passenger/direction; multiply to understand final change. A zone view with both endpoints reversed highlights same span and total; from/to still update. If programmatic assignment of nonexistent option returns blank, do not depend on arithmetic from invalid DOM; supported native controls provide known valid values. Reset restores default24; history not persisted. For real fare calculation use current authorized provider fares and discounts in separate model, not these imaginary rates. This control neither creates nor validates a ticket.

## Verification

The existing [component-specific browser test](../tools/test-fare.cjs) contains assertions for:

- Default24/two punches, expanded four-crossing36, Express three return264 and multiplier3×2.
- Same-zone no punches/120, restore24, artwork decode, viewport behavior and errors.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, real-world railway service verification, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/aozora-fare-ticket`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [ticket-clerk.webp](assets/ticket-clerk.webp).

This control is a candidate for future original-code-only JS/CSS/types packaging. The baseline manifest includes artwork and is therefore not an appropriate public code-only allowlist. The user defers public npm publication. Any approved future distribution must verify the exact allowlist, exclude artwork, and test the artifact and installation. The complete illustrated demo remains in source/Pages; any consumer of code-only runtime must provide its own authorized host artwork and matching original DOM structure. A reserved name is not evidence of a registry release.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
