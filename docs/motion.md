# Motion and actual state

The physical control is the interface: seat buttons, printed table rows, tickets, train marker, luggage slots, clock dial, punches and postcard canvas. Original characters and enamel/paper surfaces reinforce the underlying model, not imaginary transit.

- Window Seat: actual selected seats and paper ticket remain aligned; rejected smaller party bound does not silently deselect.
- Platform Paper: filtered, sorted departures and no-results message follow actual filters; resetting restores all ten sample records.
- Junction Ticket: onward ticket appears only when actual same-day interval is eligible. Changing minimum preserves a still-valid leg, clears incompatible selection.
- Coastline Reel: train location and stop markers follow actual elapsed input and linear distance. Seek back/forward, exact stop and start/end remain truthful.
- Luggage Ledger: each fictional case occupies contiguous slots; fragmentation may reject a move despite total free count. Failed move preserves previous assignment.
- Signal Bell: clock hands and textual departure status follow simulated time, not real time. Pause freezes progression, seek/reset updates status and end disables play.
- Ticket Punch: punch holes and zone labels reflect exact absolute crossing count and token total, not actual fare.
- Last Postcard: preview canvas re-renders current text/tint and local art, shrink/wrap where permitted; overflow blocks export and reset restores sample.

Logical state should remain independent of nonessential visual transition timing. Respect reduced motion, visible focus, actual status and interaction at small widths, including instant gallery scroll. No real railway operation or audio generation/playback. No artwork/media in planned code-only artifact. See [DESIGN](../DESIGN.md), [accessibility](accessibility.md), [testing](testing.md).
