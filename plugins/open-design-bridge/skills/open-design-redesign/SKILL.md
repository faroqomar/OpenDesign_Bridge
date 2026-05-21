---
name: open-design-redesign
description: Send a screenshot or design file to Open Design, wait for the generated design, render the result, and check for obvious UI overlap before implementation.
---

# Open Design Redesign

Use this skill when the user asks Codex to redesign, improve, polish, or fix a
UI screenshot/design through Open Design.

## Inputs To Collect

- screenshot or design file path
- exact user prompt
- target screen or app context
- whether code edits are allowed
- viewport/platform if known

## Workflow

1. Confirm the task is design-only or implementation-approved.
2. Find the active Open Design project with MCP.
3. If there is no active project, list projects and choose the best match.
4. Submit the screenshot and prompt to Open Design.
   - Use direct MCP submission if available.
   - Otherwise use Computer Use to attach the file, paste the prompt, and click Send.
5. Poll Open Design status until it is `succeeded`, `failed`, or timed out.
6. Use Open Design MCP to list files and identify the newest generated artifact.
7. Pull the generated HTML or artifact.
8. Render it to a PNG preview.
9. Check common visual issues:
   - floating action button over CTA
   - bottom nav over content
   - clipped text
   - important card too stretched
   - missing target content
10. If the rendered result is clearly broken, send a short correction back to Open Design.
11. Return the final preview and notes.

## Prompt Template

```text
Use this screenshot/design as the source:
<path>

Design-only task:
Do not implement code unless explicitly requested.

User request:
<exact user prompt>

Target screen:
<target screen/app>

Constraints:
- Preserve the screen function.
- Keep the app design system direction.
- Fix the requested visual issue.
- Avoid overlap and clipped text.
- Keep floating buttons and bottom navigation clear of important content.
- Output a finished implementation-ready screen design.
```

## Output

Return:

- rendered PNG preview
- Open Design file name/path
- short design notes
- quality warnings
- implementation caveats if code is requested later

## Important Rule

Open Design output is design reference, not implementation proof. If the user
asks to implement it, inspect the target repo and verify with real tests and
runtime screenshots.

