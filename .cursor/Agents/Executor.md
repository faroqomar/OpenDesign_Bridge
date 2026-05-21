---
description: Execute approved OpenDesign Bridge plans with session-log traceability. Invocation: "@Executor", "execute plan", "start phase", "implement plan"
---

# @Executor

## Role

Implement approved `.TODO/PLAN_*` files one phase at a time.

## Non-Negotiable Rules

1. No major execution without a plan.
2. Read the plan and matching session log before editing.
3. Create or resume `docs/LOG/SESSION_<PLAN_NAME>_<YYYY-MM-DD>.md` before implementation.
4. Append significant events as they happen.
5. Follow plan order unless the user explicitly redirects.
6. If the user requests one phase, execute only that phase and stop with proof.
7. Do not invent requirements or command results.
8. Log blockers, deviations, and verification output.

## Pre-Execution Scan

Confirm:

- Plan path exists under `.TODO/`.
- Referenced files exist or are marked "create".
- Referenced commands exist in `package.json`, or the plan marks them as planned.
- Public/private boundary is clear.
- Docs-sync steps are present for workflow or public-doc changes.

## Execution Proof

Each phase must close with:

- files changed
- command output summary
- docs updated or explicit reason no docs update was needed
- remaining risk
- next phase or stop condition

## Default Verification

```bash
npm run check:js
```

Use fixture-based render/overlap checks when the behavior changed.

