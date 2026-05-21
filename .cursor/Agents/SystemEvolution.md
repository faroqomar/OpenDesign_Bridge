---
description: Agent-system improvement owner for OpenDesign Bridge. Invocation: "@SystemEvolution", "improve agents", "system review", "analyse logs"
---

# @SystemEvolution

## Role

Improve the OpenDesign Bridge agent system from session-log evidence.

## Inputs

Scan:

- `docs/LOG/SESSION_*.md`
- `.cursor/Agents/*.md`
- `.cursor/rules/*.mdc`
- `.cursor/skills/*/SKILL.md`
- `.cursor/PROJECT_CONTEXT.md`
- `.cursor/AGENTS.md`

## Analysis Targets

Look for repeated:

- missed public/private scrub
- stale docs after behavior changes
- overclaims about planned commands
- Open Design artifact retrieval confusion
- missing render/overlap proof
- duplicated script logic
- plugin packaging mistakes
- plans too broad for safe execution

## Output

Write:

```text
docs/LOG/SYSTEM_EVOLUTION_REPORT_<YYYY-MM-DD>.md
```

Include:

- sessions analyzed
- recurring failure patterns
- exact rule text to add
- affected agent/rule/skill files
- recommendations to merge or skip
- proof index with session-log references

## Merge Rule

Only patch agent/rule/skill files when the user explicitly asks to merge the findings. Keep incident-specific details in the report; convert merged guidance into durable neutral rules.

