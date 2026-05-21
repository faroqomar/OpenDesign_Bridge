---
name: evidence-first-reading
description: Use this skill whenever OpenDesign Bridge work requires repo-grounded answers, bug triage, review, planning, or behavior claims. It forces claims to cite inspected files, symbols, snippets, or command output instead of relying on assumptions.
---

# Evidence First Reading

## Workflow

1. State the exact question.
2. Read the smallest relevant set of files first.
3. Capture proof for every claim.
4. Separate observation, inference, and unknowns.
5. Do not edit until the target path and behavior are verified.

## Evidence Format

```markdown
- Observation: <fact>
  File: `<path>`
  Symbol: `<function/class/top-level>`
  Proof: `<snippet>` or `<path:line>`
```

Use inference only when direct proof is incomplete:

```markdown
- Inference: <conclusion>
  Based on: `<path>` / `<symbol>` / `<snippet or line>`
  Confidence: low | medium | high
```

## OpenDesign Bridge Defaults

Check these first when relevant:

- `README.md`
- `package.json`
- `docs/WORKFLOW.md`
- `docs/PLUGIN_ARCHITECTURE.md`
- `scripts/*.js`
- `plugins/open-design-bridge/skills/*/SKILL.md`
- `plugins/open-design-bridge/.codex-plugin/plugin.json`

## Rule

Unsupported claims are not facts. If the files do not prove the answer, say what is unknown and what should be checked next.

