---
name: node-verification
description: Use this skill whenever editing Node/CommonJS scripts, package scripts, wrapper scripts, or CLI behavior in OpenDesign Bridge. It keeps verification tied to real package commands and prevents claiming planned lint/test/typecheck/build checks passed before they exist.
---

# Node Verification

## Existing Command

Run:

```bash
npm run check:js
```

This verifies JavaScript syntax for the current root helper scripts.

## Behavior Commands

Use with real arguments when behavior changes:

```bash
npm run render -- <html-file> <output-png> [width] [height] [scrollTop]
npm run check-overlap -- <html-file> <selector-a> <selector-b> [width] [height] [scrollTop]
```

## Planned Commands

These are planned but not defined:

```bash
npm test
npm run lint
npm run typecheck
npm run build
```

Do not list them under passed checks. If a task needs them, add a plan step to introduce them first.

## Report Format

```markdown
## Verification
- `npm run check:js`: pass/fail
- `npm run render -- ...`: pass/fail/not run, reason
- `npm run check-overlap -- ...`: pass/fail/not run, reason
- Planned checks not run: <list>
```

