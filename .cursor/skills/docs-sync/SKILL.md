---
name: docs-sync
description: Use this skill whenever OpenDesign Bridge behavior, commands, plugin layout, public/private boundary, release status, or workflow guidance changes. It keeps README, docs, roadmap, project context, and session logs aligned with real repo behavior.
---

# Docs Sync

## Trigger Conditions

- Workflow changes.
- Script arguments or output changes.
- Plugin metadata or skill layout changes.
- Release status changes.
- Public/private boundary updates.
- New plans or session logs.

## Update Targets

Choose only the relevant docs:

- `README.md`
- `docs/PROJECT_BRIEF.md`
- `docs/WORKFLOW.md`
- `docs/PLUGIN_ARCHITECTURE.md`
- `docs/PUBLISHING_NOTES.md`
- `ROADMAP.md`
- `NOTES.md`
- `.cursor/PROJECT_CONTEXT.md`
- `.cursor/AGENTS.md`
- `.TODO/PLAN_*.md`
- `docs/LOG/SESSION_*.md`

## Workflow

1. Summarize what changed and why.
2. Identify docs that now contradict code or behavior.
3. Patch only affected sections.
4. Keep public docs sanitized.
5. Verify references with `rg --files`.
6. Record docs sync status in the session log.

## Completion Rule

Do not close implementation work while related docs are stale.

