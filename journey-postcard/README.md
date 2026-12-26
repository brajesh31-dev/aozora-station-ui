# Journey Postcard / Canvas Proof

[Standalone component](index.html) · [Runtime](journey-postcard.js) · [Stylesheet](journey-postcard.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a framework-independent DOM demonstration. Serve its directory from a static server and load the linked HTML, CSS and JavaScript together. The script is a classic self-running function with fixed host selector `#postcard`. It is not a custom-element class or exported JavaScript module; there is no documented public mount, destroy, setter, or model-constructor function. The shipped host structure is required before the script executes, or the runtime may fail. Keep original relative asset paths for this gallery.

```html
<link rel="stylesheet" href="journey-postcard.css">
<!-- Copy the full host markup with id="postcard" from index.html. -->
<script>
document.addEventListener('aozora-postcard-change', event => {
  if (event.target.id !== 'postcard') return;
  // Use the snapshot to update application-owned state.
  const snapshot = event.detail;
});
</script>
<script src="journey-postcard.js" defer></script>
```

This outline intentionally links the complete existing markup rather than fabricating a partial control. The root is located once and dynamic children/listeners are created once. Register observers before initialization for a first state when one is emitted. Do not mount twice on the same root or load into an SSR process without a DOM. Each demonstration assumes a single page with its own styles and fixed IDs. Host separate component pages in iframes when independent lifecycle or style isolation is needed; this runtime does not offer safe arbitrary multiple instances in one document.

## Event contract

The component emits a bubbling CustomEvent named **`aozora-postcard-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| title | String trimmed title; fallback A railway memory when empty. |
| note | String original editable note, including line breaks. |
| theme | String azure, peach or sage. |
| width, height | Numbers 1200×800 fixed canvas pixels. |
| ready | Boolean both artwork loaded and text layout fit. |

## Control behavior

### Canvas and typography model

The example composes an actual local 1200×800 Canvas 2D proof. Three themes map to hardcoded paper/ink/accent colors: azure cream/blue, peach warm peach/brown, sage pale green/deep green. The title field limit42 and note limit150 characters in markup; title trimmed with fallback A railway memory, note original raw text. Count uses JavaScript string length (UTF-16 code units), not grapheme count. The image element supplied by original markup is observed for load/error and can be ready at startup if complete and naturalWidth positive. Runtime uses that image to crop centered cover into rectangle x40/y40 width1120 height475 using actual intrinsic dimensions. It draws border, accent divider, title and wrapped note with Georgia or fallback font; layout and bytes can vary by installed font/rendering engine. Artwork path belongs to host markup, not hardcoded runtime path. The code-only runtime still requires a compatible host image and actual canvas; the original illustration is not implicitly included.

Title text starts at52px and decreases in steps of2 until measure fits within1100px or lower loop bound. Note starts32px, wraps by paragraphs, breaks overlong words by character and decreases font until line heights fit139px or loop lower bound. A very dense note/newline set may exceed allowed height, in which case truncated preview rows may remain but Download disabled. Ready means both image loaded AND computed note layout fits; it is not merely a 150-character check. This is a simple proof, not vector typography, professional typesetting guarantee or a real mailed postcard.

### Host and event wiring

Retain #art image, #preview canvas with intrinsic width1200/height800 and role img, #title, #note, #theme, #length, #speech, #status, #download, #reset and #form. Native input for title/note, change for theme, form submit prevented. Reset restores title Along the blue coast, original fictional seaside note and azure theme, then redraws. The first render may report loading if image incomplete; image load triggers fresh render, and error changes status to original artwork could not load. Runtime uses Canvas 2D context without fallback; a consumer must provide working canvas, keep intrinsic dimensions, and host authorized artwork in compatible origin context. The event includes title/note user text; protect privacy and do not transmit those fields or resulting image without permission.

### Export behavior

The existing Download button invokes canvas.toBlob image/png only when enabled; null blob sets error status. A temporary Blob object URL and clicked anchor suggests aozora-postcard.png; URL revoked after one second. Security/tainted canvas errors prompt using local static server. Cross-origin pictures without permission/CORS can fail export even if displayed; use owned/authorized same-origin input. Status says downloaded when anchor requested; no proof successful save, printing, mailing or remote sharing. The generated PNG contains displayed artwork and text; authorized gallery export is separate from distribution of artwork in code packages. No remote upload or file generation was executed by this documentation pass.

### Keyboard and troubleshooting

Native text, textarea, theme select and buttons support keyboard/touch. Canvas aria-label updates to composed title and note, providing textual alternative alongside displayed count, speech and status. Disabled Download communicates readiness, but status explains the exact reason. A blank title uses fallback. Excessive newline count can prevent export even within max length; shorten note or reduce breaks. Missing image: verify host asset path/decode before altering canvas. If canvas preview loads but export blocked, serve from local static server with authorized same-origin picture. The export bytes match canvas at moment request; do not infer downloaded file actual receipt merely from status. Source-only illustrated demo and code-only package are distinct; keep user-owned or authorized artwork supplied explicitly by host.

## Verification

The existing [component-specific browser test](../tools/test-postcard.cjs) contains assertions for:

- Initial preview, edit text/theme, canvas bytes differ and aria-label follows input.
- Actual PNG suggested name, signature, dimensions1200×800 and exact bytes matching preview data URL.
- Overlong line-break layout disables download, restore, artwork decode/viewport/error checks.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, real-world railway service verification, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/aozora-journey-postcard`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [seaside-postcard.webp](assets/seaside-postcard.webp).

This control is a candidate for future original-code-only JS/CSS/types packaging. The baseline manifest includes artwork and is therefore not an appropriate public code-only allowlist. The user defers public npm publication. Any approved future distribution must verify the exact allowlist, exclude artwork, and test the artifact and installation. The complete illustrated demo remains in source/Pages; any consumer of code-only runtime must provide its own authorized host artwork and matching original DOM structure. A reserved name is not evidence of a registry release.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
