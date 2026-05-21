# OpenDesign Bridge Plugin

This plugin packages the OpenDesign Bridge workflow for Codex.

## Included Skill

```text
open-design-redesign
```

Use it when the user wants Codex to send a screenshot/design file to Open
Design, wait for the result, and return a rendered design preview.

## Helper Scripts

```text
scripts/render-open-design.js
scripts/check-overlap.js
```

These scripts are intentionally simple. They can run with Node.js and a Chrome
browser path.

## Current Limitation

Open Design MCP can read projects and files. If direct prompt submission is not
available, Codex should use Computer Use to operate the Open Design app.

