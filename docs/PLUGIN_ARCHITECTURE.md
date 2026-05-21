# Plugin Architecture

## Goal

Make Codex able to call one repeatable Open Design workflow instead of manually
moving screenshots, prompts, generated HTML, and preview images between tools.

## Plugin Layout

```text
plugins/open-design-bridge/
  .codex-plugin/plugin.json
  README.md
  skills/open-design-redesign/SKILL.md
  scripts/render-open-design.js
  scripts/check-overlap.js
  assets/
```

## Main Skill

Skill name:

```text
open-design-redesign
```

Purpose:

- intake screenshot/design file
- submit prompt to Open Design
- wait for output
- render output
- check output
- hand back final design

## Helper Scripts

### render-open-design.js

Input:

```text
node scripts/render-open-design.js <html-file> <output-png> [width] [height]
```

Output:

- PNG screenshot

### check-overlap.js

Input:

```text
node scripts/check-overlap.js <html-file> <selector-a> <selector-b>
```

Output:

- JSON report with overlap results

Example checks:

- `.fab` vs `.details`
- `.nav` vs `.booking-card`
- `.nav` vs `.task-card`

## MCP Usage

The plugin relies on Open Design MCP capabilities when available:

- list projects
- list files
- read generated HTML
- pull artifact bundle

Current limitation:

- Open Design MCP reads projects/files, but prompt submission and image upload
  may need Computer Use until a direct write/submit tool exists.

## Computer Use Fallback

Use Computer Use only when needed:

- attach screenshot
- paste prompt
- click Send
- confirm job status visually

## V1 Scope

V1 should be conservative:

- no app code implementation
- no repo edits
- output design screenshot and notes only

## V2 Scope

V2 can implement:

- target file discovery
- design-to-code mapping
- framework-specific adapters
- automated visual comparison
- PR-ready implementation notes

