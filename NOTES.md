# Notes

## Core Idea

OpenDesign Bridge should make Codex able to use Open Design as part of the same
conversation.

The user should not have to manually copy the screenshot, paste prompts, wait,
open generated HTML, take screenshots, and bring everything back.

## What We Learned From The First Test

- Open Design can accept a screenshot and prompt through the app UI.
- Open Design MCP can list projects and generated files.
- Generated HTML can be rendered to PNG with Chrome/Playwright.
- Rendering matters because the first usable design can still have visual
  issues such as a floating button near a CTA.
- The workflow needs a correction loop, not only a generation loop.

## Current Open Design Reality

Known useful result from the SLine test:

```text
case study: examples/sline-booking-card/CASE_STUDY.md
generated artifact: compact booking-card reference design
private local evidence: .private/
```

MCP currently works well for:

- project listing
- file listing
- reading generated HTML

Computer Use may still be needed for:

- attaching screenshots
- submitting prompts
- clicking Send

## Quality Rules

Before returning a design:

- render the Open Design output
- check the exact issue the user asked about
- check overlap between floating buttons and CTAs
- check bottom nav clearance
- clearly say if the design is only a reference and not implemented

## Important Product Boundary

This bridge is not just for SLine. SLine is the first case study. The plugin
should work for any app where a user provides a screenshot and a design prompt.

## Public/Private Boundary

Public docs should keep case studies sanitized. Exact local screenshot paths,
private Open Design project IDs, raw private artifacts, and unpublished strategy
belong under `.private/`.
