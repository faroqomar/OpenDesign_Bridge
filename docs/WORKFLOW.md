# Workflow

## Trigger

Use this workflow when the user provides:

- screenshot
- design-code file
- Open Design project/file
- app screen name
- prompt asking to redesign, improve, fix, polish, or adapt UI

## Agent Discipline

For meaningful implementation or workflow changes in this repo:

- create a `.TODO/PLAN_<ShortTitle>_<YYYY-MM-DD>.md`
- initialize `docs/LOG/SESSION_<PLAN_NAME>_<YYYY-MM-DD>.md`
- critique the plan before changing plugin behavior, public docs, release packaging, privacy boundaries, or visual QA behavior
- run verification gates before calling work complete
- keep public docs sanitized and move local-only evidence to `.private/`

## Inputs

Required:

- screenshot path or design file path
- user prompt
- target screen or target app context

Optional:

- target implementation file
- platform: iOS, Android, web, desktop
- viewport size
- design constraints
- implementation constraints

## Step 1: Intake

Record:

- exact user prompt
- screenshot/design file path
- target screen
- expected output: screenshot only, HTML, implementation notes, or code
- whether code edits are allowed

If code edits are not allowed, stop at the rendered Open Design result.

## Step 2: Open Design Submission

Preferred order:

1. Use Open Design MCP if it supports the needed operation.
2. Use Computer Use to operate the Open Design app if upload/prompt submission
   requires UI.
3. Ask the user to open the project if active context expired.

For the Open Design prompt, send:

```text
Use this screenshot/design as the source:
<path>

User request:
<exact user prompt>

Target:
<screen/app/context>

Constraints:
- produce a finished screen design
- keep the product function
- avoid text overlap
- avoid clipped UI
- preserve app-specific design system constraints
- do not implement code unless requested
```

## Step 3: Wait

Poll Open Design project status until:

- `succeeded`
- `failed`
- timeout

If a partial artifact appears while status is still running, do not assume final
unless the user explicitly wants the early draft.

## Step 4: Pull Artifact

Use Open Design MCP:

- `list_projects`
- `list_files`
- `get_file`
- `get_artifact`

Find the newest artifact created by the run. Usually it is an HTML file.

## Step 5: Render Preview

Render the HTML to PNG with Chrome/Playwright.

Recommended outputs:

```text
out/design-preview.png
out/design-preview-focused.png
```

Use a phone viewport such as:

```text
430 x 932
```

## Step 6: Quality Check

Check:

- key buttons are visible
- CTA is not covered by floating action button
- bottom nav is not covering content
- text is not clipped
- important cards are not stretched
- scroll state is reasonable

If a problem is obvious, send a correction back to Open Design before presenting
the result.

## Step 7: Return Result

Return:

- rendered image
- Open Design artifact path/name
- short notes
- warnings, if any

If code implementation is requested:

- inspect target repo first
- keep edits scoped
- use app design tokens
- verify with tests/analyzer/runtime screenshot
