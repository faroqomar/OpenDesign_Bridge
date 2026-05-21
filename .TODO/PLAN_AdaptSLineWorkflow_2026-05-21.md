# Plan: Adapt SLine Workflow To OpenDesign Bridge

**Date:** 2026-05-21  
**Status:** Executed in current session  
**Primary Agents:** `@Planner`, `@PlanCritic`, `@Architect`, `@DocsKeeper`, `@Sentinel`

## Goal

Carry SLine's proven planning and verification discipline into OpenDesign Bridge without copying source-app rules into a Node/CommonJS Codex plugin scaffold.

## Non-Goals

- Do not commit changes.
- Do not add fake lint/test/typecheck/build gates.
- Do not implement target app adapters.
- Do not publish the plugin.
- Do not expose private local screenshot paths or Open Design project IDs in public docs.

## Sources Read

### Target Repo

- `README.md`
- `package.json`
- `.gitignore`
- `NOTES.md`
- `ROADMAP.md`
- `docs/PROJECT_BRIEF.md`
- `docs/WORKFLOW.md`
- `docs/PLUGIN_ARCHITECTURE.md`
- `docs/PUBLISHING_NOTES.md`
- `examples/sline-booking-card/CASE_STUDY.md`
- `prompts/open-design-redesign-prompt.md`
- `scripts/render-open-design.js`
- `scripts/check-overlap.js`
- `plugins/open-design-bridge/README.md`
- `plugins/open-design-bridge/.codex-plugin/plugin.json`
- `plugins/open-design-bridge/skills/open-design-redesign/SKILL.md`
- `plugins/open-design-bridge/scripts/render-open-design.js`
- `plugins/open-design-bridge/scripts/check-overlap.js`

### SLine Workflow

- `<SLine repo>/AGENTS.md`
- `<SLine repo>/.cursor/AGENTS.md`
- `<SLine repo>/.cursor/PROJECT_CONTEXT.md`
- `<SLine repo>/.cursor/Agents/Planner.md`
- `<SLine repo>/.cursor/Agents/PlanCritic.md`
- `<SLine repo>/.cursor/Agents/Executor.md`
- `<SLine repo>/.cursor/Agents/CodeGuard.md`
- `<SLine repo>/.cursor/Agents/Sentinel.md`
- `<SLine repo>/.cursor/Agents/DocsKeeper.md`
- `<SLine repo>/.cursor/Agents/Architect.md`
- `<SLine repo>/.cursor/Agents/APIContract.md`
- `<SLine repo>/.cursor/Agents/OpenDesignUX.md` equivalent did not exist; this target adds it.
- `<SLine repo>/.cursor/Agents/SystemEvolution.md`
- `<SLine repo>/.cursor/Agents/Orchestrator.md`
- `<SLine repo>/.cursor/Agents/ThreatModeler.md`
- `<SLine repo>/.cursor/rules/*.mdc`
- useful SLine skills: `docs-sync`, `evidence-first-reading`, `code-reviewer`, `frontend-design`, `audit`
- `<SLine repo>/.codex/config.toml`

## Proof And Findings

- Target is not currently a git repository at this path; `git status` returns `fatal: not a git repository`.
- Target stack is Node/CommonJS plus Markdown docs and a Codex plugin scaffold.
- Existing verification command is `npm run check:js`.
- `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` are not defined.
- Existing docs contain local/private evidence from the first SLine case study that should be sanitized before public release.
- SLine's durable reusable process is plan -> critique -> execute by phase -> log -> docs sync -> review/QA -> system evolution.

## Phase 1: Create Project Agent Context

**Primary Agent:** `@Planner`

- Add root `AGENTS.md` with OpenDesign Bridge stack, commands, architecture boundaries, workflow discipline, and public/private boundary.
- Add `.cursor/AGENTS.md` with target-specific agent index.
- Add `.cursor/PROJECT_CONTEXT.md` with stack, docs, boundaries, workflows, verification, and anti-patterns.

**Acceptance Check:** Files contain no source-app architecture rules.

## Phase 2: Adapt Agent Roles

**Primary Agent:** `@Architect`

- Add target-specific agents for planning, critique, plugin architecture, Open Design QA, API contracts, execution, code review, final validation, docs, release ops, and system evolution.
- Rename SLine app-specific roles into project-relevant roles where useful.
- Add `@OpenDesignUX` and `@ReleaseOps`.
- Do not copy SLine backend/database agents.

**Acceptance Check:** Agent files describe Node/plugin/Open Design responsibilities.

## Phase 3: Add Rules And Skills

**Primary Agent:** `@DocsKeeper`

- Add required rule categories:
  - project overview and source-of-truth docs
  - architecture boundaries
  - code quality
  - testing and verification
  - docs sync
  - security/privacy
  - release/deployment
  - private/public information boundary
- Add concise project-local skills:
  - `evidence-first-reading`
  - `docs-sync`
  - `codex-plugin-authoring`
  - `open-design-bridge-qa`
  - `node-verification`

**Acceptance Check:** Rules and skills reference real target files and commands.

## Phase 4: Sanitize Public/Private Boundary

**Primary Agent:** `@Sentinel`

- Ignore `.private/`.
- Create `.private/README.md` for local-only evidence guidance.
- Move exact private case-study evidence out of public docs.
- Update public docs to use placeholders and sanitized descriptions.

**Acceptance Check:** Public docs do not expose exact local screenshot path or private Open Design project ID.

## Phase 5: Verification

**Primary Agent:** `@Sentinel`

- Run `npm run check:js`.
- Run `find`/`rg` checks for created files and stale stack references.
- Record planned but unavailable commands.

**Acceptance Check:** Existing command passes, and unavailable commands are not claimed as passing.

## Rollback

If the adapted workflow is too heavy, remove or simplify only target-created artifacts:

- `AGENTS.md`
- `.cursor/`
- `.TODO/PLAN_AdaptSLineWorkflow_2026-05-21.md`
- `docs/LOG/SESSION_PLAN_AdaptSLineWorkflow_2026-05-21.md`
- `.private/README.md`
- `.gitignore` `.private/` entry

Do not revert unrelated project docs unless requested.
