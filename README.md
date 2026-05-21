# OpenDesign Bridge

OpenDesign Bridge is a Codex plugin/workflow idea for connecting ChatGPT/Codex
to Open Design so UI work does not require constant manual copy-paste between
tools.

The first target workflow is:

1. User gives Codex a screenshot or design file.
2. Codex sends the screenshot and prompt to Open Design.
3. Open Design creates or improves the design.
4. Codex waits for the finished Open Design artifact.
5. Codex pulls the HTML/design back.
6. Codex renders a preview screenshot.
7. Codex checks obvious visual problems such as overlap.
8. Codex returns the design or implements it in the target app after approval.

## Why This Exists

Design agents and coding agents are usually separated. That creates a slow loop:

- screenshot in chat
- prompt copied to design tool
- design exported manually
- result copied back to coding agent
- implementation starts too late

OpenDesign Bridge makes that loop one command:

```text
Use OpenDesign Bridge on this screenshot and fix the booking card stretching.
```

## Current Status

This is a starter project. It contains:

- the workflow notes
- a Codex plugin scaffold
- a first skill for screenshot-to-Open-Design redesign
- helper script drafts for rendering Open Design HTML and checking overlap
- the SLine booking-card test case notes

It is not published yet.

It also includes a project-local agent workflow adapted for this repository:

- `AGENTS.md` for Codex-facing repo guidance
- `.cursor/` agents, rules, and skills for planning, execution, docs, QA, and release checks
- `.TODO/` plans and `docs/LOG/` session logs for meaningful work

## Project Structure

```text
OpenDesign_Bridge/
  AGENTS.md
  .cursor/
    AGENTS.md
    PROJECT_CONTEXT.md
    Agents/
    rules/
    skills/
  .TODO/
  README.md
  docs/
    LOG/
    PROJECT_BRIEF.md
    WORKFLOW.md
    PLUGIN_ARCHITECTURE.md
    PUBLISHING_NOTES.md
  examples/
    sline-booking-card/
      CASE_STUDY.md
  prompts/
    open-design-redesign-prompt.md
  scripts/
    render-open-design.js
    check-overlap.js
  plugins/
    open-design-bridge/
      .codex-plugin/plugin.json
      README.md
      skills/open-design-redesign/SKILL.md
      scripts/render-open-design.js
      scripts/check-overlap.js
```

## Language Choice

Use simple pieces:

- JSON for Codex plugin metadata.
- Markdown for skills, docs, and prompt templates.
- Node.js for helper scripts.
- Playwright/Chrome for rendering HTML to screenshots.
- Open Design MCP for reading Open Design project files.
- Computer Use only as a fallback when Open Design needs UI interaction.

## MVP

The MVP should do only this:

1. Take screenshot path and prompt.
2. Submit or guide submission into Open Design.
3. Wait for Open Design status to become `succeeded`.
4. Find the new HTML artifact.
5. Render it as PNG.
6. Run overlap checks.
7. Return the PNG plus notes.

Implementation into Flutter, React, or other apps should be V2.

## Example Test

The first real test was SLine Home feed booking cards. The input screenshot had
booking cards that looked vertically stretched. Open Design created:

```text
sline-home-feed-compact-bookings-amber-dusk.html
```

The useful design correction was:

- booking cards become compact service cards
- task cards stay separate tender cards
- price and CTA anchor in the lower row
- no large empty middle space
- visual proof is rendered as a screenshot before coding

See `examples/sline-booking-card/CASE_STUDY.md`.
