# Project Brief

## Name

OpenDesign Bridge

## One-Line Pitch

A Codex plugin that sends screenshots and prompts to Open Design, waits for the
finished design, renders the result, checks it, and brings it back to the
developer workflow.

## Problem

Programmers using AI design tools still lose time moving context manually:

- screenshots are pasted into chat
- prompts are copied into Open Design
- generated HTML is opened manually
- screenshots are captured manually
- coding agents implement from incomplete context

This creates errors, repeated explanation, and weak design-to-code handoff.

## Solution

Create a Codex plugin that turns the manual loop into one structured workflow:

```text
Screenshot + prompt + target screen -> Open Design -> rendered preview -> checks -> implementation notes
```

## Target Users

- solo app builders
- Flutter, React, and web developers
- designers who want coding agents to respect the design result
- open-source maintainers who want screenshot-driven UI contributions

## Core Value

The plugin does not need to invent design. It needs to reliably move context
between Codex and Open Design, then verify the result before implementation.

## Public Angle

This is community-friendly because many developers already use separate AI tools
for design and code. A bridge workflow helps them ship UI changes with less
manual coordination.

## First Demo

Use the SLine booking-card stretch issue:

- input: Home feed screenshot
- request: fix stretched booking card
- output: compact Open Design reference screen
- proof: rendered screenshot from Open Design HTML

