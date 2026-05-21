# AGENTS.md

This file gives Codex repo-specific guidance for OpenDesign Bridge.

## Project Overview

OpenDesign Bridge is a Codex plugin/workflow scaffold for sending screenshots or design files to Open Design, waiting for the generated artifact, rendering the result with Playwright/Chrome, checking obvious visual failures, and returning implementation-ready design evidence.

The current repo is a starter project, not a published package. It contains Markdown documentation, a local Codex plugin scaffold, a plugin skill, and CommonJS Node helper scripts.

## Real Stack

- Runtime: Node.js, CommonJS (`"type": "commonjs"`).
- Package metadata: `package.json`, private package, MIT license.
- Plugin scaffold: `plugins/open-design-bridge/.codex-plugin/plugin.json`.
- Skill format: Markdown `SKILL.md` files under `plugins/open-design-bridge/skills/`.
- Rendering and checks: Playwright via peer dependency, with local Chrome launched from `CHROME_PATH` or `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`.
- Design bridge: Open Design MCP for project/file/artifact reads.
- UI fallback: Computer Use only when Open Design still requires direct app interaction for upload or prompt submission.

## Source Of Truth

Read these before non-trivial changes:

- `README.md` for public project status and structure.
- `docs/PROJECT_BRIEF.md` for product goal and target users.
- `docs/WORKFLOW.md` for the Open Design handoff loop.
- `docs/PLUGIN_ARCHITECTURE.md` for plugin layout and V1/V2 scope.
- `docs/PUBLISHING_NOTES.md` for release assumptions.
- `ROADMAP.md` for phase status.
- `NOTES.md` for current learning, after checking whether entries are public-safe.
- `plugins/open-design-bridge/README.md` and `plugins/open-design-bridge/skills/open-design-redesign/SKILL.md` for plugin behavior.
- `.cursor/PROJECT_CONTEXT.md`, `.cursor/AGENTS.md`, and `.cursor/rules/*.mdc` for agent workflow.

## Commands

Existing commands:

```bash
npm run check:js
npm run render -- <html-file> <output-png> [width] [height] [scrollTop]
npm run check-overlap -- <html-file> <selector-a> <selector-b> [width] [height] [scrollTop]
```

Planned but not yet implemented:

```bash
npm test
npm run lint
npm run typecheck
npm run build
```

Do not claim planned commands passed until the repo actually defines them.

## Architecture Boundaries

- V1 is a design-reference workflow. It does not edit target app code.
- Open Design output is reference material until rendered and checked. Do not treat generated HTML as implementation proof.
- Root scripts in `scripts/` are the canonical implementation. Plugin scripts under `plugins/open-design-bridge/scripts/` should stay thin wrappers unless packaging constraints require duplication.
- Plugin metadata must stay public-safe. Do not include local absolute paths, private project IDs, personal screenshots, secrets, or unpublished business strategy in `.codex-plugin/plugin.json`.
- Skills should describe repeatable workflow behavior and reference scripts/docs. Avoid embedding private case-study specifics as default behavior.
- Helper scripts should be deterministic CLIs: validate arguments, return non-zero exit codes for failures, and print machine-readable output when useful.
- Open Design MCP is preferred for reading artifacts. Use Computer Use only for UI actions MCP cannot perform yet.

## Workflow Discipline

For meaningful changes:

1. Use `@Planner` to create `.TODO/PLAN_<ShortTitle>_<YYYY-MM-DD>.md` and initialize `docs/LOG/SESSION_<PLAN_NAME>_<YYYY-MM-DD>.md`.
2. Use `@PlanCritic` to attack the plan before implementation when the work affects plugin behavior, release packaging, public docs, or visual QA.
3. Use `@Executor` to implement approved phases in order.
4. Keep the session log append-only for significant findings, blockers, deviations, verification, and closure notes.
5. Use `@DocsKeeper` whenever docs, workflow behavior, release status, or public/private boundary changes.
6. Use `@CodeGuard` and `@Sentinel` before calling work complete.
7. Use `@SystemEvolution` after repeated mistakes or confusing sessions to improve agent rules from logs.

Tiny typo or formatting fixes do not need the full plan pipeline, but they still need focused verification.

## Public And Private Boundary

Assume this project may become public.

Public-safe:

- General plugin design and workflow.
- Sanitized examples and case studies.
- Install, usage, and contributor docs.
- Generic Open Design and Codex plugin integration notes.

Private/local-only:

- Exact local screenshot paths.
- Open Design project IDs from private projects.
- Personal account data, credentials, tokens, API keys, or cookies.
- Unpublished business strategy, positioning, or release tactics.
- Raw private customer/client/project screenshots unless explicitly approved for publication.

Keep private notes under `.private/`, which is ignored by `.gitignore`. Public docs may mention that private evidence exists, but should not expose it.

## Verification Gates

At minimum, run:

```bash
npm run check:js
```

When touching render or overlap behavior, also run a real fixture through:

```bash
npm run render -- <fixture.html> out/design-preview.png
npm run check-overlap -- <fixture.html> <selector-a> <selector-b>
```

Before public release, also verify plugin metadata, local plugin install/discovery, README install steps, and public/private scrub.
