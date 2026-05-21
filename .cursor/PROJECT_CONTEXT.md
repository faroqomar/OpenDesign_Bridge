# OpenDesign Bridge Project Context

Quick reference for agents working in this repository.

## Product Goal

OpenDesign Bridge connects Codex and Open Design so screenshot-driven UI redesigns can move through one repeatable loop:

```text
screenshot/design + prompt -> Open Design -> artifact -> rendered preview -> visual checks -> notes or implementation handoff
```

V1 returns design reference evidence only. Framework-specific implementation is V2+.

## Current Stack

- Node.js with CommonJS modules.
- Markdown documentation and prompt templates.
- Codex plugin scaffold in `plugins/open-design-bridge/`.
- Playwright/Chrome rendering scripts.
- Open Design MCP for artifact discovery and reads.
- Computer Use fallback for upload/prompt submission until direct Open Design write tools exist.

## Core Files

- `README.md` - public overview, project structure, current status.
- `docs/PROJECT_BRIEF.md` - product goal, target users, public angle.
- `docs/WORKFLOW.md` - operational Open Design workflow.
- `docs/PLUGIN_ARCHITECTURE.md` - plugin layout, V1/V2 scope, helper scripts.
- `docs/PUBLISHING_NOTES.md` - release and GitHub publishing notes.
- `ROADMAP.md` - V0-V4 project status.
- `NOTES.md` - learning log; keep public-safe.
- `prompts/open-design-redesign-prompt.md` - reusable Open Design prompt template.
- `scripts/render-open-design.js` - HTML to PNG renderer.
- `scripts/check-overlap.js` - selector overlap checker.
- `plugins/open-design-bridge/.codex-plugin/plugin.json` - plugin metadata.
- `plugins/open-design-bridge/skills/open-design-redesign/SKILL.md` - plugin skill.

## Architecture Model

```text
User prompt / screenshot
  -> Codex skill intake
  -> Open Design MCP or app fallback
  -> generated Open Design artifact
  -> Playwright render
  -> visual QA checks
  -> returned preview and notes
```

Key boundaries:

- Plugin skill owns workflow orchestration instructions.
- Root scripts own deterministic render/check implementation.
- Plugin wrapper scripts should remain thin wrappers around root scripts.
- Public docs explain generic workflow and sanitized examples.
- `.private/` holds local paths, exact private project IDs, and unpublished strategy.

## Verification

Existing:

```bash
npm run check:js
```

Use with arguments when relevant:

```bash
npm run render -- <html-file> <output-png> [width] [height] [scrollTop]
npm run check-overlap -- <html-file> <selector-a> <selector-b> [width] [height] [scrollTop]
```

Planned, not currently defined:

```bash
npm test
npm run lint
npm run typecheck
npm run build
```

## Public/Private Policy

Public docs may include:

- Generic Open Design workflow.
- Sanitized case studies.
- Install and contribution instructions.
- Public-safe architecture decisions.

Public docs must not include:

- Absolute local screenshot paths.
- Private Open Design project IDs.
- Secrets, API keys, cookies, account details.
- Private business strategy or release tactics.
- Raw private screenshots without explicit approval.

Use `.private/` for local-only notes and evidence.

## Common Workflows

### Plan A Feature

1. Read README, relevant docs, package metadata, scripts, and plugin files.
2. Create `.TODO/PLAN_<ShortTitle>_<YYYY-MM-DD>.md`.
3. Initialize `docs/LOG/SESSION_<PLAN_NAME>_<YYYY-MM-DD>.md`.
4. Include phases, owners, checks, docs sync, privacy boundary, and rollback.
5. Run `@PlanCritic` before implementation for non-trivial changes.

### Implement A Plan

1. Read the plan and session log first.
2. Confirm referenced files and commands exist.
3. Execute one phase at a time.
4. Append log entries as work happens.
5. Run relevant checks.
6. Sync docs and close with residual risks.

### Review For Release

1. Check plugin metadata and public docs for placeholders and private details.
2. Verify scripts with `npm run check:js`.
3. Run render/overlap checks with a real fixture when behavior changed.
4. Confirm README install story is honest.
5. Confirm planned commands are not represented as passing gates.

## Anti-Patterns

- Copying SLine app-specific rules into this Node plugin repo.
- Treating Open Design output as app implementation proof.
- Shipping public docs with private local paths or project IDs.
- Adding release claims before local plugin discovery is verified.
- Hiding missing test/lint/build commands as if they passed.
- Duplicating script logic between root and plugin paths without a packaging reason.
