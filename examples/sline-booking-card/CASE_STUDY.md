# Case Study: SLine Booking Card Stretch

## Date

2026-05-21

## Source App

SLine Flutter app.

## Source Screenshot

```text
<local-screenshot-path>
```

The exact local source path is private evidence and should stay outside public
docs.

## Problem

The Home feed mixed task cards and booking/service cards. The booking cards
looked too tall and stretched:

- too much vertical space
- price and CTA floated far below the identity section
- booking cards looked almost like task cards
- the card rhythm felt heavy in the feed

## Open Design Project

```text
project id: <private-open-design-project-id>
project name: <private-open-design-project-name>
```

Open Design generated:

```text
sline-home-feed-compact-bookings-amber-dusk.html
```

## Prompt Sent

```text
Use this screenshot as the source: <local-screenshot-path>

Design-only test. Do not write Flutter code.

Redesign this SLine Home feed screen and fix the stretched booking card problem.
Keep the Amber Dusk visual direction, but make the booking/service cards more
compact and ratio-stable so they do not look vertically stretched. Keep task
cards separate from booking cards. Preserve the content from the screenshot:
Farooq Omar task, Eros Gray booking, Farooq Omar booking, Zahraa Firas partial
task, floating add button, and bottom nav.

Output a finished phone-screen design that can be used as the implementation
reference. Make the booking cards balanced: avatar/name/meta/chips in the upper
area, price and See details CTA aligned in the lower area, no huge empty
vertical gap, no overlapping text, no bottom-nav overlap.
```

## Useful Result

The generated design made booking cards compact service panels:

- roughly 170-180px card height
- grid rows: identity, chips, price/CTA
- price and `See details` anchored in the bottom row
- task cards stayed separate tender/post cards

## Lesson

The bridge must not stop after Open Design generates a file. It should render
the file and inspect it. In this test, the first render showed the floating plus
button could overlap a booking CTA in some scroll states, so visual QA matters.

## Acceptance Rules For Future Runs

- Booking card height must be capped.
- CTA must not be covered by floating action button.
- Bottom nav must not hide required content.
- Task card and booking card should have different structure.
- Rendered PNG should be shown before any implementation starts.
