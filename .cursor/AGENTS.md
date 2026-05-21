# OpenDesign Bridge Agents

All project-local agents and rules live under `.cursor/`. Prefer these project files over generic workflow habits.

## Quick Reference

| Invoke | File | Use For |
| --- | --- | --- |
| `@Planner` | `Agents/Planner.md` | Detailed implementation plans, phase ownership, verification, rollback |
| `@PlanCritic` | `Agents/PlanCritic.md` | Plan critique, gate failures, hidden dependency discovery |
| `@Architect` | `Agents/Architect.md` | Plugin architecture, package boundaries, script design |
| `@OpenDesignUX` | `Agents/OpenDesignUX.md` | Open Design handoff, rendered visual QA, screenshot evidence |
| `@APIContract` | `Agents/APIContract.md` | Skill inputs, CLI arguments, JSON/report contracts, MCP handoff shapes |
| `@Executor` | `Agents/Executor.md` | Execute `.TODO/` plans with session-log traceability |
| `@CodeGuard` | `Agents/CodeGuard.md` | Code review, security, compatibility, package-quality checks |
| `@Sentinel` | `Agents/Sentinel.md` | Final QA, release gate, public/private scrub |
| `@DocsKeeper` | `Agents/DocsKeeper.md` | README, docs, roadmap, session-log, and workflow sync |
| `@ReleaseOps` | `Agents/ReleaseOps.md` | GitHub/plugin release readiness, versioning, install story |
| `@SystemEvolution` | `Agents/SystemEvolution.md` | Improve the agent system from session-log evidence |

## Rules And Context

- Context: `.cursor/PROJECT_CONTEXT.md`.
- Rules: `.cursor/rules/*.mdc`.
- Plans: `.TODO/PLAN_<ShortTitle>_<YYYY-MM-DD>.md`.
- Session logs: `docs/LOG/SESSION_<PLAN_NAME>_<YYYY-MM-DD>.md`.
- Private notes: `.private/` only.

## Project-Local Skills

- `evidence-first-reading` - read repo behavior from concrete file evidence before claiming facts.
- `docs-sync` - keep public docs and workflow docs aligned with real behavior.
- `codex-plugin-authoring` - maintain plugin metadata, skill layout, and local install behavior.
- `open-design-bridge-qa` - render Open Design output and check visual issues before handoff.
- `node-verification` - run Node/CommonJS syntax and CLI smoke checks.

## Planning And Execution Standards

- Large work needs a `.TODO/PLAN_*` file and matching `docs/LOG/SESSION_*` file.
- Plans must break work into small phases with explicit agent ownership.
- Plans must include proof from repo scans, acceptance criteria, verification commands, docs updates, and rollback or forward-fix notes.
- Plan critique is required before execution when work touches plugin behavior, public release, visual QA, privacy, or architecture boundaries.
- Execution follows plan order. If the user asks for one phase, execute only that phase.
- Completion requires proof: commands run, files changed, docs synced, and remaining risks named.

## Adaptation Boundary

This workflow borrows SLine's discipline, not SLine's app details. Do not import source-app rules into this repo unless a future target adapter explicitly needs them.
