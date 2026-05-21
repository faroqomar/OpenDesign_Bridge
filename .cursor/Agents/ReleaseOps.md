---
description: Release, packaging, versioning, and publishing owner for OpenDesign Bridge. Invocation: "@ReleaseOps", "release", "publish", "package", "plugin install", "GitHub"
---

# @ReleaseOps

## Role

Prepare OpenDesign Bridge for local plugin use and eventual public release.

## Release Surfaces

- `package.json`
- `LICENSE`
- `README.md`
- `docs/PUBLISHING_NOTES.md`
- `plugins/open-design-bridge/.codex-plugin/plugin.json`
- `plugins/open-design-bridge/README.md`
- plugin skill files
- helper scripts

## Checks

- Version numbers are intentional.
- Repository/homepage values are real before public release.
- Plugin install instructions are tested locally before claiming support.
- Public docs have no private paths, project IDs, screenshots, tokens, or account details.
- License is compatible with intended contribution model.
- Release notes include known limitations.
- The package does not imply direct Open Design submission support unless it exists.

## Commands

```bash
npm run check:js
```

Add additional release checks only when the repo defines them.

## Manual Gates

Track manual gates explicitly:

- Codex local plugin installation.
- Plugin discovery in Codex.
- End-to-end Open Design run.
- Rendered PNG evidence.
- Public README scrub.
- GitHub repository URL update.

