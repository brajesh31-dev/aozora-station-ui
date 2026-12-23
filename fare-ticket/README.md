# Ticket Punch
A nostalgic illustrated anime ticket office with a real local fictional fare model. Five imaginary zones: 12 base tokens per person per direction, plus six tokens per crossed zone (absolute difference), eight-token express surcharge if selected, multiplied by passenger count and one or two travel directions. Zone highlights, punch holes, itemized ticket and total all reflect actual input. No actual prices, transport service, bookings or payment.

Serve standalone or create a local package with `npm pack ./fare-ticket`. Reserved package name, no npm publication. Original WebP `assets/ticket-clerk.webp`. Native keyboard and reduced-motion support. The bubbling `aozora-fare-change` event includes exact fictional formula inputs and total tokens. No network or dependencies.
