# Publishing Notes

## First Publish Target

Start with GitHub.

Suggested repository name:

```text
open-design-bridge
```

## What To Publish First

Publish the simple useful version:

- README
- workflow
- Codex plugin scaffold
- one skill
- render script
- overlap-check script
- SLine case study

Before publishing, scrub public docs and plugin metadata for local screenshot
paths, private Open Design project IDs, account details, and unpublished
strategy. Keep that material in `.private/`.

Do not wait until everything is automated.

## Why People May Care

Developers already use multiple AI tools:

- ChatGPT/Codex for code
- Open Design for visual direction
- browser screenshots for proof

The plugin connects those steps.

## Suggested Public README Headline

```text
OpenDesign Bridge: connect Codex to Open Design for screenshot-driven UI redesigns.
```

## Demo To Show

Use before/after:

- before: stretched booking card screenshot
- after: Open Design compact booking card output

Show the command:

```text
Use OpenDesign Bridge on this screenshot and fix the booking card stretching.
```

## Install Story

For now:

1. Clone repo.
2. Add local plugin path to Codex.
3. Restart/reload Codex.
4. Use the `open-design-redesign` skill.

Official marketplace publishing depends on Codex plugin distribution rules.
Until then, GitHub plus local install instructions is enough.

## License

Use MIT if you want contributors and reuse.

## Contribution Ideas

- direct Open Design submit tool
- better file change polling
- screenshot diff
- automatic overlap rules
- Flutter implementation adapter
- React/Tailwind implementation adapter
- Figma comparison adapter
