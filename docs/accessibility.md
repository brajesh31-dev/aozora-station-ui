# Accessibility acceptance

Eight original railway scenes provide actual native input controls, text state and visual feedback. Motion, character art and color supplement semantics rather than replace them. Source-specific guidance is not a new screen-reader/certification or hosted test result.

| Chapter | Native behavior to preserve |
|---|---|
| [Window Seat](../seat-planner/README.md) | Native seat buttons, aria-pressed, actual disabled seats and bound feedback |
| [Platform Paper](../timetable-board/README.md) | Native filters and actual sorted service rows/empty results |
| [Junction Ticket](../transfer-planner/README.md) | Native first leg/range and onward buttons; selected leg retained only while eligible |
| [Coastline Reel](../route-scrubber/README.md) | Native range, stop buttons, previous/next; actual position/distance/arrival |
| [Luggage Ledger](../luggage-rack/README.md) | Native assignment selects, textual occupancy, fragmented-slot refusal and preserved prior placement |
| [Signal Bell](../departure-clock/README.md) | Native range/play buttons, real simulated minute/status display; no alarm/live schedule |
| [Ticket Punch](../fare-ticket/README.md) | Native zone selectors and sample options, actual token total; no payment |
| [Last Postcard](../journey-postcard/README.md) | Native text fields, canvas accessible label, accurate disabled state on overflow |

## Review

At 930,390,320 CSS px, verify no horizontal overflow, clipped focus, inaccessible controls or truncated essential readout. Repeat at normal/reduced-motion preferences. Use Tab/Shift+Tab, Enter/Space, native selector/range keys and applicable direct buttons. Verify actual disabled seats, party cap, ineligible onward options, fragmented slot refusal, paused/end clock state, zero crossed zones, canvas invalid/ready export and reset. Ensure text announces route/coverage/status rather than relying on illustration. Postcard canvas should retain meaningful accessible name; editable title/note stay available, export disabled on overflow and ready state truthful.

Gallery uses native search, pressed chapter buttons and title focus when selected. Check scope of filtering, focus/reflow and direct standalone link, including instant reduced-motion scroll. Screen-reader labels, status timing and keyboard focus are manual verification in addition to automated tests. Report exact source/Pages run, browser, viewport, input, observed/expected semantics, only synthetic data. See [testing](testing.md), [support](../SUPPORT.md).
