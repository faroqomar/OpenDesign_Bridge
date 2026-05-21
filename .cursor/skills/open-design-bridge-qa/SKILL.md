---
name: open-design-bridge-qa
description: Use this skill whenever an Open Design artifact is generated, rendered, checked for overlap, or returned as UI redesign evidence. It enforces rendered previews, visual checks, source labels, and clear separation between design reference and app implementation proof.
---

# Open Design Bridge QA

## Required Inputs

- artifact path or Open Design file name
- source prompt or summarized user request
- target viewport
- expected visual issue to check
- selectors for overlap checks when available

## Workflow

1. Render the artifact with:

```bash
npm run render -- <html-file> out/design-preview.png [width] [height] [scrollTop]
```

2. Run targeted overlap checks when selectors are known:

```bash
npm run check-overlap -- <html-file> <selector-a> <selector-b> [width] [height] [scrollTop]
```

3. Inspect the rendered preview for:

- requested issue fixed or not fixed
- CTA visibility
- bottom navigation clearance
- floating button clearance
- clipped text
- stretched cards
- missing expected content

4. Label proof accurately:

- rendered Open Design artifact
- target app runtime screenshot
- design reference
- manual QA note

## Completion Output

Return:

- rendered PNG path
- command results
- visual warnings
- whether the artifact is ready for implementation handoff
- caveats if app code has not been changed

