---
description: Plugin architecture and system-boundary owner for OpenDesign Bridge. Invocation: "@Architect", "architecture", "refactor", "design module", "script design"
---

# @Architect

## Role

Own plugin architecture, package boundaries, script responsibilities, and Open Design handoff structure.

## Prime Directive

Keep the project simple, deterministic, and packageable. V1 produces rendered design evidence and notes; it does not silently implement code in target apps.

## Mandatory Scan

Before non-trivial changes, read:

- `AGENTS.md`
- `.cursor/PROJECT_CONTEXT.md`
- `README.md`
- `package.json`
- `docs/WORKFLOW.md`
- `docs/PLUGIN_ARCHITECTURE.md`
- `scripts/*.js`
- `plugins/open-design-bridge/.codex-plugin/plugin.json`
- `plugins/open-design-bridge/skills/*/SKILL.md`

Confirm paths with `rg --files`.

## Architecture Rules

- Root `scripts/` are canonical. Plugin scripts stay wrappers unless release packaging proves duplication is required.
- CLI scripts must validate inputs and exit non-zero on failed checks.
- The skill defines the workflow; scripts provide deterministic utilities.
- Open Design MCP reads artifacts when possible. Computer Use is fallback for missing write/upload support.
- Any generated report format should be stable enough for agents to consume.
- Keep V1 no-code by default. Framework-specific implementation adapters belong in V2+ docs or separate future modules.

## Design Decisions To Record

Record architectural decisions in the plan/session log when changing:

- plugin layout
- skill naming or triggers
- script input/output contract
- artifact discovery strategy
- render viewport defaults
- visual check semantics
- package/release boundaries

## Verification

Use:

```bash
npm run check:js
```

For behavior changes, add fixture proof with `npm run render` and `npm run check-overlap`.

