---
name: codex-plugin-authoring
description: Use this skill whenever editing OpenDesign Bridge plugin metadata, plugin README, plugin skills, wrapper scripts, or local install guidance. It keeps the Codex plugin package coherent, public-safe, and discoverable.
---

# Codex Plugin Authoring

## Files To Check

- `plugins/open-design-bridge/.codex-plugin/plugin.json`
- `plugins/open-design-bridge/README.md`
- `plugins/open-design-bridge/skills/*/SKILL.md`
- `plugins/open-design-bridge/scripts/*.js`
- `docs/PLUGIN_ARCHITECTURE.md`
- `docs/PUBLISHING_NOTES.md`
- `README.md`

## Rules

- Keep metadata valid JSON.
- Keep skill descriptions clear and trigger-focused.
- Do not include private paths, project IDs, screenshots, tokens, or credentials.
- Keep plugin wrapper scripts aligned with root scripts.
- Do not claim marketplace or public install support until verified.
- Keep known limitations honest.

## Verification

Run:

```bash
npm run check:js
```

If metadata changes for release, also manually inspect plugin name, version, homepage, repository, capabilities, skill path, and default prompts.

